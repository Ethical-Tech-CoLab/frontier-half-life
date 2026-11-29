// F05 (providers.html#commitment-exposure) and F08 (uncertainty.html#stress-boundaries).
// Values come from the W1 extraction outputs; nothing here is calibrated or summed
// across instruments, and missing evidence renders as an explicit state.
import { SITE } from '../docs/assets/js/config.mjs';
import { escape } from './markdown.mjs';
import { loadResearch, docLink, siteLink, sourceLine } from './render-reader.mjs';
import { parseCSV } from './csv.mjs';
import { PROVIDERS, FIELDS as PROFILE_FIELDS, MISSING as PROFILE_MISSING } from './build-provider-profiles.mjs';
import { readFileSync } from 'node:fs';
import { evaluatePressure, summary, DEFAULT_THRESHOLD, REQUIRED_RUN, THRESHOLD_LIMITS } from '../docs/assets/js/stress.mjs';

const FINAL = '424B4';
const fact = (facts, id, period, filing = FINAL) => facts.find((row) => row.fact_id === id && row.filing === filing && row.period === period);
const num = (value) => Number(String(value).replace(/,/g, ''));
const locator = (row) => (row ? `<a class="line-ref" href="${escape(sourceLine(row.file, row.line_start))}">L${row.line_start}</a>` : '');

const COMPONENTS = [
  { label: 'Contractual obligations table, as of 2026-09-30', id: 'OBL-TABLE', period: 'as of 2026-09-30', scale: 1 / 1000 },
  { label: 'Short-term commitments excluded from the table', id: 'OBL-SHORT-TERM', period: 'as of 2026-09-30' },
  { label: 'Leases executed but not yet commenced', id: 'OBL-LEASES-NC', period: 'as of 2026-09-30' },
  { label: 'Commitments signed after the quarter', id: 'OBL-SUBSEQUENT', period: 'after 2026-09-30' },
  { label: 'Short-term agreements signed after the quarter', id: 'OBL-SUBSEQUENT-ST', period: 'after 2026-09-30' },
];

const ARRANGEMENTS = [
  { name: 'Broadcom equipment leases', id: 'C-BROADCOM-LEASE', period: 'lease terms', kind: 'Lease rent, excluding interest', terms: 'Five-year finance leases for TPU capacity; non-cancelable during the lease period', lineage: 'Unchanged across versions' },
  { name: 'Google — additional TPU', id: 'C-GOOGLE-TPU', period: 'low', upper: 'high', kind: 'Issuer estimate; no fixed dollar commitment', terms: 'Delivery expected 2028–2031; outside the obligations table', lineage: 'Unchanged across versions' },
  { name: 'Google — CSP hosting', id: 'C-GOOGLE', period: 'minimum', kind: 'Minimum, regardless of usage', terms: 'April 2026 to July 2033; true-up if spend falls short', lineage: 'S-1 $114.5B → A1 $121.3B' },
  { name: 'SpaceXAI', id: 'C-SPACEXAI', period: 'terms into 2029', kind: 'Up to', terms: '~$3.1B a month once fully delivered; cancellable on 90 days’ notice after initial periods', lineage: 'Unchanged across versions' },
  { name: 'Amazon', id: 'C-AMAZON', period: '2026-05 to 2036-04', kind: 'Minimum, regardless of usage', terms: 'May 2026 to April 2036; true-up if spend falls short', lineage: 'Unchanged across versions' },
  { name: 'Microsoft', id: 'C-MICROSOFT', period: 'minimum', upper: 'maximum', kind: 'Minimum to maximum, regardless of usage', terms: 'November 2026 to June 2033; per-tranche cancellation for undelivered tranches', lineage: 'S-1 ≥ $44.9B → A2 $47.2–49.2B' },
  { name: 'Nscale', id: 'C-NSCALE', period: 'terms into 2033', kind: 'Up to; fees on delivery and acceptance', terms: 'Nscale best-efforts financing condition', lineage: 'Unchanged across versions' },
  { name: 'Lambda, Inc.', id: 'C-LAMBDA', period: 'terms into 2034', kind: 'Aggregate agreed; fees on delivery and acceptance', terms: 'August 2026 agreement (~$34.9B) currently terminable by either party: facility lease not secured by the specified date', lineage: 'Terminable status first disclosed in A2' },
  { name: 'AMD', id: 'C-AMD', period: 'lower bound', kind: 'Expected lower bound if initial capacity is procured', terms: 'Conditional; no fixed dollar commitment; outside the table', lineage: 'Unchanged across versions' },
  { name: 'Fluidstack', id: 'C-FLUIDSTACK', period: 'no amount stated in passage', kind: 'No amount stated', terms: 'Colocation, data-center development and operations services', lineage: 'Unchanged across versions' },
];

const PROFILE_STATUS = { filed: 'Filed', 'company-announced': 'Company-announced', registry: 'Price registry', 'lead-unverified': 'Unverified lead', 'awaiting-filing': 'Awaiting filing text', 'not-disclosed': 'Not disclosed' };
const PROFILE_COLUMNS = [['anthropic_edge'], ['capacity_active', 'capacity_contracted'], ['sites'], ['revenue', 'capex', 'contract_value'], ['financing'], ['open_model_hosting'], ['utilization']];
const FIELD_LABEL = Object.fromEntries(PROFILE_FIELDS);

function profileValue(row) {
  const note = row.note ? `<span class="caption">${escape(row.note)}</span>` : '';
  if (PROFILE_MISSING.includes(row.status)) return `<span class="cell-state">${row.field === 'anthropic_edge' && row.status === 'not-disclosed' ? 'None found' : PROFILE_STATUS[row.status]}</span>${note}`;
  const source = row.source.startsWith('CL-') ? siteLink(`evidence.html#${row.source.toLowerCase()}`, row.source)
    : row.source.startsWith('SRC-') ? docLink(`SOURCES.md#${row.source.toLowerCase()}`, row.source)
      : `<a href="${escape(row.source)}" rel="noopener">source ↗</a>`;
  return `${escape(row.value)} <span class="caption">${PROFILE_STATUS[row.status]} · ${row.as_of} · ${source}</span>${note}`;
}

function profileCell(rows, fields) {
  if (fields.length === 1) return profileValue(rows.find((row) => row.field === fields[0]));
  return `<dl class="profile-list">${fields.map((field) => `<dt>${escape(FIELD_LABEL[field])}</dt><dd>${profileValue(rows.find((row) => row.field === field))}</dd>`).join('')}</dl>`;
}

function bar(value, max, upper) {
  const width = (100 * value) / max;
  const extra = upper ? (100 * (upper - value)) / max : 0;
  return `<span class="bar-track" aria-hidden="true"><span class="bar-fill" style="width:${width.toFixed(2)}%"></span>${extra ? `<span class="bar-range" style="width:${extra.toFixed(2)}%"></span>` : ''}</span>`;
}

function intro(eyebrow, title, accent, lead, meta) {
  return `<header class="page-intro"><p class="eyebrow">${eyebrow}</p><h1>${title}<br><span class="accent">${accent}</span></h1>
      <p class="lead">${lead}</p>
      <p class="page-meta">${SITE.version} · Initial author ${SITE.author} · ${meta}</p>
    </header>`;
}

