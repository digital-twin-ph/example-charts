// VEGA-LITE'S EXAMPLE GALLERY, REPRODUCED IN FIELDWORK FROM THE WORKED EXAMPLES' OWN DATA.
//
// The practitioner, 2026-12-06: "We are supposed to reproduce as much of the Vega-lite gallery and if we can use our
// worked example data well and good." Each gallery example Chart draws (Fieldwork's chart gallery audit,
// docs/audits/chart-gallery-inventory.md) is one workflow here: a worked example's own table and its own steps, taken
// from the example at a pinned commit, and a Chart step named after the gallery example it reproduces. A step is added
// only where the gallery example needs the table shaped differently from any step the example already has.
//
//   node scripts/build_project.mjs <Fieldwork, built> <the folder holding the example repositories>
//
// Every workflow is run with Fieldwork's own modules before the project is written. The project writes towards a
// gallery, so Fieldwork's Notes tab shows the charts two to a row.
import {execFileSync} from 'node:child_process';
import {writeFileSync} from 'node:fs';
import {gunzipSync, gzipSync} from 'node:zlib';
import {pathToFileURL} from 'node:url';
import {join, dirname} from 'node:path';
import {createHash} from 'node:crypto';

const [fieldwork, examples] = process.argv.slice(2);
if (!fieldwork || !examples) throw new Error('Usage: node scripts/build_project.mjs <Fieldwork, built> <the example repositories>');
const from = path => import(pathToFileURL(join(fieldwork, 'build', path)).href);
const {syncProjectManifest} = await from('project-manifest.js');
const {assignPayloadRefs} = await from('project.js');
const {executeWorkflow, validateWorkflow} = await from('core.js');
const {workflowOfProject, projectDocument} = await from('project-document.js');
const {tableFromFetched} = await from('data-table-ui.js');
const root = join(dirname(new URL(import.meta.url).pathname), '..');

// THE EXAMPLES, each at the commit Fieldwork pins.
const AT = {
  'example-1855-cholera-south-london': '37fb5715df900711da75428105ef6c0234b1a5b0',
  'example-1940-oswego-church-supper': '55d074c10d3181400b24d6db20719246d356c586',
  'example-2015-mers-korea': 'a73d2336205744c8716dc6eedb7c8988d65557a7',
  'example-2021-salmonella-germany': '10e03829a6b9a7efdb1dea3274f2e12a422a671a',
  'example-2024-nigeria-immunization': 'e814f3dc79ae4835e7b190065ad4835d1542cf48',
  'example-2026-drc-ebola': '753f6c14e289209cd596e4d8a0f9873498873564',
  'example-2026-drc-street-networks': 'd56025bae15a8c66ee50d5ec069d1aed6ae34b58',
  'example-2026-open-access-epi-journals': '2a3240db6e3f5d68b298395e8acdb079f00bb832',
  'example-2026-syndromic-surveillance': '9c09950378258992c7ee910047e6aca56b726b6b',
  'example-2026-sea-level-rise-philippines': 'a84f43fd1928e6ac5059666fb267c71fa0c422ba',
  'example-2014-west-africa-ebola-genomics': '0e5af00158a862173235e56531505f56119daa8d',
  'example-2025-africa-hiv-drug-resistance': 'f7650f707bc52cba249978f8ca12a3fc6f819a23',
};
const read = new Map();
const bundleOf = repo => {
  const commit = AT[repo];
  if (!commit) throw new Error(`${repo} has no pinned commit here.`);
  if (!read.has(repo)) {
    const bytes = execFileSync('git', ['-C', join(examples, repo), 'show', `${commit}:fieldwork-project.json.gz`], {maxBuffer: 1 << 30});
    read.set(repo, {bundle: JSON.parse(gunzipSync(bytes).toString('utf8')), sha256: createHash('sha256').update(bytes).digest('hex'), bytes: bytes.length});
  }
  return read.get(repo).bundle;
};
const plain = doc => doc.workflow ?? doc;
const workflowIn = (repo, name) => {
  const bundle = bundleOf(repo);
  const i = bundle.workflows.findIndex(w => plain(w.document).name === name);
  if (i < 0) throw new Error(`${repo} has no workflow "${name}".`);
  return plain(workflowOfProject(bundle, i));
};

/** A STEP AND EVERYTHING IT READS FROM, as the example has them: the nodes upstream of `id` and the edges between them. */
const upTo = (repo, name, id) => {
  const doc = workflowIn(repo, name);
  const keep = new Set([id]);
  for (let grew = true; grew;) {
    grew = false;
    for (const e of doc.edges) if (keep.has(e.to) && !keep.has(e.from)) { keep.add(e.from); grew = true; }
  }
  if (!doc.nodes.some(n => n.id === id)) throw new Error(`"${name}" has no step ${id}.`);
  return {nodes: structuredClone(doc.nodes.filter(n => keep.has(n.id))), edges: structuredClone(doc.edges.filter(e => keep.has(e.from) && keep.has(e.to))),
    chartOf: chart => structuredClone(doc.nodes.find(n => n.id === chart)?.params)};
};
const node = (id, type, params) => ({id, type, x: 0, y: 0, params});

// THE GALLERY: one entry per Vega-Lite example, in the gallery's own order.
const gallery = [];
/** `steps` follow the example's step `at`, each reading the one before it; the chart reads the last. */
const reproduce = (key, title, repo, workflow, at, chart, steps = []) => gallery.push({key, title, repo, workflow, at, chart, steps});
/** A MAP FROM A WORKED EXAMPLE (the practitioner, 2026-12-07: "And let's include some of our maps from worked examples"):
 *  the example's own map step `at` and every step it reads, as the example has them; `title` names the map. */
