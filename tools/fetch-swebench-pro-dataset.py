"""SWE-Bench Pro test-list history (DATA-REQUESTS R1).

The v1 scorer (swe_bench_pro_eval.py) marks a task resolved when every FAIL_TO_PASS and PASS_TO_PASS
test passes. The maintainers removed outdated tests from those lists on 2026-02-09, so scoring the
October 2025 runs needs the lists as they were then. This saves, for every commit of the Hugging Face
dataset ScaleAI/SWE-bench_Pro, the instance IDs and both test lists of each data file, deduplicated by
the file's LFS SHA-256. Hugging Face is unreachable from the coordinator sandbox; this runs in GitHub
Actions (.github/workflows/fetch-swebench-pro.yml). Python is used only because the files are Parquet.

Run: python tools/fetch-swebench-pro-dataset.py --out DIR
"""
import argparse
import hashlib
import io
import json
import os
import urllib.request

import pyarrow.parquet as pq

API = "https://huggingface.co/api/datasets/ScaleAI/SWE-bench_Pro"
RESOLVE = "https://huggingface.co/datasets/ScaleAI/SWE-bench_Pro/resolve"
DATA_SUFFIXES = (".parquet", ".jsonl", ".json", ".csv")


def get(url, raw=False):
    with urllib.request.urlopen(urllib.request.Request(url, headers={"User-Agent": "frontier-half-life"}), timeout=120) as response:
        body = response.read()
    return body if raw else json.loads(body)


def commits():
    out, page = [], 0
    while True:
        batch = get(f"{API}/commits/main?p={page}")
        if not batch:
            return out
        out += batch
        page += 1
        if page > 50:
            return out


def rows(body, path):
    if path.endswith(".parquet"):
        table = pq.read_table(io.BytesIO(body))
        return table.to_pylist()
    if path.endswith(".jsonl"):
        return [json.loads(line) for line in body.decode().splitlines() if line.strip()]
    return None


def lists(row):
    pick = lambda *names: next((row[name] for name in names if name in row), None)
    return {"instance_id": row.get("instance_id"), "fail_to_pass": pick("fail_to_pass", "FAIL_TO_PASS"), "pass_to_pass": pick("pass_to_pass", "PASS_TO_PASS")}


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument("--out", default="swebench-pro-fetch/hf")
    out = parser.parse_args().out
    os.makedirs(os.path.join(out, "files"), exist_ok=True)
    history = []
    seen = {}
    refs = get(f"{API}/refs")
    for commit in commits():
        sha = commit["id"]
        tree = get(f"{API}/tree/{sha}?recursive=true")
        files = []
        for entry in tree:
            path = entry.get("path", "")
            if entry.get("type") != "file" or not path.endswith(DATA_SUFFIXES):
                continue
            oid = (entry.get("lfs") or {}).get("oid") or entry.get("oid")
            if oid not in seen:
                body = get(f"{RESOLVE}/{sha}/{path}", raw=True)
                digest = hashlib.sha256(body).hexdigest()
                parsed = rows(body, path)
                kept = None
                if parsed and "instance_id" in parsed[0]:
                    kept = f"files/{digest}.jsonl"
                    with open(os.path.join(out, kept), "w") as handle:
                        for row in parsed:
                            handle.write(json.dumps(lists(row), default=str) + "\n")
                seen[oid] = {"sha256": digest, "bytes": len(body), "rows": len(parsed) if parsed else None, "lists": kept}
            files.append({"path": path, "oid": oid, **seen[oid]})
        history.append({"commit": sha, "date": commit.get("date"), "title": commit.get("title"), "files": files})
        print(sha[:10], commit.get("date"), commit.get("title"), len(files), "data files")
    with open(os.path.join(out, "history.json"), "w") as handle:
        json.dump({"refs": refs, "commits": history}, handle, indent=1)


if __name__ == "__main__":
    main()