export function providersBody(reviewStrip) {
  const { facts, checks } = loadResearch();
  const profiles = parseCSV(readFileSync(new URL('../data/extracted/w5-provider-profiles.csv', import.meta.url), 'utf8')).rows;
  const aggregate = fact(facts, 'AGG-OBLIGATIONS', 'as of and subsequent to 2026-09-30');
  const conditional = fact(facts, 'OBL-CONDITIONAL', 'aggregate');
  const low = fact(facts, 'OBL-NO-FIXED', 'low');
  const high = fact(facts, 'OBL-NO-FIXED', 'high');
  const decomposition = checks.find((check) => check.check_id === 'CHK-11');
  const components = COMPONENTS.map((spec) => {
    const row = fact(facts, spec.id, spec.period);
    return { ...spec, row, value: num(row.value) * (spec.scale ?? 1) };
  });
  const componentMax = Math.max(...components.map((c) => c.value), num(high.value));
  const arrangements = ARRANGEMENTS.map((spec) => {
    const row = fact(facts, spec.id, spec.period);
    const upper = spec.upper ? fact(facts, spec.id, spec.upper) : null;
    const value = row && row.value !== 'disclosed' ? num(row.value) : null;
    return { ...spec, row, value, upperValue: upper ? num(upper.value) : null };
  });
  const arrangementMax = Math.max(...arrangements.map((a) => a.upperValue ?? a.value ?? 0));
  const A1 = 'S-1/A-1';
  const value = (id, period, filing = FINAL) => fact(facts, id, period, filing).value;
  const aggA1 = value('AGG-OBLIGATIONS', 'as of and subsequent to 2026-09-30', A1);
  const subsequentDelta = (num(value('OBL-SUBSEQUENT', 'after 2026-09-30')) - num(value('OBL-SUBSEQUENT', 'after 2026-09-30', A1))).toFixed(1);
  const nscale = value('C-NSCALE', 'terms into 2033');
  return `<main id="main" class="wrap" tabindex="-1" data-research-content>
    ${intro('Providers and commitments / F05', 'Commitments are not', 'one number.',
    `The final prospectus states about $${aggregate.value}B of compute and infrastructure commitments. That total mixes fixed tables, leases not yet commenced and post-quarter deals; it excludes variable arrangements; and about a fifth of it can be terminated or depends on conditions. Every commitment value is located in the filing text, and the claims it supports were verified by the financial reviewer on 2026-11-28. The provider profiles below are mostly company announcements and registry counts, with one filed relationship and one unverified lead; they are not yet reviewed.`,
    'Filing captures through 2026-11-25 · Verified 2026-11-28 · No summed exposure across instruments')}
    ${reviewStrip}
    <section class="section" id="commitment-exposure" aria-labelledby="exposure-title">
      <div class="section-heading"><div><p class="eyebrow">F05 / Commitment exposure</p><h2 id="exposure-title">What the $${escape(aggregate.value)}B is made of.</h2></div><p>The issuer's own decomposition, checked: the five components add to ${escape(decomposition.computed)} against a stated ${escape(aggregate.value)} (${escape(decomposition.check_id)} ${escape(decomposition.result)}).</p></div>
      <div class="table-wrap" role="region" tabindex="0" aria-labelledby="components-caption"><table class="bar-table">
        <caption id="components-caption">Components of the stated aggregate, USD billions, final prospectus. Bar length is scaled to the largest value in this table. Values located; claims verified 2026-11-28.</caption>
        <thead><tr><th scope="col">Component</th><th scope="col" class="bar-col">Scale</th><th scope="col" class="num">USD B</th><th scope="col">Source</th></tr></thead>
        <tbody>
        ${components.map((c) => `<tr><th scope="row">${escape(c.label)}</th><td class="bar-col">${bar(c.value, componentMax)}</td><td class="num">${c.value.toFixed(1)}</td><td>${locator(c.row)}</td></tr>`).join('\n        ')}
        <tr class="total-row"><th scope="row">Stated aggregate (issuer)</th><td class="bar-col"><span class="cell-state">Sum of the rows above</span></td><td class="num">${escape(aggregate.value)}</td><td>${locator(aggregate)}</td></tr>
        <tr><th scope="row">Outside the aggregate: arrangements without a fixed dollar commitment (issuer estimate)</th><td class="bar-col">${bar(num(low.value), componentMax, num(high.value))}</td><td class="num">${escape(low.value)}–${escape(high.value)}</td><td>${locator(low)}</td></tr>
        <tr><th scope="row">Characteristic, not a component: subject to termination rights or contingent conditions</th><td class="bar-col">${bar(num(conditional.value), componentMax)}</td><td class="num">${escape(conditional.value)}</td><td>${locator(conditional)}</td></tr>
        </tbody></table></div>
      <div class="two-column compact">
        <div class="gate-note"><h3>How this changed between versions</h3><p>The S-1 left every amount blank. Amendment 1 stated ~$${escape(aggA1)}B; Amendment 2 raised it to ~$${escape(aggregate.value)}B, entirely from +$${subsequentDelta}B of post-quarter commitments, and cut the conditional share from $${escape(value('OBL-CONDITIONAL', 'aggregate', A1))}B to $${escape(conditional.value)}B. It also first disclosed the $${escape(low.value)}–${escape(high.value)}B excluded estimate. ${siteLink('evidence.html#revision-lineage', 'See the lineage table →')}</p></div>
        <div class="gate-note"><h3>What this view does not show</h3><p>No delivery schedule, utilization, unit price, location or energy: the filing does not disclose them per arrangement. The conditional amount is not attributed to components. Nothing here is a solvency, exposure or risk score.</p></div>
      </div>
      <h3 class="table-title" id="named-arrangements">Named arrangements — not additive</h3>
      <div class="table-wrap" role="region" tabindex="0" aria-labelledby="named-arrangements"><table class="bar-table">
        <caption>Final prospectus terms. These overlap with the components above in undisclosed ways, mix minimums, maximums, estimates and lease rent, and must not be summed. Bar length is scaled to the largest value in this table; a lighter extension shows a stated range.</caption>
        <thead><tr><th scope="col">Counterparty</th><th scope="col">Instrument</th><th scope="col" class="bar-col">Scale</th><th scope="col" class="num">USD B</th><th scope="col">Terms and conditions</th><th scope="col">Lineage</th></tr></thead>
        <tbody>
        ${arrangements.map((a) => `<tr><th scope="row">${escape(a.name)}</th><td>${escape(a.kind)}</td><td class="bar-col">${a.value === null ? '<span class="cell-state">no amount</span>' : bar(a.value, arrangementMax, a.upperValue)}</td><td class="num">${a.value === null ? '—' : a.upperValue ? `${a.value.toFixed(1)}–${a.upperValue.toFixed(1)}` : a.value.toFixed(1)} ${locator(a.row)}</td><td>${escape(a.terms)}</td><td>${escape(a.lineage)}</td></tr>`).join('\n        ')}
        </tbody></table></div>
      <p class="caption">Static fallback: ${docLink('research/W1-FILING-RECONSTRUCTION.md#w1-commitments', 'W1 §5 commitments ↗')} · Claims ${siteLink('evidence.html#cl-020', 'CL-020')} · ${siteLink('evidence.html#cl-021', 'CL-021')} · ${siteLink('evidence.html#cl-022', 'CL-022')} · ${siteLink('evidence.html#cl-023', 'CL-023')} · <a href="../data/extracted/w1-filing-facts.csv">Extracted facts (CSV)</a> · ${siteLink('paper.html#p06', 'Return to P06 →')}</p>
    </section>
    <section class="section" id="provider-candidates" aria-labelledby="candidates-title">
      <div class="section-heading"><div><p class="eyebrow">Research candidates / FR-08 / W5</p><h2 id="candidates-title">Seven providers, two sourced edges, many unknowns.</h2></div><p>The cohort is a research choice, not a list of Anthropic suppliers. Each value carries its status, date and source; a missing field says why it is missing. Definitions differ between companies, so the columns are not comparable and nothing is ranked.</p></div>
      <div class="table-wrap" role="region" tabindex="0" aria-labelledby="candidates-title"><table class="profile-table">
        <thead><tr><th scope="col">Provider</th><th scope="col">Relationship to Anthropic</th><th scope="col">Capacity</th><th scope="col">Sites</th><th scope="col">Financials</th><th scope="col">Latest financing</th><th scope="col">Hosts the open candidates</th><th scope="col">Utilization</th></tr></thead>
        <tbody>
        ${PROVIDERS.map((p) => { const own = profiles.filter((row) => row.provider === p.name); return `<tr><th scope="row">${escape(p.name)}</th>${PROFILE_COLUMNS.map((fields) => `<td>${profileCell(own, fields)}</td>`).join('')}</tr>`; }).join('\n        ')}
        </tbody></table></div>
      <p class="caption">${PROVIDERS.map((p) => `${escape(p.name)}: ${escape(p.archetype)}; ${escape(p.listing)}`).join(' · ')}. Also named in the filings but not research candidates: Nscale (up to ~$${escape(nscale)}B) and Fluidstack (colocation services). Company announcements are not audited filings; “Awaiting filing text” marks fields that CoreWeave's 10-K and 10-Q would answer (${docLink('research/DATA-REQUESTS.md#r4-provider-filings', 'data request R4')}). Static fallback: <a href="../data/extracted/w5-provider-profiles.csv">Profile register (CSV)</a> · ${docLink('research/W5-PROVIDER-PROFILES.md', 'W5 note ↗')} · Claims ${siteLink('evidence.html#cl-067', 'CL-067')} · ${siteLink('evidence.html#cl-068', 'CL-068')} · ${siteLink('evidence.html#cl-069', 'CL-069')}</p>
    </section>
  </main>`;
}