const reproduceMap = (key, title, repo, workflow, at, settings = {}) => gallery.push({key, title, repo, workflow, at, map: settings, steps: []});
/** A NETWORK FROM A WORKED EXAMPLE (the practitioner, 2026-12-07: "We should also include Network outputs"): the example's
 *  own Network step `at` and every step it reads. Vega-Lite's gallery has no network, so these are Fieldwork's only. */
const reproduceNetwork = (key, title, repo, workflow, at) => gallery.push({key, title, repo, workflow, at, network: true, steps: []});
/** A PHYLOGENETIC TREE FROM A WORKED EXAMPLE (experiment 259, Phase B): the example's Phylogenetic tree step and its
 *  downstream output so the workflow executes cleanly and the Gallery harvests the scale-barred Experiment-256 SVG phylogram. */
const reproduceTree = (key, title, repo, workflow, at, treeNode) => gallery.push({key, title, repo, workflow, at, treeNode, fieldworkOnly: true, steps: []});

// CENSUS TABLES, read at a pinned commit (the practitioner, 2026-12-09: Kenya and Rwanda, "at the height of the HIV
// pandemic and the most recent"). Not a worked example: the census-tables repository's own files, each with its provenance.
const CENSUS = {repo: 'census-tables', commit: '9bff4698893bf3351943675cac5a6a23c3685100'};
const censusTable = async (id, iso, label) => {
  const file = `${iso}/age-sex-75plus.csv`;
  const bytes = execFileSync('git', ['-C', join(examples, CENSUS.repo), 'show', `${CENSUS.commit}:${file}`]);
  const sha256 = createHash('sha256').update(bytes).digest('hex');
  const settings = {keys: ['census', 'age'], valueField: 'persons', unit: 'persons', wide: {keys: ['census', 'age'], valueFields: ['male', 'female'], measureKey: 'sex'}};
  const read = await tableFromFetched(new File([bytes], `age-sex-75plus-${iso}.csv`), settings);
  const remote = {url: `https://raw.githubusercontent.com/digital-twin-ph/${CENSUS.repo}/${CENSUS.commit}/${file}`, sha256, bytes: bytes.length};
  return node(id, 'table_input', {label, ...settings, keys: [...settings.wide.keys, settings.wide.measureKey], source: {filename: `age-sex-75plus-${iso}.csv`, bytes: bytes.length, sha256, rows: read.data.rows.length / 2}, remote,
    data: read.data, ...(read.sourceTable ? {sourceTable: read.sourceTable} : {})});
};
/** A WORKFLOW OF FIELDWORK'S OWN, from files this example reads at a pinned commit rather than a worked example's steps. */
const own = (key, title, build) => gallery.push({key, title, own: build, steps: []});

// AUTHORED RULES that compute one column from two, as an example's own rules do.
const compute = (label, fields, column, left, operator, right) => node('compute', 'apply_ruleset', {label,
  ruleset: {id: 'urn:fieldwork:ruleset:extract-contract', version: '1.0.0', title: 'Rules written in this workflow', inputs: [['projections', 'table']], output: 'table'},
  parameters: {}, authored: {title: label, mustNotBeReadAs: '', parameters: [],
    fields: fields.map(([attribute, predicate, unitLabel]) => ({attribute, predicate, kind: 'number', label: attribute, unit: 'http://qudt.org/vocab/unit/NUM', unitLabel})),
    rules: [{any: [{all: []}], then: [{predicate: `fwa:c_${column.replace(/\W+/g, '_')}`, column, compute: {left, operator, right}}]}]}});

const SL = 'example-1855-cholera-south-london', OS = 'example-1940-oswego-church-supper', MERS = 'example-2015-mers-korea',
  SAL = 'example-2021-salmonella-germany', NG = 'example-2024-nigeria-immunization', EB = 'example-2026-drc-ebola',
  SYN = 'example-2026-syndromic-surveillance', ST = 'example-2026-drc-street-networks',
  SLR = 'example-2026-sea-level-rise-philippines';
const RATE = ['How many died per 1,000 people in each sub-district?', 'mortality'];
const XII = ['How did cholera in 1854 compare with 1849?', 'table-xii'];
const KDCA = ['Who were the 185 cases KDCA confirmed?'];
const VISITS = ['How do the methods differ?', 'apply_ruleset-1795309977474'];
const DAILY = ['How do the methods differ?', 'case_series-1795309980890'];
const NIGERIA = ['What changed from 2005 to 2024?', 'table_input-1793748696854'];
const SALCASES = ['Who were the cases?', 'select_rows-1794800000002'];

// Bar charts
reproduce('bar', 'Simple Bar Chart', MERS, KDCA[0], 'group_table-1794679912756',
  {chartTitle: 'MERS cases by week of report, South Korea, 2015'});
reproduce('bar_aggregate', 'Aggregate Bar Chart', SAL, 'Where did the cases live?', 'group_table-1794800000025',
  {keyColumn: 'iso', chartTitle: 'Salmonella Braenderup cases by federal state, Germany, 2021', xAxisTitle: 'Federal state (ISO 3166-2)'});
