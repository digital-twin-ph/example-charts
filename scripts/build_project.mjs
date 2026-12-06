// THE CHARTS WORKED EXAMPLE: each kind of chart Fieldwork draws, from the worked examples' own data and workflows
// (Fieldwork's experiment 244; the practitioner, 2026-12-04: "a worked example just for visualizations ... This will also
// help improve and expand the repertoire of our chart widget"; and on harvesting: "Is it better to harvest outputs from
// projects and worked examples for a gallery rather than generate the outputs independently?").
//
// Most workflows are taken as they are from the examples, read at the commits named below. Three are built here, for the
// kinds of chart no runnable example draws, each on a copy of an example's own table, its provenance kept. Each workflow
// is run with Fieldwork's own modules before the project is written; one that does not finish stops the build.
//
// node scripts/build_project.mjs <a Fieldwork checkout, built> <the folder holding the example repositories>
import {execFileSync} from 'node:child_process';
import {writeFileSync} from 'node:fs';
import {gunzipSync, gzipSync} from 'node:zlib';
import {pathToFileURL} from 'node:url';
import {join, dirname} from 'node:path';
import {createHash} from 'node:crypto';

const [fieldwork, examples] = process.argv.slice(2);
if (!fieldwork || !examples) throw new Error('Give the path of a built Fieldwork checkout and of the folder holding the example repositories.');
const from = path => import(pathToFileURL(join(fieldwork, 'build', path)).href);
const {syncProjectManifest} = await from('project-manifest.js');
const {executeWorkflow, validateWorkflow} = await from('core.js');
const {workflowOfProject} = await from('project-document.js');
const {tableFromFetched} = await from('data-table-ui.js');
const root = join(dirname(new URL(import.meta.url).pathname), '..');

// EACH SOURCE AT A COMMIT, and the workflows taken from it by name; null takes every workflow that draws a chart.
const SOURCES = [
  ['example-1855-cholera-south-london', '37fb5715df900711da75428105ef6c0234b1a5b0', ['How many died per 1,000 people in each sub-district?', 'How did cholera in 1854 compare with 1849?']],
  ['example-1940-oswego-church-supper', '55d074c10d3181400b24d6db20719246d356c586', ['When did they fall ill?']],
  ['example-2015-mers-korea', 'a73d2336205744c8716dc6eedb7c8988d65557a7', ['Who were the 185 cases KDCA confirmed?', 'How many did each case infect?', 'Did it come in waves?', 'Who infected whom, and where?']],
  ['example-2026-syndromic-surveillance', '9c09950378258992c7ee910047e6aca56b726b6b', ['Was there an unusual rise in any syndrome?', 'How do the methods differ?']],
  ['example-2019-sierra-leone-measles', '00fdcc2115c13b23eb3cf0e470d092b0c68ef26b', ['Which districts had cases, and when?']],
  ['example-2026-drc-ebola', '753f6c14e289209cd596e4d8a0f9873498873564', null],
  ['example-2024-nigeria-immunization', 'e814f3dc79ae4835e7b190065ad4835d1542cf48', []],
];
const read = new Map();
const bundleOf = (repo, commit) => {
  const key = `${repo}@${commit}`;
  if (!read.has(key)) {
    const bytes = execFileSync('git', ['-C', join(examples, repo), 'show', `${commit}:fieldwork-project.json.gz`], {maxBuffer: 1 << 30});
    read.set(key, {bundle: JSON.parse(gunzipSync(bytes).toString('utf8')), sha256: createHash('sha256').update(bytes).digest('hex'), bytes: bytes.length});
  }
  return read.get(key);
};
const plain = doc => doc.workflow ?? doc;

const project = 'charts-from-the-worked-examples';
const workflows = [], taken = [], dictionaries = [], seen = new Set();
const add = (document, source) => {
  const key = `${project}/w${workflows.length + 1}`;
  const doc = structuredClone(document);
  doc.projectId = project; doc.workflowKey = key;
  workflows.push({key, document: doc}); taken.push({workflow: doc.name, ...source});
};
for (const [repo, commit, names] of SOURCES) {
  const {bundle} = bundleOf(repo, commit);
  for (const d of bundle.project.dictionaries ?? []) if (!seen.has(d.sha256)) { seen.add(d.sha256); dictionaries.push(d); }
  bundle.workflows.forEach((w, i) => {
    const doc = plain(workflowOfProject(bundle, i));
    if (names !== null && !names.includes(doc.name)) return;
    if (!doc.nodes.some(n => n.type === 'chart_output')) return;
    add(doc, {from: repo, commit});
  });
}

