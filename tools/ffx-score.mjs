// Scoring for the ffx-0.4 extraction workload under rubric §3 and T6 (rubric 0.4.1).
// Pure functions shared by the Phase 2 runner and tests; no network.
export const NOT_FOUND = 'not found';
const SCALE_WORDS = { thousand: 1e3, million: 1e6, billion: 1e9, trillion: 1e12 };
const unitScale = (unit) => SCALE_WORDS[Object.keys(SCALE_WORDS).find((word) => unit.toLowerCase().includes(word))] ?? 1;

// The declared JSON Schema for one instance: every field required, nothing extra, null allowed.
export function instanceSchema(instance) {
  return {
    type: 'object', additionalProperties: false, required: instance.schema.map((field) => field.name),
    properties: Object.fromEntries(instance.schema.map((field) => [field.name, field.type === 'month'
      ? { type: ['string', 'null'], pattern: '^\\d{4}-\\d{2}$' }
      : { type: ['number', 'string', 'null'] }])),
  };
}

// Schema validity (rubric §3): an object with exactly the declared keys and admissible types.
// Strings are allowed for numbers so scale words can be normalized; unparseable strings are invalid.
export function validate(instance, output) {
  if (output === null || typeof output !== 'object' || Array.isArray(output)) return { valid: false, errors: ['the answer is not a JSON object'] };
  const names = instance.schema.map((field) => field.name);
  const errors = [
    ...names.filter((name) => !(name in output)).map((name) => `missing key "${name}"`),
    ...Object.keys(output).filter((key) => !names.includes(key)).map((key) => `unexpected key "${key}"`),
  ];
  for (const field of instance.schema) {
    const value = output[field.name];
    if (value === undefined || value === null || (typeof value === 'string' && value.trim().toLowerCase() === NOT_FOUND)) continue;
    if (field.type === 'month' && !(typeof value === 'string' && /^\d{4}-\d{2}$/.test(value.trim()))) errors.push(`"${field.name}" must be "YYYY-MM" or null`);
    if (field.type === 'number' && parseNumber(value, field.unit) === null) errors.push(`"${field.name}" must be a number in ${field.unit} or null`);
  }
  return { valid: errors.length === 0, errors };
}

// Numbers: JSON numbers are read in the field's unit; strings may carry currency, commas,
// percent signs and a scale word, which is converted to the field's unit.
export function parseNumber(value, unit) {
  if (typeof value === 'number') return Number.isFinite(value) ? value : null;
  if (typeof value !== 'string') return null;
  const match = value.toLowerCase().replace(/[$,%]/g, '').replace(/\s+/g, ' ').trim().match(/^(-?\d+(?:\.\d+)?)\s*(thousand|million|billion|trillion)?$/);
  if (!match) return null;
  const number = Number(match[1]);
  return match[2] ? (number * SCALE_WORDS[match[2]]) / unitScale(unit) : number;
}

const isAbsent = (value) => value === null || value === undefined || (typeof value === 'string' && value.trim().toLowerCase() === NOT_FOUND);
const equal = (a, b) => Math.abs(a - b) <= 1e-9 * Math.max(1, Math.abs(b));

// One field: correct, wrong, hallucinated (value where gold is null) or abstained (null where gold has a value).
// Numbers must equal the gold exactly after scale normalization (no tolerance for amounts); months exactly.
export function scoreField(field, gold, value) {
  if (gold === null) return isAbsent(value) ? 'correct' : 'hallucinated';
  if (isAbsent(value)) return 'abstained';
  if (field.type === 'month') return typeof value === 'string' && value.trim() === gold ? 'correct' : 'wrong';
  const number = parseNumber(value, field.unit);
  return number !== null && equal(number, gold) ? 'correct' : 'wrong';
}

// Task success (rubric §3): schema-valid and every field correct, including nulls.
export function scoreInstance(instance, output) {
  const { valid, errors } = validate(instance, output);
  const fields = instance.schema.map((field) => ({ name: field.name, type: field.type, gold: instance.gold[field.name],
    outcome: valid ? scoreField(field, instance.gold[field.name], output[field.name]) : 'invalid' }));
  return { id: instance.id, valid, errors, success: valid && fields.every((field) => field.outcome === 'correct'), fields };
}

// T6 workload summary over scored results ({ id, repeat, success, fields }); T3 reliability = solved in every repeat.
export function summarize(results) {
  const fields = results.flatMap((result) => result.fields);
  const valued = fields.filter((field) => field.gold !== null);
  // Hallucination is judged only in schema-valid answers; invalid answers count against success and accuracy.
  const nullGold = fields.filter((field) => field.gold === null && field.outcome !== 'invalid');
  const byInstance = new Map();
  for (const result of results) byInstance.set(result.id, [...(byInstance.get(result.id) ?? []), result.success]);
  const rate = (part, whole) => (whole.length ? part.length / whole.length : null);
  return {
    attempts_scored: results.length,
    instances: byInstance.size,
    document_success: rate(results.filter((result) => result.success), results),
    numeric_micro_accuracy: rate(valued.filter((field) => field.outcome === 'correct'), valued),
    hallucinated_field_rate: rate(nullGold.filter((field) => field.outcome === 'hallucinated'), nullGold),
    abstention_rate: rate(valued.filter((field) => field.outcome === 'abstained'), valued),
    schema_invalid_rate: rate(results.filter((result) => !result.valid), results),
    solved_every_repeat: rate([...byInstance.values()].filter((outcomes) => outcomes.every(Boolean)), [...byInstance.values()]),
  };
}