reproduce('bar_aggregate_sort_by_encoding', 'Aggregate Bar Chart (Sorted)', SL, RATE[0], RATE[1], {copy: 'ranked-bars'});
reproduce('stacked_bar_weather', 'Stacked Bar Chart', MERS, 'Did it come in waves?', 'case_series-1794680000005', {copy: 'chart_output-1794680000006'});
reproduce('bar_month_temporal_band_center', 'Bar Chart with bars centered on time ticks', OS, 'When did they fall ill?', 'case_series-1794700000003',
  {copy: 'chart_output-1794700000004'});
reproduce('bar_negative', 'Bar Chart with Negative Values', SL, XII[0], XII[1],
  {keyColumn: 'sub_district', chartTitle: 'Change in cholera deaths, 1854 less 1849, by sub-district', yAxisTitle: 'Deaths, 1854 less 1849'},
  [compute('1854 less 1849', [['deaths 1854', 'fwa:deaths_1854', 'deaths'], ['deaths 1849', 'fwa:deaths_1849', 'deaths']], 'deaths 1854 less 1849',
    {field: 'fwa:deaths_1854'}, 'minus', {field: 'fwa:deaths_1849'}),
  node('change', 'select_rows', {label: 'The change alone', keyColumn: 'measure', values: ['deaths 1854 less 1849']})]);
reproduce('bar_binned_data', 'Bar Chart from binned data', MERS, 'How deadly was it, and for whom?', 'table_input-1794679923588',
  {keyColumn: 'age_class', chartTitle: 'MERS cases by age class, South Korea, 2015'},
  [node('by-age', 'group_table', {label: 'Cases by age class', by: ['age_class'], aggregate: 'count'})]);
reproduce('bar_percent_of_total', 'Percentage of Total', MERS, 'Who infected whom, and where?', 'table_input-1794679889421',
  {keyColumn: 'exposure', chartTitle: 'Where each MERS transmission happened, % of 98 probable links'},
  [node('share', 'group_table', {label: 'Links by setting, % of all', by: ['exposure'], aggregate: 'count', share: {within: []}}),
    node('percent', 'select_rows', {label: 'The shares', keyColumn: 'statistic', values: ['% of all']})]);
reproduce('bar_diverging_stack_population_pyramid', 'Population Pyramid (diverging stack)', SYN, ...VISITS,
  {figure: 'pyramid', keyColumn: 'age_group', panelsBy: 'sex', chartTitle: 'Emergency department visits by age group and sex, January to June 2026', xAxisTitle: 'Visits'},
  [node('by-age-sex', 'group_table', {label: 'Visits by age group and sex', by: ['age_group', 'sex'], aggregate: 'count'})]);
reproduce('concat_population_pyramid', 'Population Pyramid (concatenated)', SAL, ...SALCASES,
  {figure: 'pyramid', keyColumn: 'age_group7', panelsBy: 'sex', chartTitle: 'Salmonella Braenderup cases by age group and sex, Germany, 2021', xAxisTitle: 'Cases'},
  [node('cases', 'select_rows', {label: 'The cases', keyColumn: 'fall', values: ['1']}),
    node('sex-known', 'select_rows', {label: 'Sex recorded', keyColumn: 'sex', values: ['Female', 'Male']}),
    node('by-age-sex', 'group_table', {label: 'Cases by age group and sex', by: ['age_group7', 'sex'], aggregate: 'count'})]);
reproduce('trellis_bar', 'Trellis Bar Chart', SAL, 'Who were the cases?', 'group_table-1794800000003',
  {keyColumn: 'age_group7', panelsBy: 'fall', chartTitle: 'Age groups of cases (1) and classical controls (0), %, Germany, 2021'},
  [node('percent', 'select_rows', {label: 'The shares', keyColumn: 'statistic', values: ['% within fall']})]);

// Scatter and strip plots
reproduce('point_2d', 'Scatterplot', NG, ...NIGERIA,
  {figure: 'xy', points: {pairBy: 'measure', pairX: 'dtp1_2005', pairY: 'dtp1_2024', matchOn: ['ID']}, chartTitle: 'DTP1 coverage in each LGA, 2005 against 2024, Nigeria'});
reproduce('circle', 'Filled Circles', NG, ...NIGERIA,
  {figure: 'xy', points: {pairBy: 'measure', pairX: 'dtp1_2014', pairY: 'dtp1_2024', matchOn: ['ID']}, chartTitle: 'DTP1 coverage in each LGA, 2014 against 2024, Nigeria'});
reproduce('tick_strip', 'Strip Plot', SYN, ...VISITS,
  {figure: 'strip', points: {rows: 'facility'}, chartTitle: 'Daily visits at each facility, January to June 2026'},
  [node('by-day', 'group_table', {label: 'Visits by day and facility', by: ['date', 'facility'], aggregate: 'count'})]);

// Line charts
reproduce('line', 'Line Chart', EB, 'What has been published on Ebola, bats and mining, where, and when?', 'group_table-1798000005000',
  {mark: 'line', chartTitle: 'Works on Ebola, bats and mining, each year'});
reproduce('line_overlay', 'Line Chart with Point Markers', MERS, 'Did it come in waves?', 'table_input-1794680000001',
  {mark: 'line', chartTitle: 'MERS cases by day of onset, South Korea, 2015'},
  [node('by-day', 'case_series', {label: 'Cases by day of onset', source: 'table', dateField: 'dt_onset', dateKind: 'onset', period: 'day', rowAsCase: true, caseId: 'id'})]);