const LEVEL_LABEL = { site: 'Site', county: 'County', state: 'State', country: 'Country only', none: 'Not located' };
const SECTOR_LABEL = {
  us_dc_electricity_2023: 'US data-center electricity, 2023',
  us_dc_share_2023: 'Share of US electricity, 2023',
  us_dc_electricity_2028_range: 'US data-center electricity, 2028 scenario range',
  us_dc_share_2028_range: 'Share of US electricity, 2028 scenario range',
  us_dc_power_2028_range: 'Implied power demand, 2028',
  us_dc_direct_water_2023: 'Direct (on-site) water consumption, 2023',
  hyperscale_direct_water_2028: 'Hyperscale direct water, 2028 scenario range',
  us_dc_electricity_2023_alt: 'US data-center electricity, 2023 (water and emissions section)',
  us_dc_indirect_water_2023: 'Indirect water, through electricity generation, 2023',
  us_dc_ghg_2023: 'Greenhouse-gas emissions of that electricity, 2023',
  method_bottom_up: 'Energy method',
  method_grid_intensity: 'Grid intensity method',
};
const LINK_LABEL = { direct: 'From Anthropic and its partners', partial: 'Scope of Anthropic’s commitments', prospectus: 'Risks Anthropic names in its prospectus', 'not-linked': 'Provider cohort: sites not linked to Anthropic' };
const LBNL_PDF = 'https://eta-publications.lbl.gov/sites/default/files/2024-12/us_data_center_energy_usage_report_lbnl-2001637.pdf';

