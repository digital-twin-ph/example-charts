# Charts from the worked examples

Each kind of chart [Fieldwork](https://github.com/fieldwork-app/fieldwork) draws, in one project, from the worked
examples' own data and workflows. Open `fieldwork-project.json.gz` in Fieldwork, run it, and choose **Draft as →
Gallery** to see every chart on one page, each with its note as its caption and the workflow it came from named under it.

Most workflows are taken as they are from the worked examples, each at the commit named in `sources.json`. Three are
built here, for the kinds of chart no runnable example draws: a population pyramid, every value through time and the
range of each, and two numbers against each other. Each is built on a copy of an example's own table, its source kept.

| | Workflow | Kind of chart | Charts | From |
| --- | --- | --- | --- | --- |
| 1 | How many died per 1,000 people in each sub-district? | Bars | 1 | [1855-cholera-south-london](https://github.com/digital-twin-ph/example-1855-cholera-south-london/tree/37fb5715df900711da75428105ef6c0234b1a5b0) |
| 2 | How did cholera in 1854 compare with 1849? | Bars | 1 | [1855-cholera-south-london](https://github.com/digital-twin-ph/example-1855-cholera-south-london/tree/37fb5715df900711da75428105ef6c0234b1a5b0) |
| 3 | When did they fall ill? | Bars | 1 | [1940-oswego-church-supper](https://github.com/digital-twin-ph/example-1940-oswego-church-supper/tree/55d074c10d3181400b24d6db20719246d356c586) |
| 4 | Who infected whom, and where? | Transmission tree | 1 | [2015-mers-korea](https://github.com/digital-twin-ph/example-2015-mers-korea/tree/a73d2336205744c8716dc6eedb7c8988d65557a7) |
| 5 | Who were the 185 cases KDCA confirmed? | Bars | 1 | [2015-mers-korea](https://github.com/digital-twin-ph/example-2015-mers-korea/tree/a73d2336205744c8716dc6eedb7c8988d65557a7) |
| 6 | How many did each case infect? | Bars | 1 | [2015-mers-korea](https://github.com/digital-twin-ph/example-2015-mers-korea/tree/a73d2336205744c8716dc6eedb7c8988d65557a7) |
| 7 | Did it come in waves? | Stacked epidemic curve | 1 | [2015-mers-korea](https://github.com/digital-twin-ph/example-2015-mers-korea/tree/a73d2336205744c8716dc6eedb7c8988d65557a7) |
| 8 | Was there an unusual rise in any syndrome? | Series together | 3 | [2026-syndromic-surveillance](https://github.com/digital-twin-ph/example-2026-syndromic-surveillance/tree/9c09950378258992c7ee910047e6aca56b726b6b) |
| 9 | How do the methods differ? | Series together | 3 | [2026-syndromic-surveillance](https://github.com/digital-twin-ph/example-2026-syndromic-surveillance/tree/9c09950378258992c7ee910047e6aca56b726b6b) |
| 10 | Which districts had cases, and when? | Heat map | 1 | [2019-sierra-leone-measles](https://github.com/digital-twin-ph/example-2019-sierra-leone-measles/tree/00fdcc2115c13b23eb3cf0e470d092b0c68ef26b) |
| 11 | What has been published on Ebola, bats and mining, where, and when? | Bars | 1 | [2026-drc-ebola](https://github.com/digital-twin-ph/example-2026-drc-ebola/tree/753f6c14e289209cd596e4d8a0f9873498873564) |
| 12 | Who came to the emergency departments, by age and sex? | Population pyramid | 1 | Built here, on [2026-syndromic-surveillance](https://github.com/digital-twin-ph/example-2026-syndromic-surveillance/tree/9c09950378258992c7ee910047e6aca56b726b6b)’s table |
| 13 | How many visits did each facility have a day? | Every value through time, Range of each | 2 | Built here, on [2026-syndromic-surveillance](https://github.com/digital-twin-ph/example-2026-syndromic-surveillance/tree/9c09950378258992c7ee910047e6aca56b726b6b)’s table |
| 14 | Did DTP1 coverage rise from 2005 to 2024 in each LGA? | Two numbers against each other | 1 | Built here, on [2024-nigeria-immunization](https://github.com/digital-twin-ph/example-2024-nigeria-immunization/tree/e814f3dc79ae4835e7b190065ad4835d1542cf48)’s table |

**14 workflows, 19 charts, 9 kinds.** Fieldwork's Chart draws nine kinds and all
nine are here. Every workflow was run with Fieldwork's own modules before the project was written.

*Which districts had cases, and when?* reads Sierra Leone's line list by its address, as the Sierra Leone example does:
choose **Fetch the table** on its first step before running it.

## Files

| File | What it is |
| --- | --- |
| `fieldwork-project.json.gz` | The Fieldwork project: 14 workflows |
| `sources.json` | Where each workflow came from: the example, its commit and the digest of the project file it was read from |
| `scripts/build_project.mjs` | Builds the project from the examples at those commits with Fieldwork's own modules, and runs every workflow before writing |
| `provenance.json` | What was run, when, and with which versions |
| `NOTICE.txt` | The terms of each example's data, which every workflow taken from it keeps |

To build it again, with Fieldwork built and the example repositories checked out side by side:

```sh
node scripts/build_project.mjs <Fieldwork, built> <the folder holding the example repositories>
```

## Terms

The data in each workflow is its example's, under that example's terms: see `NOTICE.txt`. `LICENSE` (CC0) covers this
repository's own files, not the data.

## What this does not establish

That every chart is a good choice for its data: the charts are the examples' own, chosen for their questions, and the
three built here show what Chart can draw. Kinds of chart Fieldwork does not draw are recorded in Fieldwork's
[chart gallery inventory](https://github.com/fieldwork-app/fieldwork/blob/main/docs/audits/chart-gallery-inventory.md), not here.