reproduce('line_overlay_stroked', 'Line Chart with Stroked Point Markers', SYN, ...VISITS,
  {mark: 'line', chartTitle: 'Emergency department visits by week, January to June 2026'},
  [node('by-week', 'case_series', {label: 'Visits by week', source: 'table', dateField: 'date', dateKind: 'other', period: 'week', rowAsCase: true, caseId: 'visit_id'})]);
reproduce('line_color', 'Multi Series Line Chart', SYN, 'Was there an unusual rise in any syndrome?', 'case_series-1795309953056', {copy: 'chart_output-1795309962841'});
reproduce('repeat_layer', 'Multi Series Line Chart with Repeat Operator', SYN, ...VISITS,
  {figure: 'series', panelsBy: 'syndrome', chartTitle: 'Visits by week, one line per syndrome, January to June 2026'},
  [node('by-week', 'case_series', {label: 'Visits by week and syndrome', source: 'table', dateField: 'date', dateKind: 'other', period: 'week', rowAsCase: true, caseId: 'visit_id', splitBy: 'syndrome'})]);
reproduce('line_color_halo', 'Multi Series Line Chart with Halo Stroke', MERS, 'Did it come in waves?', 'case_series-1794680000005',
  {figure: 'series', panelsBy: 'generation', chartTitle: 'MERS cases by day of onset, one line per generation, South Korea, 2015'});
reproduce('line_skip_invalid_mid_overlay', 'Line Chart with Markers and Invalid Values', SYN, 'How do the methods differ?', 'detect_unusual_counts-1795309991507',
  {copy: 'chart_output-1795309999509'});
reproduce('line_strokedash', 'Line Chart with Varying Stroke Dash', SYN, 'How do the methods differ?', 'detect_unusual_counts-1795309988924',
  {copy: 'chart_output-1795309996891'});

// Table-based plots
reproduce('rect_heatmap', 'Table Heatmap', SYN, ...VISITS,
  {figure: 'heatmap', points: {rows: 'syndrome', along: 'facility'}, chartTitle: 'Visits by syndrome and facility, January to June 2026'},
  [node('by-cell', 'group_table', {label: 'Visits by syndrome and facility', by: ['syndrome', 'facility'], aggregate: 'count'})]);
reproduce('rect_heatmap_weather', 'Annual Weather Heatmap', SYN, ...VISITS,
  {figure: 'heatmap', points: {rows: 'facility', along: 'date'}, chartTitle: 'Visits each day at each facility, January to June 2026'},
  [node('by-day', 'group_table', {label: 'Visits by day and facility', by: ['date', 'facility'], aggregate: 'count'})]);
reproduce('rect_lasagna', 'Lasagna Plot', SYN, ...DAILY,
  {figure: 'heatmap', points: {rows: 'syndrome', along: 'period'}, chartTitle: 'Visits each day, one row per syndrome, January to June 2026'});

// Labels and annotation: a line across the chart (Chart 0.29.0)
reproduce('layer_bar_annotations', 'Bar Chart Highlighting Values beyond a Threshold', MERS, KDCA[0], 'group_table-1794679912756',
  {level: {at: 'median', label: '', markPast: true}, chartTitle: 'MERS cases by week of report, the weeks above the median coloured, South Korea, 2015'});
reproduce('layer_precipitation_mean', 'Mean overlay over precipitation chart', SYN, ...VISITS,
  {level: {at: 'mean', label: ''}, chartTitle: 'Emergency department visits by week, with the weekly mean, January to June 2026'},
  [node('by-week', 'case_series', {label: 'Visits by week', source: 'table', dateField: 'date', dateKind: 'other', period: 'week', rowAsCase: true, caseId: 'visit_id'})]);

reproduce('layer_falkensee', 'Line Chart with Highlighted Rectangles', SYN, ...DAILY,
  {figure: 'series', panelsBy: 'syndrome', seriesMarks: {gastrointestinal: 'line', rash: 'line'},
    periods: [{from: '2026-04-13', to: '2026-04-22', label: 'Seeded outbreak, North General'}, {from: '2026-05-04', to: '2026-05-24', label: 'Seeded measles cluster, Riverside'}],
    chartTitle: 'Gastrointestinal and rash visits each day, with the seeded outbreak and measles cluster, January to June 2026'});

reproduce('layer_line_rolling_mean_point_raw', 'Layering Rolling Averages over Raw Values', MERS, 'Did it come in waves?', 'table_input-1794680000001',
  {mark: 'point', trend: {kind: 'moving', periods: 7}, chartTitle: 'MERS cases by day of onset, with the 7-day moving average, South Korea, 2015'},
  [node('by-day', 'case_series', {label: 'Cases by day of onset', source: 'table', dateField: 'dt_onset', dateKind: 'onset', period: 'day', rowAsCase: true, caseId: 'id'})]);
reproduce('layer_line_mean_point_raw', 'Layering Averages over Raw Values', MERS, 'Did it come in waves?', 'table_input-1794680000001',
  {mark: 'point', trend: {kind: 'mean-by', unit: 'week'}, chartTitle: 'MERS cases by day of onset, with the mean of each week, South Korea, 2015'},
  [node('by-day', 'case_series', {label: 'Cases by day of onset', source: 'table', dateField: 'dt_onset', dateKind: 'onset', period: 'day', rowAsCase: true, caseId: 'id'})]);