const WORDS = ['none', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten', 'eleven', 'twelve'];
const word = (n, capital = false) => { const w = WORDS[n] ?? String(n); return capital ? w[0].toUpperCase() + w.slice(1) : w; };

function locationSource(row) {
  if (row.source.startsWith('research/')) {
    const [file, line] = row.source.split('#L');
    const first = line.split('-L')[0];
    return `Final prospectus <a class="line-ref" href="${escape(sourceLine(file, first))}">L${escape(line.replace('-L', '–'))}</a>`;
  }
  if (!row.source) return '<span class="cell-state">No source</span>';
  return `<a href="${escape(row.source)}" rel="noopener">source ↗</a> · ${row.as_of}`;
}

export function impactsBody(reviewStrip) {
  const file = (path) => readFileSync(new URL(`../${path}`, import.meta.url), 'utf8');
  const register = parseCSV(file('data/extracted/w6-location-register.csv')).rows;
  const factors = parseCSV(file('data/derived/w6-state-factors.csv')).rows;
  const coverage = JSON.parse(file('data/derived/w6-location-coverage.json'));
  const sector = parseCSV(file('data/extracted/w6-sector-boundaries.csv')).rows;
  const community = parseCSV(file('data/extracted/w6-community-evidence.csv')).rows;
  const maxKg = Math.max(...factors.map((row) => Number(row.co2_kg_per_mwh)));
  const levels = coverage.by_level;
  return `<main id="main" class="wrap" tabindex="-1" data-research-content>
    ${intro('Impacts / F06', 'Location decides', 'the footprint.',
    'Where Anthropic’s capacity sits, as far as the evidence says, what a megawatt-hour would emit in those places, who has committed what to the communities around it, and the sector boundaries that frame them. Nothing here allocates energy or emissions to Anthropic.',
    `Arrangements ${coverage.arrangements} · eGRID2023 rev2 · LBNL 2024 report · No load shares known`)}
    ${reviewStrip}
    <section class="section" id="location-coverage" aria-labelledby="coverage-title">
      <div class="section-heading"><div><p class="eyebrow">F06 / Location coverage</p><h2 id="coverage-title">Where the capacity is: mostly unknown.</h2></div><p>Of ${word(coverage.arrangements)} capacity arrangements, ${word(levels.county)} is located to a county, ${word(levels.state)} to two states, and ${word(levels.country)} only to the country, through the prospectus’s statement about Anthropic’s own (Direct) data centers. The other ${word(levels.none)}, including every cloud arrangement but Amazon’s, have no location in any source. No source gives any site’s share of Anthropic’s load, so a location-weighted emission factor cannot be computed.</p></div>
      <div class="table-wrap" role="region" tabindex="0" aria-labelledby="coverage-title"><table class="profile-table">
        <thead><tr><th scope="col">Arrangement</th><th scope="col">Basis</th><th scope="col">Location evidence</th><th scope="col">Source</th></tr></thead>
        <tbody>
        ${register.map((row) => `<tr data-level="${row.location_level}"><th scope="row">${escape(row.arrangement)}</th><td>${row.basis === 'filed' ? `Filed (${siteLink(`evidence.html#${row.claim.toLowerCase()}`, row.claim)})` : `Company-announced (${siteLink(`evidence.html#${row.claim.toLowerCase()}`, row.claim)})`}</td><td><span class="status-label">${LEVEL_LABEL[row.location_level]}</span>${row.location_level === 'none' ? '' : ` ${escape(row.locations)}`}${row.note ? `<span class="caption">${escape(row.note)}</span>` : ''}</td><td>${locationSource(row)}</td></tr>`).join('\n        ')}
        </tbody></table></div>
      <p class="caption">Arrangements as named in F05; CoreWeave’s is company-announced and absent from the filings. A county or state names where some capacity is, not how much. Static fallback: <a href="../data/extracted/w6-location-register.csv">Location register (CSV)</a> · ${docLink('research/W6-LOCATION-COVERAGE.md#w6-coverage', 'W6 note §2 ↗')} · Claim ${siteLink('evidence.html#cl-070', 'CL-070')} · ${siteLink('paper.html#p07', 'Return to P07 →')}</p>
    </section>
    <section class="section" id="regional-factors" aria-labelledby="factors-title">
      <div class="section-heading"><div><p class="eyebrow">F06 / Factor sensitivity</p><h2 id="factors-title">If a megawatt-hour were here.</h2></div><p>Annual-average CO₂ output rates for the evidenced states, beside the US average and the lowest and highest states. They show how much location matters. They are not Anthropic’s emissions: no load is attributed to any state.</p></div>
      <div class="table-wrap" role="region" tabindex="0" aria-labelledby="factors-title"><table class="bar-table">
        <thead><tr><th scope="col">State</th><th scope="col">Why shown</th><th scope="col" class="bar-col">Scale</th><th scope="col" class="num">kg CO₂ / MWh</th><th scope="col" class="num">× US</th></tr></thead>
        <tbody>
        ${factors.map((row) => `<tr><th scope="row">${escape(row.state)}</th><td>${escape(row.role)}</td><td class="bar-col">${bar(Number(row.co2_kg_per_mwh), maxKg)}</td><td class="num">${Number(row.co2_kg_per_mwh).toFixed(1)}</td><td class="num">${Number(row.ratio_to_us).toFixed(2)}</td></tr>`).join('\n        ')}
        </tbody></table></div>
      <div class="table-wrap" role="region" tabindex="0" aria-label="New York subregions"><table>
        <thead><tr><th scope="col">New York subregion</th><th scope="col" class="num">Annual average, kg CO₂ / MWh</th><th scope="col" class="num">Non-baseload, kg CO₂ / MWh</th></tr></thead>
        <tbody>
        ${coverage.new_york_subregions.map((row) => `<tr><th scope="row">${escape(row.subregion)} · ${escape(row.name)}</th><td class="num">${row.co2_kg_per_mwh.toFixed(1)}</td><td class="num">${row.nonbaseload_co2_kg_per_mwh.toFixed(1)}</td></tr>`).join('\n        ')}
        </tbody></table></div>
      <p class="caption">${escape(coverage.egrid_edition)}. Bar length is scaled to the largest value in the table. State rates divide in-state generation emissions by in-state generation, so imports and exports are not reflected. A state-level location cannot pick a factor: within New York the annual average runs from ${Math.min(...coverage.new_york_subregions.map((r) => r.co2_kg_per_mwh)).toFixed(1)} to ${Math.max(...coverage.new_york_subregions.map((r) => r.co2_kg_per_mwh)).toFixed(1)} kg. Non-baseload rates are EPA’s proxy, not a marginal or long-run response to new load (SRC-012, SRC-013). Static fallback: <a href="../data/derived/w6-state-factors.csv">State factors (CSV)</a> · <a href="../data/raw/egrid-2023/SOURCE.md">eGRID extract</a> · Claim ${siteLink('evidence.html#cl-071', 'CL-071')}</p>
    </section>
    <section class="section" id="community-evidence" aria-labelledby="community-title">
      <div class="section-heading"><div><p class="eyebrow">F09 / Community evidence</p><h2 id="community-title">Who gains, who bears it, who can object.</h2></div><p>Documented commitments, benefits, contests and rules near the capacity, each with its standing: a voluntary pledge, a projection, or a rule as reported in a filing or a company statement. Nothing is scored, and no community was consulted for this draft.</p></div>
      ${['direct', 'partial', 'prospectus', 'not-linked'].map((link) => {
    const rows = community.filter((row) => row.link_to_anthropic === link);
    return rows.length ? `<h3 class="table-title" id="community-${link}">${escape(LINK_LABEL[link])}</h3>
      <div class="table-wrap" role="region" tabindex="0" aria-labelledby="community-${link}"><table class="profile-table">
        <thead><tr><th scope="col">Who · where</th><th scope="col">Kind</th><th scope="col">What is stated</th><th scope="col">Standing</th><th scope="col">Source</th></tr></thead>
        <tbody>
        ${rows.map((row) => `<tr data-link="${row.link_to_anthropic}"><th scope="row">${escape(row.party)}<span class="caption">${escape(row.place)}</span></th><td><span class="status-label">${escape(row.kind)}</span></td><td>${escape(row.statement)}</td><td>${escape(row.standing)}</td><td>${locationSource(row)}</td></tr>`).join('\n        ')}
        </tbody></table></div>` : '';
  }).join('\n      ')}
      <p class="caption">The two states where Anthropic’s Fluidstack sites are announced, New York and Texas, are the two the prospectus cites for new data-center rules; that is a coincidence of record, not evidence of a link. Anthropic’s ratepayer commitments apply where it develops data centers with partners; the share of its capacity there is not disclosed, and most of its named arrangements are cloud purchases (F06), which the commitments do not address. Static fallback: <a href="../data/extracted/w6-community-evidence.csv">Community evidence (CSV)</a> · ${docLink('research/W6-LOCATION-COVERAGE.md#w6-community', 'W6 note §5 ↗')} · Claims ${siteLink('evidence.html#cl-077', 'CL-077')} · ${siteLink('evidence.html#cl-078', 'CL-078')} · ${siteLink('paper.html#p10', 'Return to P10 →')}</p>
    </section>
    <section class="section" id="sector-boundaries" aria-labelledby="sector-title">
      <div class="section-heading"><div><p class="eyebrow">Context / LBNL 2024</p><h2 id="sector-title">The sector, not the company.</h2></div><p>US data-center totals from the Lawrence Berkeley National Laboratory report to Congress, with page locators. They frame scale and method; they are never divided down to a company.</p></div>
      <div class="table-wrap" role="region" tabindex="0" aria-labelledby="sector-title"><table>
        <thead><tr><th scope="col">Measure</th><th scope="col">Value</th><th scope="col">Page</th></tr></thead>
        <tbody>
        ${sector.map((row) => `<tr><th scope="row">${escape(SECTOR_LABEL[row.metric])}</th><td>${escape(row.value)}${row.unit === 'method' ? '' : row.unit.startsWith('%') ? escape(row.unit) : ` ${escape(row.unit)}`}</td><td><a class="line-ref" href="${LBNL_PDF}#page=${row.pdf_page}" rel="noopener">p. ${row.printed_page}</a></td></tr>`).join('\n        ')}
        </tbody></table></div>
      <p class="caption">The report gives 176 TWh for 2023 in its summary and about 178 TWh in its water and emissions section; both are shown. Its emission and water intensities are balancing-authority averages, not marginal rates. The IEA’s global report could not be retrieved (403) and stays indexed-only (SRC-008). Static fallback: <a href="../data/extracted/w6-sector-boundaries.csv">Sector boundaries (CSV)</a> · Claim ${siteLink('evidence.html#cl-072', 'CL-072')}</p>
    </section>
  </main>`;
}

export function uncertaintyBody(reviewStrip) {
  const rows = parseCSV(readFileSync(new URL('../data/derived/w1-compute-pressure-illustrative.csv', import.meta.url), 'utf8')).rows;
  const quarters = rows.map((row) => ({ period: row.period, ratio: Number(row.ratio_percent) }));
  const result = evaluatePressure(quarters, DEFAULT_THRESHOLD);
  const scaleMax = 260;
  return `<main id="main" class="wrap" tabindex="-1" data-research-content>
    ${intro('Uncertainty and stress / F08', 'A boundary is', 'not a verdict.',
    'Three illustrative reverse-stress boundaries, evaluated only where evidence exists. The compute-pressure boundary can be checked against reported quarters; capacity use and regional power cannot yet. No Monte Carlo trials have been run.',
    'Reported quarters Q1-2025 to Q3-2026 · Derived from verified values · No probabilities')}
    ${reviewStrip}
    <section class="section" id="stress-boundaries" aria-labelledby="stress-title">
      <div class="section-heading"><div><p class="eyebrow">F08 / Stress boundaries</p><h2 id="stress-title">Compute-cost pressure, in history.</h2></div><p>Trigger: compute and infrastructure expense strictly above the threshold share of revenue for ${REQUIRED_RUN} consecutive comparable quarters (SPECIFICATION FR-14). The 60% default is illustrative and adjustable.</p></div>
      <form id="pressure-form" class="filters" hidden aria-label="Adjust the illustrative threshold">
        <label for="threshold-input">Threshold, % of revenue <input id="threshold-input" name="threshold" type="number" inputmode="decimal" min="${THRESHOLD_LIMITS.min}" max="${THRESHOLD_LIMITS.max}" step="1" value="${DEFAULT_THRESHOLD}" aria-describedby="threshold-error pressure-status"></label>
        <button type="reset" class="button secondary">Reset to ${DEFAULT_THRESHOLD}%</button>
        <p id="threshold-error" class="field-error" role="alert" hidden></p>
      </form>
      <p id="pressure-status" class="planned-note" role="status" aria-live="polite">${escape(summary(result))}</p>
      <div class="table-wrap" role="region" tabindex="0" aria-labelledby="pressure-caption"><table id="pressure-table" class="bar-table pressure" data-scale-max="${scaleMax}" style="--threshold-pos:${((100 * DEFAULT_THRESHOLD) / scaleMax).toFixed(2)}%">
        <caption id="pressure-caption">Reported compute and infrastructure expense ÷ revenue by quarter (final prospectus; recomputed from dollar values). The vertical marker shows the threshold (<span id="threshold-label">${DEFAULT_THRESHOLD}%</span>); bars are scaled to ${scaleMax}%.</caption>
        <thead><tr><th scope="col">Quarter</th><th scope="col" class="bar-col">Ratio</th><th scope="col" class="num">%</th><th scope="col">Above threshold?</th><th scope="col" class="num">Run</th><th scope="col">Boundary</th></tr></thead>
        <tbody>
        ${result.rows.map((row) => `<tr data-period="${escape(row.period)}" data-ratio="${row.ratio}"><th scope="row">${escape(row.period)}</th><td class="bar-col"><span class="bar-track" aria-hidden="true"><span class="bar-fill" style="width:${Math.min(100, (100 * row.ratio) / scaleMax).toFixed(2)}%"></span><span class="threshold-marker"></span></span></td><td class="num">${row.ratio.toFixed(1)}</td><td data-cell="above">${row.above ? 'Above' : 'Not above'}</td><td class="num" data-cell="run">${row.run}</td><td data-cell="met">${row.met ? 'Met' : '—'}</td></tr>`).join('\n        ')}
        </tbody></table></div>
      <div class="two-column compact">
        <div class="gate-note"><h3>Why crossing it here is not distress</h3><p>Every 2025 quarter was above 60% while revenue grew more than fivefold and prepaid capacity came online: a deliberate ramp. Continuity into 2026 depends on a composition change (leases and depreciation join the line item in 2026), so the Q4-2025 → Q1-2026 run needs reviewer judgment. ${siteLink('evidence.html#cl-025', 'CL-025')} · ${siteLink('evidence.html#cl-024', 'CL-024')}</p></div>
        <div class="gate-note"><h3>What is not shown</h3><p>No forecast, probability, solvency or covenant test. The issuer does not report a task or energy denominator, so this is a financial pressure measure only.</p></div>
      </div>
      <h3 class="table-title" id="other-boundaries">The other two boundaries</h3>
      <div class="cards">
        <article class="card"><span class="step">Committed-capacity use</span><span class="status-label">Insufficient evidence</span><h3>Below 60% for four quarters?</h3><p>Not evaluable. The filings disclose no utilization of committed capacity, and delivery schedules are not given per arrangement.</p></article>
        <article class="card"><span class="step">Regional power</span><span class="status-label">Insufficient evidence</span><h3>Required load above deliverable supply?</h3><p>Not evaluable. No facility locations, load or documented deliverable supply have been extracted (W6).</p></article>
        <article class="card"><span class="step">Monte Carlo ensemble</span><span class="status-label">No trials yet</span><h3>Seeded uncertainty runs</h3><p>Planned after the deterministic model and disclosed input distributions are reviewed (BACKLOG T-030/T-031). No probabilities are presented anywhere on this site.</p></article>
      </div>
      <p class="caption" style="margin-top:1.5rem">Static fallback: ${docLink('research/W1-FILING-RECONSTRUCTION.md#w1-stress', 'W1 §7 ↗')} · <a href="../data/derived/w1-compute-pressure-illustrative.csv">Derived data (CSV)</a> · ${siteLink('paper.html#p09', 'Return to P09 →')}</p>
    </section>
    <script type="module" src="assets/js/stress.mjs"></script>
  </main>`;
}

// F02 (efficiency.html#task-and-financial-measures): distinct denominators, each
// with its own unit and evidence state. Only the financial row has located values.
const MEASURES = [
  { id: 'financial', measure: 'Compute and infrastructure expense ÷ revenue', unit: '% of revenue', denominator: 'Revenue (USD)',
    claims: ['CL-002', 'CL-024'], state: 'Verified',
    note: 'Financial ratio for one shared compute pool (research, development, serving and internal use). Not gross margin, not task or physical efficiency; composition widens in 2026.' },
  { id: 'issuer-definition', measure: 'Issuer “compute efficiency”', unit: 'Intelligence and revenue per compute dollar', denominator: 'Compute dollars invested',
    claims: ['CL-024'], state: 'Definition only',
    note: 'A stated goal, not a reported metric. No “intelligence” unit is defined or disclosed.' },
  { id: 'operation-compute', measure: 'Tokens per attempt and per solve', unit: 'Tokens by type', denominator: 'Attempt or solved task',
    claims: ['CL-040', 'CL-041', 'CL-044'], state: 'Literature context only',
    note: 'Controlled studies show tokens per solve and success both move with the inference budget and protocol. No deployed-workload values for any company.' },
  { id: 'task-cost', measure: 'Cost per successful task', unit: 'USD per successful task', denominator: 'Successful task under a fixed rubric',
    claims: ['CL-048'], state: 'Unknown',
    note: 'Needs an adopted rubric (T-005), dated prices, tokens per attempt and success rate. Serving configuration alone can move cost per token many-fold.' },
  { id: 'capacity', measure: 'Committed-capacity use', unit: '% of committed capacity', denominator: 'Delivered committed capacity',
    claims: ['CL-020'], state: 'Unknown',
    note: 'The filings disclose commitments but not delivered capacity or utilization (see F08).' },
  { id: 'energy', measure: 'Operational energy per successful task', unit: 'kWh per successful task', denominator: 'Successful task × facility PUE',
    claims: ['CL-049', 'CL-050'], state: 'Unknown',
    note: 'Only secondary sector capacity and modeled per-prompt estimates exist; neither is metered nor per successful task.' },
];

export function efficiencyBody(reviewStrip) {
  const { facts, ledger } = loadResearch();
  const known = new Set(ledger.map((row) => row.claim_id));
  const series = ['Q1-2025', 'Q2-2025', 'Q3-2025', 'Q4-2025', 'Q1-2026', 'Q2-2026', 'Q3-2026']
    .map((period) => ({ period, row: fact(facts, 'CI-PCT-Q', period) }));
  const growth = ['Q3-2026 revenue', 'Q3-2026 compute and infrastructure'].map((period) => fact(facts, 'GROWTH-Q3', period));
  const claims = (ids) => ids.filter((id) => known.has(id)).map((id) => siteLink(`evidence.html#${id.toLowerCase()}`, id)).join(' · ');
  const financialCell = `<span class="series">${series.map(({ period, row }) => `<span title="${escape(period)}">${escape(row.value)}%</span>`).join(' → ')}</span><br><span class="caption">Q1-2025 → Q3-2026 · Q3-2026 year over year: revenue +${escape(growth[0].value)}%, expense +${escape(growth[1].value)}% ${locator(growth[0])}</span>`;
  return `<main id="main" class="wrap" tabindex="-1" data-research-content>
    ${intro('Efficiency / F02', 'Efficiency has', 'many denominators.',
    'A cheaper token, a better financial ratio and a lower energy bill per useful task are different claims. This view keeps each measure in its own unit and says which ones the evidence can and cannot fill. Today only the financial ratio has located values.',
    'Filing captures through 2026-11-25 · Literature tranche 01 · Located or unknown, never inferred')}
    ${reviewStrip}
    <section class="section" id="task-and-financial-measures" aria-labelledby="measures-title">
      <div class="section-heading"><div><p class="eyebrow">F02 / Denominator comparison</p><h2 id="measures-title">Six measures, one row each.</h2></div><p>No row is converted into another. A blank is written as unknown with the reason, not filled from a neighbouring row.</p></div>
      <div class="table-wrap" role="region" tabindex="0" aria-labelledby="measures-caption"><table class="measures">
        <caption id="measures-caption">Distinct efficiency measures with their units, denominators and evidence state (SPECIFICATION FR-04). Located values were verified by the financial reviewer on 2026-11-28.</caption>
        <thead><tr><th scope="col">Measure</th><th scope="col">Unit</th><th scope="col">Denominator</th><th scope="col">What the evidence holds</th><th scope="col">State</th><th scope="col">Claims</th></tr></thead>
        <tbody>
        ${MEASURES.map((m) => `<tr id="measure-${m.id}"><th scope="row">${escape(m.measure)}</th><td>${escape(m.unit)}</td><td>${escape(m.denominator)}</td><td>${m.id === 'financial' ? `${financialCell}<br>` : ''}${escape(m.note)}</td><td><span class="status-label">${escape(m.state)}</span></td><td>${claims(m.claims)}</td></tr>`).join('\n        ')}
        </tbody></table></div>
      <div class="two-column compact">
        <div class="gate-note"><h3>Why the rows do not convert</h3><p>For a fixed workload: attempts <code>A = S / s</code>, facility energy <code>E = A × I × p</code>, and task cost <code>= A × price per attempt</code>. The financial ratio has none of <code>S</code>, <code>s</code>, <code>I</code> or <code>p</code> in it, so it cannot be turned into task cost or energy without inventing them. ${siteLink('rebound.html#elasticity-threshold', 'See the identity in the rebound lab →')}</p></div>
        <div class="gate-note"><h3>What would fill the unknown rows</h3><p>An adopted workload rubric (${docLink('research/WORKLOAD-RUBRICS.md', 'draft ↗')}), dated prices and token counts per attempt, measured success under matched protocols, delivered-capacity disclosures, and metered or well-bounded energy per attempt. None is in hand.</p></div>
      </div>
      <p class="caption">Static fallback: ${siteLink('paper.html#p03', 'P03 text')} · ${docLink('research/W1-FILING-RECONSTRUCTION.md#w1-revenue-compute', 'W1 §3 ↗')} · ${docLink('research/LITERATURE-TRANCHE-01.md#s2', 'Tranche 01 S2 ↗')} · ${siteLink('paper.html#p03', 'Return to P03 →')}</p>
    </section>
  </main>`;
}

// F03 (equivalency.html#release-pairs): benchmark-clock release pairs from the Phase 1
// tranches under the current rubric. Censored and report-only references stay visible; each task set carries its own
// T14 label and sets are never pooled; the workload and commercial clocks are stated as not
// evaluated rather than inferred from benchmark matches.
const SCALE_DAYS = 400;
const MONTH_MARKS = [4, 6].map((months) => ({ months, pos: (100 * months * 30.44) / SCALE_DAYS }));
const derived = (file) => readFileSync(new URL(`../data/derived/${file}`, import.meta.url), 'utf8');
const months = (value) => (value === 'not reached' || value === null ? 'not reached' : `${Number(value).toFixed(1)}`);

function lagBar(row) {
  const confirmed = row.confirmed_lag_days !== '';
  const days = Number(confirmed ? row.confirmed_lag_days : row.censored_days);
  const width = Math.min(100, (100 * days) / SCALE_DAYS).toFixed(2);
  const marks = MONTH_MARKS.map((mark) => `<span class="threshold-marker" style="left:${mark.pos.toFixed(2)}%"></span>`).join('');
  return `<span class="bar-track" aria-hidden="true">${confirmed ? `<span class="bar-fill" style="width:${width}%"></span>` : `<span class="bar-range" style="width:${width}%"></span>`}${marks}</span>`;
}

function pairRows(rows, scoreKey) {
  return rows.map((row) => {
    const confirmed = row.confirmed_lag_days !== '';
    const reportOnly = row.status?.startsWith('report only');
    const outcome = reportOnly ? row.status.slice(row.status.indexOf(':') + 1).trim() : row.status;
    const lag = confirmed ? `${row.confirmed_lag_days}` : `${row.censored_days}+`;
    const match = confirmed ? `${escape(row.confirmed_model)} <span class="caption">(${escape(row.confirmed_released)}; ${Number(row.confirmed_diff) >= 0 ? '+' : ''}${(100 * Number(row.confirmed_diff)).toFixed(1)} pts, bound ${(100 * Number(row.confirmed_lower_bound)).toFixed(1)})</span>` : `<span class="status-label">${escape(outcome.replace(/^not/, 'Not'))}</span>`;
    const nominal = row.nominal_model ? `${escape(row.nominal_model)} <span class="caption">(${row.nominal_lag_days} d)</span>` : '—';
    const state = reportOnly ? 'report-only' : confirmed ? 'matched' : 'censored';
    const note = reportOnly ? ` <span class="status-label">${escape(row.status.split(':')[0].replace(/^report/, 'Report'))}</span>` : '';
    return `<tr data-status="${state}"><th scope="row">${escape(row.reference)} <span class="caption">${escape(row.reference_released)} · ${(100 * Number(row[scoreKey])).toFixed(1)}%</span>${note}</th><td class="bar-col">${lagBar(row)}</td><td class="num">${lag}</td><td>${match}</td><td>${nominal}</td></tr>`;
  }).join('\n          ');
}

const interval = (summary) => (summary.median_months === null ? 'median not reached' : `median ${months(summary.median_months)} months (95% interval ${months(summary.ci_lower_months)}–${months(summary.ci_upper_months)})`);

function pairTable({ id, title, caption, rows, scoreKey, summary, end, flags, rubric }) {
  return `<h3 class="table-title" id="${id}">${escape(title)}</h3>
      <div class="table-wrap" role="region" tabindex="0" aria-labelledby="${id}-caption"><table class="bar-table release-pairs">
        <caption id="${id}-caption">${escape(caption)} Bars run from the reference's release to its first confirmed open match (solid) or, when none was observed, to the end of follow-up on ${escape(end)} (hatched): the earlier of the study cutoff and the source's last evaluation. Markers sit at four and six months; scale 0–${SCALE_DAYS} days.</caption>
        <thead><tr><th scope="col">Frontier reference</th><th scope="col" class="bar-col">Lag</th><th scope="col" class="num">Days</th><th scope="col">First confirmed open match</th><th scope="col">First nominal match</th></tr></thead>
        <tbody>
          ${pairRows(rows, scoreKey)}
        </tbody></table></div>
      <p class="caption"><strong>T14 label (rubric ${escape(rubric)}): “${escape(summary.t14_label)}”.</strong> Kaplan–Meier ${interval(summary)} · ${summary.events} of ${summary.references} references matched${summary.report_only_references ? `; ${summary.report_only_references} more ${summary.report_only_references === 1 ? 'is' : 'are'} report-only and left out of the label` : ''}. ${flags}</p>`;
}

export function equivalencyBody(reviewStrip) {
  const names = new Map(parseCSV(derived('coding-history-models.csv')).rows.map((row) => [row.model, row.display || row.model]));
  const named = (value) => names.get(value) ?? value;
  const coding = parseCSV(derived('coding-history-pairs.csv')).rows.map((row) => ({ ...row, reference: named(row.reference), confirmed_model: named(row.confirmed_model), nominal_model: named(row.nominal_model) }));
  const codingSummary = JSON.parse(derived('coding-history-summary.json'));
  const agent = parseCSV(derived('agent-history-pairs.csv')).rows;
  const agentSummary = JSON.parse(derived('agent-history-summary.json'));
  const pick = (protocol, variant) => agent.filter((row) => row.protocol === protocol && row.variant === variant);
  const qwen = agentSummary['banking__qwen-3.8-max-open'];
  const bankingRows = pick('banking', 'released-checkpoints');
  const followed = bankingRows.filter((row) => row.censored_days !== '').map((row) => Number(row.censored_days)).sort((a, b) => a - b);
  const claim = (id) => siteLink(`evidence.html#${id.toLowerCase()}`, id);
  const availability = JSON.parse(derived('commercial-availability-summary.json'));
  const proNames = new Map(parseCSV(derived('coding-pro-models.csv')).rows.map((row) => [row.model, row.display || row.model]));
  const proName = (value) => proNames.get(value) ?? value;
  const pro = parseCSV(derived('coding-pro-pairs.csv')).rows.map((row) => ({ ...row, reference: proName(row.reference), confirmed_model: proName(row.confirmed_model), nominal_model: proName(row.nominal_model) }));
  const proSummary = JSON.parse(derived('coding-pro-summary.json'));
  const boardSummary = JSON.parse(derived('coding-pro-board-summary.json'));
  const V2_GROUP = 'v2/full/mini-swe-agent';
  const board = parseCSV(derived('coding-pro-board-pairs.csv')).rows.filter((row) => row.group === V2_GROUP)
    .map((row) => ({ ...row, reference_resolved: Number(row.reference_score_pct) / 100 }));
  const v1Board = boardSummary.groups['v1/public/swe-agent'];
  const openhands = parseCSV(derived('coding-openhands-pairs.csv')).rows;
  const openhandsSummary = JSON.parse(derived('coding-openhands-summary.json'));
  const tb2 = parseCSV(derived('agent-tb2-pairs.csv')).rows.map((row) => ({ ...row, nominal_released: '' }));
  const tb2Summary = JSON.parse(derived('agent-tb2-summary.json'));
  const tb2Models = parseCSV(derived('agent-tb2-models.csv')).rows;
  const tb2Gaps = parseCSV(derived('agent-tb2-gaps.csv')).rows.filter((row) => row.reading === 'primary');
  const proClosest = parseCSV(derived('coding-pro-gaps.csv')).rows.filter((row) => row.variant === 'primary' && row.timing === 'after reference')
    .sort((a, b) => Number(b.diff) - Number(a.diff))[0];
  const atCutoff = (summary) => `Censored at the study cutoff instead: “${escape(summary.confirmed_at_study_cutoff.t14_label)}”.`;
  return `<main id="main" class="wrap" tabindex="-1" data-research-content>
    ${intro('Equivalency / F03', 'Catch-up runs on', 'three clocks.',
    'An open-weight model can match a frontier release on a benchmark, on a defined workload, or commercially. This view shows the benchmark clock where published evidence allows it, keeps every unmatched release as a censored record, and states that the workload and commercial clocks are not yet evaluated.',
    `Rubric ${escape(agentSummary.rubric)} · Study cutoff ${escape(agentSummary.cutoff)} · Published leaderboard rows, unpaired where per-task results are missing · No own runs`)}
    ${reviewStrip}
    <section class="section" id="release-pairs" aria-labelledby="pairs-title">
      <div class="section-heading"><div><p class="eyebrow">F03 / Release-pair clocks</p><h2 id="pairs-title">Each frontier release, and the wait for an open match.</h2></div><p>A match means the open model's success rate is statistically no worse than the reference's within a margin that shrinks with task count (rubric T1–T2). Open models are dated by when their weights became downloadable, and count only when the evaluated system is the released checkpoint.</p></div>
      <div class="cards">
        <article class="card"><span class="step">Benchmark clock</span><span class="status-label">Evaluated on published rows</span><h3>Five task sets, labelled separately.</h3><p>SWE-Bench Pro is the primary coding set and SWE-bench Verified (in two harnesses) contamination-flagged coding history; τ²-bench is the primary agent set, with its banking domain and Terminal-Bench 2.0 as secondary sets. Sets are never pooled.</p></article>
        <article class="card"><span class="step">Workload clock</span><span class="status-label">Not evaluated</span><h3>Needs matched workload results.</h3><p>Own runs are paused by the author's direction of 2026-11-29: published third-party results are surveyed first. No third-party source covers the extraction workload. ${docLink('research/THIRD-PARTY-RESULTS.md', 'Survey ↗')}</p></article>
        <article class="card"><span class="step">Commercial clock</span><span class="status-label">Not evaluated · availability met for ${availability.met_at_cutoff} of ${availability.models}</span><h3>Waits for the workload match.</h3><p>The clock is the later of a workload match and market availability (rubric T8). By ${escape(availability.last_snapshot)}, ${availability.met_at_cutoff} of the ${availability.models} open candidates had a commercial licence, at least two independent hosts with public per-token prices, ${availability.context_min / 1000}K context and a US host (registry proxy; dates are upper bounds). ${claim('CL-059')}</p></article>
      </div>
      ${pairTable({ rubric: agentSummary.rubric, id: 'pro-pairs', title: 'SWE-Bench Pro, public set (primary coding set)', scoreKey: 'reference_resolved',
    caption: "Resolved rate on the 731-task V1 public set in the maintainers' standard configuration (SWE-agent, 250 calls, uncapped cost), rescored per task with the official rule; paired over the tasks both runs attempted; margin 3 points.",
    rows: pro, summary: proSummary.confirmed, end: proSummary.follow_up_end,
    flags: `The closest open model, ${escape(proName(proClosest.open_model))}, trails ${escape(proName(proClosest.reference))} by ${Math.abs(100 * Number(proClosest.diff)).toFixed(1)} points on ${proClosest.common_tasks} common tasks. Per-task data end on ${escape(proSummary.follow_up_end)}: the maintainers' public bucket has no 2026 runs. ${atCutoff(proSummary)} Scale's published aggregates for the same configuration add ${v1Board.references.length - proSummary.references.length} reference and extend follow-up to ${escape(v1Board.follow_up_end)}, still with ${v1Board.confirmed.events} matches (“${escape(v1Board.confirmed.t14_label)}”). ${claim('CL-060')} · ${claim('CL-061')}` })}
      ${pairTable({ rubric: agentSummary.rubric, id: 'pro-v2-pairs', title: 'SWE-Bench Pro V2, mini-swe-agent rows (published aggregates; saturated)', scoreKey: 'reference_resolved',
    caption: "Scale's published resolved rates on the 642-task V2 public set, rows run with mini-swe-agent only (the vendors' flagships ran in Claude Code or Codex and cannot be paired); unpaired from the published intervals; margin 3 points. Report-only under rubric 0.4.2: both references are saturated (Claude Sonnet 5.5 is also non-flagship), and the set is exposure-flagged.",
    rows: board, summary: boardSummary.groups[V2_GROUP].confirmed, end: boardSummary.groups[V2_GROUP].follow_up_end,
    flags: `Shown for the record, not counted: every score in this group lies between 87.2% and 99.2%, the publisher reports likely training-time exposure on the public set, and ${escape(board.map((row) => row.stronger_vendor_model_elsewhere).filter(Boolean).join(' and '))} outscores its vendor's reference by more than the margin in its own harness. ${escape(board[0].preexisting_matches.split(';').join(' and '))} were already within the margin before both releases. ${claim('CL-062')}` })}
      ${pairTable({ rubric: agentSummary.rubric, id: 'agent-pairs', title: 'τ²-bench: airline, retail and telecom (primary agent set)', scoreKey: 'reference_pass1',
    caption: `Pooled pass^1 over ${agentSummary.adopted.tasks} tasks, gpt-5.2 user simulator, standard submissions; margin ${agentSummary.adopted.delta_points} points.`,
    rows: pick('adopted', 'released-checkpoints'), summary: agentSummary.adopted.confirmed, end: agentSummary.adopted.follow_up_end,
    flags: `Only two references are covered: no Anthropic or OpenAI release after GPT-5.2 has rows on these domains, and Claude Sonnet 4.5 is a reference by construction as the oldest closed model in the subset. ${claim('CL-056')}` })}
      ${pairTable({ rubric: agentSummary.rubric, id: 'banking-pairs', title: 'τ²-bench: banking_knowledge, alltools retrieval (secondary agent set)', scoreKey: 'reference_pass1',
    caption: `Pass^1 over ${agentSummary.banking.tasks} tasks, same simulator and grader; margin ${agentSummary.banking.delta_points} points. Rows were evaluated through ${agentSummary.banking.follow_up_end}.`,
    rows: bankingRows, summary: agentSummary.banking.confirmed, end: agentSummary.banking.follow_up_end,
    flags: `Fragile: the label rests on ${agentSummary.banking.confirmed.events} matches, and the ${followed.length} unmatched references were followed for only ${followed[0]}–${followed.at(-1)} days. ${atCutoff(agentSummary.banking)} If Qwen 3.8 Max's later open checkpoint counted for the hosted model, ${qwen.confirmed.events} of ${qwen.confirmed.references} references would match (${interval(qwen.confirmed)}; “${escape(qwen.confirmed.t14_label)}”). ${claim('CL-057')} · ${claim('CL-058')}` })}
      ${pairTable({ rubric: agentSummary.rubric, id: 'tb2-pairs', title: 'Terminal-Bench 2.0, Terminus 2 harness (secondary agent set)', scoreKey: 'reference_success',
    caption: `${escape(tb2Summary.task_set)}: share of successful trials; a trial succeeds with reward 1 and no exception (a timeout is a failure); paired by task; margin ${tb2Summary.delta_points} points. Claude Opus 4.6 shares the reference's release date and scored lower.`,
    rows: tb2, summary: tb2Summary.confirmed, end: tb2Summary.follow_up_end,
    flags: `Open models released by February 2026 trailed by ${Math.round(-100 * Math.max(...tb2Gaps.filter((g) => !g.status.startsWith('sensitivity')).map((g) => Number(g.diff))))} to ${Math.round(-100 * Math.min(...tb2Gaps.map((g) => Number(g.diff))))} points, with all-five-trial reliability of at most ${(100 * Math.max(...tb2Models.filter((m) => m.open_weight === 'yes' && !m.checkpoint_note).map((m) => Number(m.pass_all_5)))).toFixed(1)}% against ${(100 * Number(tb2[0].reference_pass_all_5)).toFixed(1)}%. GLM-5 (local checkpoint, private endpoint) counts only as a sensitivity. ${claim('CL-063')}` })}
      ${pairTable({ rubric: agentSummary.rubric, id: 'coding-pairs', title: 'SWE-bench Verified, Bash Only (contamination-flagged history)', scoreKey: 'reference_resolved',
    caption: 'Resolved rate on 500 tasks in one minimal harness (mini-SWE-agent), kept as one protocol across harness versions; margin 3 points; paired by task where per-task files are trustworthy.',
    rows: coding, summary: codingSummary.confirmed, end: codingSummary.follow_up_end,
    flags: `History only (T12): never the sole basis for dating a catch-up. ${claim('CL-055')}` })}
      ${pairTable({ rubric: agentSummary.rubric, id: 'openhands-pairs', title: 'SWE-bench Verified, OpenHands agent (contamination-flagged history, second harness)', scoreKey: 'reference_resolved',
    caption: 'Resolved rate on 500 tasks run with the OpenHands agent (versions v1.8.3 to v1.28.0, kept as one protocol); paired by task; margin 3 points. Claude Fable 5 is report-only as saturated.',
    rows: openhands, summary: openhandsSummary.confirmed, end: openhandsSummary.follow_up_end,
    flags: `History only (T12). Censored at the study cutoff instead, the confirmed ${openhandsSummary.confirmed_at_study_cutoff.median_months === null ? 'median is not reached' : `median is ${months(openhandsSummary.confirmed_at_study_cutoff.median_months)} months`} (“${escape(openhandsSummary.confirmed_at_study_cutoff.t14_label)}”). Under the point-estimate rule, ${openhandsSummary.nominal.events} of ${openhandsSummary.nominal.references} references were matched (median ${months(openhandsSummary.nominal.median_months)} months, “${escape(openhandsSummary.nominal.t14_label)}”). ${claim('CL-065')}` })}
      <h3 class="table-title" id="coverage">What the benchmark clock cannot see yet</h3>
      <div class="cards">
        <article class="card"><span class="step">SWE-Bench Pro · 2026</span><span class="status-label">Aggregates only</span><p>The maintainers' public bucket stops at October 2025. 2026 results exist only as Scale's published aggregates, shown above for the one harness that ran both open and Anthropic or OpenAI models. The flagships ran in their vendors' own harnesses, so they have no same-harness open comparison.</p></article>
        <article class="card"><span class="step">Terminal-Bench 2.0 · after February 2026</span><span class="status-label">No Terminus 2 rows</span><p>Later models ran only in vendor or third-party harnesses, and submissions closed on 2026-05-14, so the neutral-harness clock stops at the February 2026 releases.</p></article>
        <article class="card"><span class="step">ffx-0.4 · extraction</span><span class="status-label">Gold reviewed · frozen</span><p>A 90-instance set built from the attested filings, checked by the financial reviewer. No model has been run on it yet.</p></article>
      </div>
      <div class="two-column compact">
        <div class="gate-note"><h3>What a match here does not mean</h3><p>It is not workload or commercial catch-up. Scores are published single submissions; release dates are submitter-reported; open-weight status comes from indexed model cards. Infrastructure errors count as failures in the τ²-bench rows.</p></div>
        <div class="gate-note"><h3>Rules applied (rubric ${escape(agentSummary.rubric)})</h3><p>A T14 label needs at least five references; an interval limit that is not reached makes the label inconclusive; follow-up ends at the earlier of the study cutoff and the source's last evaluation, with the study-cutoff reading reported beside it. Since 0.4.2, a reference scoring 90% or more, or one that a different model from its own vendor leads by more than the margin in another harness, is report-only, and sets whose publisher reports training-time exposure are flagged like contamination. No primary set can decide the four-to-six-month hypothesis yet. ${docLink('research/WORKLOAD-RUBRICS.md#selections', 'Rubric ↗')}</p></div>
      </div>
      <p class="caption">Static fallback: ${docLink('research/PHASE1-CODING-PRO.md', 'Primary coding tranche ↗')} · ${docLink('research/PHASE1-AGENT-HISTORY.md', 'Agent tranche ↗')} · ${docLink('research/PHASE1-CODING-HISTORY.md', 'Coding history ↗')} · <a href="../data/derived/agent-history-pairs.csv">Agent pairs (CSV)</a> · <a href="../data/derived/coding-history-pairs.csv">Coding pairs (CSV)</a> · <a href="../data/derived/coding-pro-pairs.csv">SWE-Bench Pro pairs (CSV)</a> · <a href="../data/derived/coding-pro-board-pairs.csv">SWE-Bench Pro aggregate pairs (CSV)</a> · <a href="../data/derived/agent-tb2-pairs.csv">Terminal-Bench pairs (CSV)</a> · <a href="../data/derived/coding-openhands-pairs.csv">OpenHands pairs (CSV)</a> · ${docLink('research/PHASE1-AGENT-TERMINAL-BENCH.md', 'Terminal-Bench tranche ↗')} · ${siteLink('paper.html#p04', 'Return to P04 →')}</p>
    </section>
  </main>`;
}