// THE KINDS NO RUNNABLE EXAMPLE DRAWS, built on a copy of an example's own table.
const tableOf = (repo, commit, name) => {
  const {bundle} = bundleOf(repo, commit);
  const i = bundle.workflows.findIndex(w => plain(w.document).name === name);
  return structuredClone(plain(workflowOfProject(bundle, i)).nodes.find(n => n.type === 'table_input'));
};
const node = (id, type, params, x = 0, y = 0) => ({id, type, x, y, params});
const edge = (id, a, b, port) => ({id, from: a, to: b, port});
const built = (name, nodes, edges, repo, commit, table) =>
  add({schema: 'fieldwork/workflow/1', name, nodes, edges}, {built: true, table: {from: repo, commit, workflow: table}});
const [, sCommit] = SOURCES[3];
const visits = {...tableOf('example-2026-syndromic-surveillance', sCommit, 'How do the methods differ?'), id: 'visits'};
built('Who came to the emergency departments, by age and sex?', [visits,
  node('by-age-sex', 'group_table', {label: 'Visits by age group and sex', by: ['age_group', 'sex'], aggregate: 'count', total: 'visits'}, 300),
  node('pyramid', 'chart_output', {label: 'Visits by age group and sex', figure: 'pyramid', keyColumn: 'age_group', panelsBy: 'sex',
    chartTitle: 'Emergency department visits by age group and sex, January to June 2026', xAxisTitle: 'Visits'}, 600)],
  [edge('e1', 'visits', 'by-age-sex', 'records'), edge('e2', 'by-age-sex', 'pyramid', 'records')],
  'example-2026-syndromic-surveillance', sCommit, 'How do the methods differ?');
built('How many visits did each facility have a day?', [structuredClone(visits),
  node('by-day', 'group_table', {label: 'Visits by day and facility', by: ['date', 'facility'], aggregate: 'count', total: 'visits'}, 300),
  node('dots', 'chart_output', {label: 'Every day’s visits, by facility', figure: 'dots', points: {along: 'date', colourBy: 'facility'},
    chartTitle: 'Visits each day, by facility, January to June 2026'}, 600, 0),
  node('strip', 'chart_output', {label: 'The range of each facility’s daily visits', figure: 'strip', points: {rows: 'facility'},
    chartTitle: 'Daily visits at each facility, January to June 2026'}, 600, 200)],
  [edge('e1', 'visits', 'by-day', 'records'), edge('e2', 'by-day', 'dots', 'records'), edge('e3', 'by-day', 'strip', 'records')],
  'example-2026-syndromic-surveillance', sCommit, 'How do the methods differ?');
const [, nCommit] = SOURCES[6];
const coverage = {...tableOf('example-2024-nigeria-immunization', nCommit, 'What changed from 2005 to 2024?'), id: 'coverage'};
built('Did DTP1 coverage rise from 2005 to 2024 in each LGA?', [coverage,
  node('xy', 'chart_output', {label: 'DTP1 coverage, 2005 against 2024', figure: 'xy',
    points: {pairBy: 'measure', pairX: 'dtp1_2005', pairY: 'dtp1_2024', matchOn: ['ID']}, chartTitle: 'DTP1 coverage in each LGA, 2005 against 2024, Nigeria'}, 300)],
  [edge('e1', 'coverage', 'xy', 'records')], 'example-2024-nigeria-immunization', nCommit, 'What changed from 2005 to 2024?');