// Other: shaped by a step first
reproduce('lookup', 'Lookup', SL, XII[0], 'select_rows-1793490592655', {copy: 'chart_output-1793490594441'});
reproduce('layer_point_errorbar_ci', 'Error Bars Showing Confidence Interval', SAL, 'Adjusted for age and sex, is Galia melon still the answer?', 'regression-1793810617601',
  {chartTitle: 'Galia melon and Salmonella Braenderup, odds ratios adjusted for age group and sex'});
// THE MIDDLE LINE AND ITS RANGE (Chart 0.34.0; the practitioner, 2026-12-15: "We should update the gallery with new maps
// and charts"): the sea-level example's eighth workflow, each scenario's median and likely range every decade to 2150.
reproduce('layer_line_errorband_ci', 'Line Chart with Confidence Interval Band', SLR,
  'How does Manila’s projected rise grow, decade by decade, in each scenario?', 'select_rows-1797373300895',
  {copy: 'chart_output-1797373303030'});

// Shaped by the steps Fieldwork gained in 0.222 (the practitioner, 2026-12-09): each row beside its group's value, in
// Total within groups, and the first rows by a number, in Select rows. These five were gaps until then.
const besideMean = (label, by) => node('mean', 'group_table', {label, by, aggregate: 'mean', beside: true});
const less = (label, value, mean, column) => compute(label, [[value, 'fwa:value', ''], [mean, 'fwa:mean', '']], column,
  {field: 'fwa:value'}, 'minus', {field: 'fwa:mean'});
const asValue = (label, by, column) => node('as-value', 'group_table', {label, by, aggregate: 'sum', total: column});
reproduce('joinaggregate_mean_difference', 'Calculate Difference from Average', SL, RATE[0], RATE[1],
  {keyColumn: 'sub_district', chartTitle: 'Cholera deaths per 1,000, each sub-district less the mean of all, South London, 1854', yAxisTitle: 'Per 1,000, less the mean'},
  [besideMean('The mean beside each sub-district', []),
    less('The rate less the mean', 'per 1,000 people', 'mean of per 1,000 people over all rows', 'difference from the mean'),
    asValue('The difference, one per sub-district', ['sub_district'], 'difference from the mean')]);
reproduce('joinaggregate_mean_difference_by_year', 'Calculate Difference from Annual Average', SYN, ...VISITS,
  {keyColumn: 'syndrome', panelsBy: 'facility', chartTitle: 'Visits by syndrome, less the mean of their facility, January to June 2026', yAxisTitle: 'Visits, less the facility’s mean'},
  [node('by-cell', 'group_table', {label: 'Visits by syndrome and facility', by: ['facility', 'syndrome'], aggregate: 'count'}),
    node('mean', 'group_table', {label: 'Each facility’s mean beside its syndromes', by: ['facility'], aggregate: 'mean', beside: true}),
    less('Visits less the facility’s mean', 'rows', 'mean of rows within facility', 'difference from the mean'),
    asValue('The difference, one per syndrome and facility', ['facility', 'syndrome'], 'difference from the mean')]);
reproduce('joinaggregate_residual_graph', 'Calculate Residuals', SYN, ...VISITS,
  {mark: 'point', chartTitle: 'Emergency department visits each week, less the weekly mean, January to June 2026', yAxisTitle: 'Visits, less the mean'},
  [node('by-week', 'case_series', {label: 'Visits by week', source: 'table', dateField: 'date', dateKind: 'other', period: 'week', rowAsCase: true, caseId: 'visit_id'}),
    besideMean('The weekly mean beside each week', []),
    less('Visits less the mean', 'cases', 'mean of cases over all rows', 'difference from the mean'),
    asValue('The difference, one per week', ['period'], 'difference from the mean')]);
reproduce('window_top_k', 'Top-K Items', SAL, 'Where did the cases live?', 'group_table-1794800000025',
  {keyColumn: 'iso', chartTitle: 'The five federal states with the most Salmonella Braenderup cases, Germany, 2021', xAxisTitle: 'Federal state (ISO 3166-2)'},
  [node('top', 'select_rows', {label: 'The five with the most cases', keyColumn: 'cases', values: [], first: {n: 5, by: 'cases', order: 'largest'}})]);
reproduce('bar_argmax', 'Bar Chart Showing Argmax Value', MERS, 'Who spread it, and how fast?', 'table_input-1794679937638',
  {keyColumn: 'from', panelsBy: 'exposure', chartTitle: 'In each setting, the MERS case who infected the most others, South Korea, 2015', yAxisTitle: 'Cases infected'},
  [node('by-source', 'group_table', {label: 'Cases each case infected, in each setting', by: ['exposure', 'from'], aggregate: 'count'}),
    node('top', 'select_rows', {label: 'The most in each setting', keyColumn: 'rows', values: [], first: {n: 1, by: 'rows', order: 'largest', within: ['exposure']}})]);

// Maps: the gallery's map examples, each a worked example's own map as Map draws it. Its Rwanda census map was the
// first choice for geo_repeat; it reads raster windows from the browser's local storage, which this build, run in Node,
// does not have, so Bunia's streets by source stand in (2026-12-07).
reproduceMap('geo_choropleth', 'Choropleth of Unemployment Rate per County', NG, 'Where is DTP1 coverage lowest?', 'map_output-1793748678420');
reproduceMap('geo_circle', 'One Dot per Zipcode in the U.S.', MERS, 'Where were the cases in hospital?', 'map_output-1794679906640');
reproduceMap('geo_layer', 'One Dot per Airport in the U.S. Overlayed on Geoshape', OS, 'Where was the church supper?', 'map_output-1793643957690');
reproduceMap('geo_rule', 'Rules (line segments) Connecting SEA to every Airport Reachable via Direct Flights', ST,
  'From Tchomia, Kasenyi and Mahagi Port, which Kikuube landing is nearest across the lake, and how far?', 'map');
reproduceMap('geo_repeat', 'Three Choropleths Representing Disjoint Data from the Same Table', ST, 'Which streets reach Bunia\'s hospital on foot, by source?', 'map');
reproduceMap('geo_line', 'Line between Airports in the U.S.', ST, 'How far is Nimule from Pakwach along the Albert Nile?', 'map');

// MAPS OF FIELDWORK'S OWN, as Vega-Lite's gallery has none like them (the practitioner, 2026-12-15: "We should update the
// gallery with new maps and charts"): ColorBrewer's colours at a number of classes other than five (Map 0.65.0), and a
// map diverging at a centre (Map 0.64.0).
const ownMap = (key, title, repo, workflow, at, settings = {}) => gallery.push({key, title, repo, workflow, at, map: settings, fieldworkOnly: true, steps: []});
ownMap('map_seven_classes', 'Seven classes at values given', NG, 'Where is DTP1 coverage lowest?', 'map_output-1793748678420',
  // Coverage is a share, 0 to 1: 109, 61, 92, 90, 108, 173 and 141 of the 774 LGAs in the seven classes.
  {polygonClasses: {by: 'at', at: [0.4, 0.5, 0.6, 0.7, 0.8, 0.9]}});
ownMap('map_diverging', 'Diverging at a centre', NG, 'What changed from 2005 to 2024?', 'map_output-1793748712970',
  {polygonClasses: {by: 'diverging', centre: 0}});
// NOT YET: the sea level's contours with the ground below them in Blues (the sea-level example's fifth workflow). Its
// rasters are kept in the browser's storage, which this build, run in Node, does not have (2026-12-15), as Rwanda's were.

// Networks: Fieldwork's own, as Vega-Lite's gallery has none. The open-access example's two, drawn by its Network steps.
const OA = 'example-2026-open-access-epi-journals';
const OA_W = 'Which journals publish open-access field epidemiology, how many works a year, and where are their authors?';
reproduceNetwork('network_countries', 'Countries whose authors publish together', OA, OA_W, 'network_output-1797000017000');
reproduceNetwork('network_coauthors', 'Who writes together in Eurosurveillance', OA, OA_W, 'network_output-1797000023000');

// THE CENSUS PYRAMIDS LAST, as the README numbers them (2026-12-15: they were built first, so every number from 1 to 46
// in the README was one less than the Notes tab's).
own('census_pyramids', 'Population pyramids, side by side', async () => {
  const ken = await censusTable('kenya', 'KEN', 'Kenya by age and sex, 1999 and 2019');
  const rwa = await censusTable('rwanda', 'RWA', 'Rwanda by age and sex, 1991 and 2022');
  const nodes = [ken, rwa,
    node('both', 'append_rows', {label: 'Kenya and Rwanda together'}),
    node('known', 'select_rows', {label: 'Age known', keyColumn: 'age', values: ['Unknown'], leaveOut: true}),
    node('chart', 'chart_output', {label: 'Population pyramids, side by side', figure: 'pyramid', renderer: 'vega-lite', keyColumn: 'age', panelsBy: 'sex',
      pyramidsBy: 'census', pyramidScale: 'percent',
      chartTitle: 'Kenya and Rwanda by age and sex, near the height of HIV and at the latest census'})];
  const edges = [{id: 'e1', from: 'kenya', to: 'both', port: 'records'}, {id: 'e2', from: 'rwanda', to: 'both', port: 'records_2'},
    {id: 'e3', from: 'both', to: 'known', port: 'records'}, {id: 'e4', from: 'known', to: 'chart', port: 'records'}];
  return {nodes, edges};
});

// Genomic epidemiology (experiment 259, Phase B): Fieldwork's scale-barred SVG phylogram and SDRM-masked TN93 molecular network.
const EBOV = 'example-2014-west-africa-ebola-genomics';
const EBOV_W6 = 'How does the 1,610-genome Ebola phylogeny unfold across countries and time?';
reproduceTree('phylo_ebola_1610', 'Phylogenetic tree (1,610 Ebola genomes)', EBOV, EBOV_W6, 'tbl_clock', 'tree_makona');
const HIV = 'example-2025-africa-hiv-drug-resistance';
const HIV_W6 = 'Can we call WHO 2009 SDRMs and HIV-1 molecular clusters directly from 277 raw GenBank pol sequences?';
reproduceNetwork('network_hiv_pol_clusters', 'HIV-1 pol molecular cluster network', HIV, HIV_W6, 'net_clusters');