// EVERY WORKFLOW RUN before anything is written. The study area's readiness is stood in for as Fieldwork's unit tests do;
// opened in Fieldwork, the run reasons for itself.
const kinds = new Map();
for (const w of workflows) {
  syncProjectManifest(w.document, true);
  validateWorkflow(w.document);
  const areas = w.document.nodes.filter(n => n.type === 'study_area').map(n => n.id);
  // A TABLE FETCHED BY ADDRESS keeps no rows in the project, as in its example. For the run, the file is read from the
  // example's own repository at the commit its address names, checked against the digest the step keeps, and read as
  // Fieldwork's Fetch the table reads it. The project written keeps the address, not the rows.
  const runnable = structuredClone(w.document);
  for (const n of runnable.nodes) {
    const remote = n.type === 'table_input' && !n.params.data.rows.length && n.params.remote;
    if (!remote) continue;
    const at = remote.url.match(/^https:\/\/raw\.githubusercontent\.com\/digital-twin-ph\/([^/]+)\/([0-9a-f]{40})\/(.+)$/);
    if (!at) throw new Error(`${w.document.name}: ${remote.url} is not a file of an example repository at a commit.`);
    const bytes = execFileSync('git', ['-C', join(examples, at[1]), 'show', `${at[2]}:${at[3]}`], {maxBuffer: 1 << 30});
    const digest = createHash('sha256').update(bytes).digest('hex');
    if (remote.sha256 && digest !== remote.sha256) throw new Error(`${at[3]} at ${at[2].slice(0, 7)} is not the file the step names.`);
    const read = await tableFromFetched(new File([bytes], at[3].split('/').pop()), {keys: n.params.keys, valueField: n.params.valueField, unit: n.params.unit,
      ...(n.params.wide ? {wide: n.params.wide} : {}), primaryKey: n.params.data.primaryKey, secondaryKeys: n.params.data.secondaryKeys});
    n.params.data = {...read.data, ...(n.params.data.source ? {source: n.params.data.source} : {})};
    if (read.sourceTable) n.params.sourceTable = read.sourceTable;
  }
  const run = await executeWorkflow(runnable,
    async () => areas.map(id => ({subject: `urn:fieldwork:area:${id}`, predicate: 'urn:fieldwork:readyForSpatialAnalysis', object: 'true'})));
  const failed = run.unfinished?.length ? run.unfinished.map(u => `${u.nodeId}: ${u.message}`).join('; ') : '';
  if (failed) throw new Error(`${w.document.name}: ${failed}`);
  for (const n of w.document.nodes) if (n.type === 'chart_output') kinds.set(n.params.figure ?? 'bars', (kinds.get(n.params.figure ?? 'bars') ?? 0) + 1);
  console.log(`ran: ${w.document.name}`);
}

const bundle = {schema: 'fieldwork/project-document/1', exportedAt: '2026-12-06T00:00:00.000Z', project: {schema: 'fieldwork/project/2', id: project,
  name: 'Charts from the worked examples', subject: 'Each kind of chart Fieldwork draws, from the worked examples’ own data and workflows',
  workflows: workflows.map(w => w.key), createdAt: '2026-12-06T00:00:00.000Z', changedAt: '2026-12-06T00:00:00.000Z',
  ...(dictionaries.length ? {dictionaries} : {})}, workflows};
const text = JSON.stringify(bundle), gz = gzipSync(text);
writeFileSync(join(root, 'fieldwork-project.json.gz'), gz);
writeFileSync(join(root, 'sources.json'), JSON.stringify({
  what: 'Where each workflow of fieldwork-project.json.gz came from: taken from an example at a commit, or built here on a table taken from one.',
  examples: [...read.entries()].map(([key, v]) => ({repository: `https://github.com/digital-twin-ph/${key.split('@')[0]}`, commit: key.split('@')[1],
    file: 'fieldwork-project.json.gz', sha256: v.sha256, bytes: v.bytes})),
  workflows: taken, charts: Object.fromEntries([...kinds].sort())}, null, 1) + '\n');
console.log(`wrote fieldwork-project.json.gz: ${workflows.length} workflows, ${[...kinds.values()].reduce((a, b) => a + b, 0)} charts `
  + `(${[...kinds].map(([k, n]) => `${k} ${n}`).join(', ')}), ${(gz.length / 1e6).toFixed(1)} MB`);