// THE QUESTION EACH ANSWERS. A worked example's workflow is named for the question it answers (the practitioner,
// 2026-11-15), so each is named for its gallery example and its question. Where none is given here, the chart answers
// the question of the workflow its steps were taken from.
const ASK = {
  bar: 'How many MERS cases were reported each week?',
  bar_negative: 'Where did cholera deaths rise or fall from 1849 to 1854?',
  bar_binned_data: 'How old were the MERS cases?',
  bar_percent_of_total: 'Where did each MERS transmission happen?',
  bar_diverging_stack_population_pyramid: 'Who came to the emergency departments, by age and sex?',
  concat_population_pyramid: 'Who were the cases, by age and sex?',
  trellis_bar: 'Were the cases older or younger than the controls?',
  point_2d: 'Did DTP1 coverage rise from 2005 to 2024 in each LGA?',
  circle: 'Did DTP1 coverage rise from 2014 to 2024 in each LGA?',
  tick_strip: 'How spread out were each facility’s daily visits?',
  line: 'How many works on Ebola, bats and mining were published each year?',
  line_overlay: 'How many MERS cases fell ill each day?',
  line_overlay_stroked: 'How many visits were there each week?',
  repeat_layer: 'How did each syndrome’s visits change week by week?',
  line_color_halo: 'When did each generation of MERS cases fall ill?',
  network_countries: 'Which countries\' authors publish open-access field epidemiology together?',
  network_coauthors: 'Who writes together in Eurosurveillance?',
  layer_line_errorband_ci: 'How does Manila’s projected rise grow, decade by decade, in each scenario?',
  map_seven_classes: 'Where is DTP1 coverage lowest, in seven classes?',
  map_diverging: 'Where did DTP1 coverage rise or fall from 2005 to 2024?',
  rect_heatmap: 'Which syndromes came to which facilities?',
  rect_heatmap_weather: 'How many visits did each facility have each day?',
  rect_lasagna: 'How many visits did each syndrome have each day?',
  layer_bar_annotations: 'In which weeks were more MERS cases reported than in the median week?',
  layer_precipitation_mean: 'Which weeks had more visits than the weekly mean?',
  layer_falkensee: 'Did the seeded outbreak and measles cluster show in the daily visits?',
  layer_line_rolling_mean_point_raw: 'How did MERS onsets rise and fall, smoothed over a week?',
  layer_line_mean_point_raw: 'How many MERS cases fell ill on an average day of each week?',
  joinaggregate_mean_difference: 'Which sub-districts died more or less than the mean?',
  joinaggregate_mean_difference_by_year: 'Which syndromes came more or less than their facility’s mean?',
  joinaggregate_residual_graph: 'Which weeks had more or fewer visits than the mean?',
  window_top_k: 'Which five federal states had the most cases?',
  bar_argmax: 'In each setting, who infected the most others?',
  geo_choropleth: 'Where is DTP1 coverage lowest?',
  geo_circle: 'Where were the MERS cases in hospital?',
  geo_layer: 'Where was the church supper?',
  geo_rule: 'Which Kikuube landing is nearest across Lake Albert?',
  geo_repeat: 'Which streets reach Bunia’s hospital on foot, by source?',
  geo_line: 'How far is Nimule from Pakwach along the Albert Nile?',
  census_pyramids: 'How did Kenya’s and Rwanda’s populations change between a census near the height of HIV and the latest?',
  phylo_ebola_1610: 'Phylogenetic tree: How does the 1,610-genome West Africa Ebola phylogeny unfold across countries and time?',
  network_hiv_pol_clusters: 'Which South African HIV-1 pol sequences cluster at TN93 <= 0.015 after masking drug-resistance sites?',
};

// THE WORKFLOWS, one per gallery example: the example's steps, any added, and the chart named after the gallery example.
const project = 'charts-from-the-worked-examples';
const workflows = [], taken = [], dictionaries = [], seen = new Set();
for (const g of gallery) {
  if (g.own) {
    const {nodes, edges} = await g.own();
    const key = `${project}/w${workflows.length + 1}`;
    const doc = {schema: 'fieldwork/workflow/1', name: `${g.title}: ${ASK[g.key]}`, nodes, edges, projectId: project, workflowKey: key};
    workflows.push({key, document: doc, gallery: g, figure: 'chart'});
    taken.push({workflow: doc.name, vegaLite: null, from: CENSUS.repo, commit: CENSUS.commit, files: nodes.filter(n => n.type === 'table_input').map(n => n.params.remote.url),
      stepsTaken: 0, stepsAdded: nodes.map(n => n.params.label)});
    continue;
  }
  const chain = upTo(g.repo, g.workflow, g.at);
  // A TABLE FETCHED WHEN IT IS USED keeps no rows in its bundle (the sea-level example's decades): read here from the
  // example's repository at the commit its URL names, checked against the digest the step holds.
  for (const n of chain.nodes) {
    const url = n.type === 'table_input' && n.params.remote?.url;
    const at = url && /^https:\/\/raw\.githubusercontent\.com\/digital-twin-ph\/([^/]+)\/([0-9a-f]{40})\/(.+)$/.exec(url);
    if (!at) continue;
    const bytes = execFileSync('git', ['-C', join(examples, at[1]), 'show', `${at[2]}:${at[3]}`], {maxBuffer: 1 << 30});
    const sha256 = createHash('sha256').update(bytes).digest('hex');
    if (sha256 !== n.params.remote.sha256) throw new Error(`${url}: digest ${sha256}, the step holds ${n.params.remote.sha256}`);
    const read = await tableFromFetched(new File([bytes], n.params.source?.filename ?? at[3].split('/').pop()), n.params);
    const {dataRef: _ref, ...rest} = n.params;
    n.params = {...rest, data: read.data, ...(read.sourceTable ? {sourceTable: read.sourceTable} : {})};
  }
  for (const d of bundleOf(g.repo).project.dictionaries ?? []) if (!seen.has(d.sha256)) { seen.add(d.sha256); dictionaries.push(d); }
  let last = g.at;
  g.steps.forEach((s, i) => {
    const id = `${s.id}-${i + 1}`;
    chain.nodes.push({...s, id});
    chain.edges.push({id: `added-${i + 1}`, from: last, to: id, port: s.type === 'case_series' ? 'cases' : s.type === 'relate_table' ? 'records' : 'records'});
    // A RELATE BRINGS FROM THE STEP BEFORE THE ONE IT FOLLOWS: the mean is related onto the rows it was taken from.
    if (s.type === 'relate_table') {
      const before = chain.edges.find(e => e.to === last)?.from ?? g.at;
      chain.edges[chain.edges.length - 1] = {id: `added-${i + 1}`, from: before, to: id, port: 'records'};
      chain.edges.push({id: `added-${i + 1}b`, from: last, to: id, port: 'related'});
    }
    if (s.type === 'apply_ruleset') chain.edges[chain.edges.length - 1].port = 'projections';
    last = id;
  });
  if (g.network || g.treeNode) {
    // drawn by the example's own Network step or Phylogenetic tree step, unchanged
  } else if (g.map) {
    const drawn = chain.nodes.find(n => n.id === g.at);
    drawn.params = {...drawn.params, ...g.map}; // the map keeps its own name: Map names are 1–60 characters, and the workflow name carries the Vega-Lite title
  } else {
    const {copy, ...own} = g.chart;
    const params = {...(copy ? chain.chartOf(copy) : {}), ...own, label: g.title};
    chain.nodes.push(node('chart', 'chart_output', params));
    chain.edges.push({id: 'to-chart', from: last, to: 'chart', port: 'records'});
  }
  const key = `${project}/w${workflows.length + 1}`;
  const doc = {schema: 'fieldwork/workflow/1', name: g.network || g.fieldworkOnly ? ASK[g.key] : `${g.title}: ${ASK[g.key] ?? g.workflow}`, nodes: chain.nodes, edges: chain.edges, projectId: project, workflowKey: key};
  workflows.push({key, document: doc, gallery: g, figure: g.map || g.network || g.treeNode ? g.at : 'chart', ...(g.treeNode ? {treeNode: g.treeNode} : {})});
  taken.push({workflow: doc.name, vegaLite: g.network || g.fieldworkOnly ? null : {example: g.key, title: g.title, url: `https://vega.github.io/vega-lite/examples/${g.key}.html`},
    from: g.repo, commit: AT[g.repo], workflowTaken: g.workflow, stepsTaken: chain.nodes.length - g.steps.length - (g.map || g.network || g.treeNode ? 0 : 1), stepsAdded: g.steps.map(s => s.params.label)});
}

// EVERY WORKFLOW RUN before anything is written.
for (const w of workflows) {
  assignPayloadRefs(w.document); // as Fieldwork does when it saves: each held payload named by its digest
  syncProjectManifest(w.document, true);
  validateWorkflow(w.document);
  const areas = w.document.nodes.filter(n => n.type === 'study_area').map(n => n.id);
  const run = await executeWorkflow(structuredClone(w.document),
    async () => areas.map(id => ({subject: `urn:fieldwork:area:${id}`, predicate: 'urn:fieldwork:readyForSpatialAnalysis', object: 'true'})));
  const failed = run.unfinished?.length ? run.unfinished.map(u => `${u.nodeId}: ${u.message}`).join('; ') : '';
  const drawn = w.treeNode ? run.phyloSvgs?.[w.treeNode] : run.outputs.find(o => o.nodeId === w.figure);
  if (failed || !drawn) throw new Error(`${w.document.name}: ${failed || 'nothing was drawn'}`);
  console.log(`ran: ${w.document.name}`);
}

// Written by Fieldwork's own project export, so a payload two workflows share, the open-access literature search, is kept
// once by its digest rather than in each workflow.
const bundle = {...projectDocument({schema: 'fieldwork/project/2', id: project,
  name: 'Vega-Lite’s gallery, from the worked examples', subject: 'Vega-Lite’s example gallery reproduced with Fieldwork’s Chart, from the worked examples’ own data and steps',
  // WRITING TOWARDS A GALLERY (the practitioner, 2026-12-06: "It does not look like a gallery. Looks like a publication."):
  // with no target named, Draft opened as a publication.
  targets: ['gallery'],
  workflows: workflows.map(w => w.key), createdAt: '2026-12-06T00:00:00.000Z', changedAt: '2026-12-06T00:00:00.000Z',
  ...(dictionaries.length ? {dictionaries} : {})}, workflows.map(({key, document}) => ({key, document}))), exportedAt: '2026-12-06T00:00:00.000Z'};
const gz = gzipSync(JSON.stringify(bundle));
writeFileSync(join(root, 'fieldwork-project.json.gz'), gz);
writeFileSync(join(root, 'sources.json'), JSON.stringify({
  what: 'Which Vega-Lite gallery example each workflow of fieldwork-project.json.gz reproduces, and the worked example its steps were taken from, at a commit.',
  examples: [...read.entries()].map(([repo, v]) => ({repository: `https://github.com/digital-twin-ph/${repo}`, commit: AT[repo],
    file: 'fieldwork-project.json.gz', sha256: v.sha256, bytes: v.bytes})),
  workflows: taken}, null, 1) + '\n');
console.log(`wrote fieldwork-project.json.gz: ${workflows.length} gallery examples, ${(gz.length / 1e6).toFixed(1)} MB`);
