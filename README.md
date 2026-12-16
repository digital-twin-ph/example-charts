# Vega-Lite’s gallery, from the worked examples

The [Vega-Lite example gallery](https://vega.github.io/vega-lite/examples/), drawn by
[Fieldwork](https://github.com/fieldwork-app/fieldwork)'s Chart from the worked examples' own data. Each workflow is one
gallery example, named after it and the question it answers. Open `fieldwork-project.json.gz` in Fieldwork and run it: the project writes towards a
gallery, so its **Notes** tab shows every chart, map and network on one page, each numbered, captioned and naming the workflow it
came from.

Fieldwork's [chart gallery inventory](https://github.com/fieldwork-app/fieldwork/blob/main/docs/audits/chart-gallery-inventory.md)
marks 39 gallery examples that Chart draws, or draws after a step. **38 are here.** The other is listed below. Six of the
gallery's maps are here too, drawn by Map, and two maps of Fieldwork's own: see [Maps](#maps).

Numbers 26 to 30 need Chart 0.29.0 (Fieldwork 0.219) or later: 26 and 27 draw a line across the chart, 28 shades the
outbreak and the measles cluster the example seeded, and 29 and 30 draw a line through the values. An earlier Chart
draws them without those lines and periods.

Numbers 34 to 38 need Fieldwork 0.222 or later: Total within groups puts each group's value beside every row (34 to 36),
and Select rows keeps the first rows by a value (37 and 38). Number 33 needs Chart 0.34.0 (Fieldwork 0.232) or later,
which draws a middle line and its range. Before it, these were gaps in the inventory.

Each workflow is a worked example's own steps, copied from that example at the commit named in `sources.json`, up to
the table the chart needs. Where the example's table is not yet the gallery example's shape, a step is added after them,
named in the last column.

| | Gallery example | Taken from | Steps added |
| --- | --- | --- | --- |
| 1 | [Simple Bar Chart](https://vega.github.io/vega-lite/examples/bar.html) | [MERS in South Korea, 2015](https://github.com/digital-twin-ph/example-2015-mers-korea/tree/a73d2336205744c8716dc6eedb7c8988d65557a7): Who were the 185 cases KDCA confirmed? | — |
| 2 | [Aggregate Bar Chart](https://vega.github.io/vega-lite/examples/bar_aggregate.html) | [Salmonella in Germany, 2021](https://github.com/digital-twin-ph/example-2021-salmonella-germany/tree/10e03829a6b9a7efdb1dea3274f2e12a422a671a): Where did the cases live? | — |
| 3 | [Aggregate Bar Chart (Sorted)](https://vega.github.io/vega-lite/examples/bar_aggregate_sort_by_encoding.html) | [South London, 1854](https://github.com/digital-twin-ph/example-1855-cholera-south-london/tree/37fb5715df900711da75428105ef6c0234b1a5b0): How many died per 1,000 people in each sub-district? | — |
| 4 | [Stacked Bar Chart](https://vega.github.io/vega-lite/examples/stacked_bar_weather.html) | [MERS in South Korea, 2015](https://github.com/digital-twin-ph/example-2015-mers-korea/tree/a73d2336205744c8716dc6eedb7c8988d65557a7): Did it come in waves? | — |
| 5 | [Bar Chart with bars centered on time ticks](https://vega.github.io/vega-lite/examples/bar_month_temporal_band_center.html) | [Oswego, 1940](https://github.com/digital-twin-ph/example-1940-oswego-church-supper/tree/55d074c10d3181400b24d6db20719246d356c586): When did they fall ill? | — |
| 6 | [Bar Chart with Negative Values](https://vega.github.io/vega-lite/examples/bar_negative.html) | [South London, 1854](https://github.com/digital-twin-ph/example-1855-cholera-south-london/tree/37fb5715df900711da75428105ef6c0234b1a5b0): How did cholera in 1854 compare with 1849? | 1854 less 1849, The change alone |
| 7 | [Bar Chart from binned data](https://vega.github.io/vega-lite/examples/bar_binned_data.html) | [MERS in South Korea, 2015](https://github.com/digital-twin-ph/example-2015-mers-korea/tree/a73d2336205744c8716dc6eedb7c8988d65557a7): How deadly was it, and for whom? | Cases by age class |
| 8 | [Percentage of Total](https://vega.github.io/vega-lite/examples/bar_percent_of_total.html) | [MERS in South Korea, 2015](https://github.com/digital-twin-ph/example-2015-mers-korea/tree/a73d2336205744c8716dc6eedb7c8988d65557a7): Who infected whom, and where? | Links by setting, % of all, The shares |
| 9 | [Population Pyramid (diverging stack)](https://vega.github.io/vega-lite/examples/bar_diverging_stack_population_pyramid.html) | [Syndromic surveillance, 2026](https://github.com/digital-twin-ph/example-2026-syndromic-surveillance/tree/9c09950378258992c7ee910047e6aca56b726b6b): How do the methods differ? | Visits by age group and sex |
| 10 | [Population Pyramid (concatenated)](https://vega.github.io/vega-lite/examples/concat_population_pyramid.html) | [Salmonella in Germany, 2021](https://github.com/digital-twin-ph/example-2021-salmonella-germany/tree/10e03829a6b9a7efdb1dea3274f2e12a422a671a): Who were the cases? | The cases, Sex recorded, Cases by age group and sex |
| 11 | [Trellis Bar Chart](https://vega.github.io/vega-lite/examples/trellis_bar.html) | [Salmonella in Germany, 2021](https://github.com/digital-twin-ph/example-2021-salmonella-germany/tree/10e03829a6b9a7efdb1dea3274f2e12a422a671a): Who were the cases? | The shares |
| 12 | [Scatterplot](https://vega.github.io/vega-lite/examples/point_2d.html) | [Nigeria’s immunization coverage](https://github.com/digital-twin-ph/example-2024-nigeria-immunization/tree/e814f3dc79ae4835e7b190065ad4835d1542cf48): What changed from 2005 to 2024? | — |
| 13 | [Filled Circles](https://vega.github.io/vega-lite/examples/circle.html) | [Nigeria’s immunization coverage](https://github.com/digital-twin-ph/example-2024-nigeria-immunization/tree/e814f3dc79ae4835e7b190065ad4835d1542cf48): What changed from 2005 to 2024? | — |
| 14 | [Strip Plot](https://vega.github.io/vega-lite/examples/tick_strip.html) | [Syndromic surveillance, 2026](https://github.com/digital-twin-ph/example-2026-syndromic-surveillance/tree/9c09950378258992c7ee910047e6aca56b726b6b): How do the methods differ? | Visits by day and facility |
| 15 | [Line Chart](https://vega.github.io/vega-lite/examples/line.html) | [Ebola, bats and mining](https://github.com/digital-twin-ph/example-2026-drc-ebola/tree/753f6c14e289209cd596e4d8a0f9873498873564): What has been published on Ebola, bats and mining, where, and when? | — |
| 16 | [Line Chart with Point Markers](https://vega.github.io/vega-lite/examples/line_overlay.html) | [MERS in South Korea, 2015](https://github.com/digital-twin-ph/example-2015-mers-korea/tree/a73d2336205744c8716dc6eedb7c8988d65557a7): Did it come in waves? | Cases by day of onset |
| 17 | [Line Chart with Stroked Point Markers](https://vega.github.io/vega-lite/examples/line_overlay_stroked.html) | [Syndromic surveillance, 2026](https://github.com/digital-twin-ph/example-2026-syndromic-surveillance/tree/9c09950378258992c7ee910047e6aca56b726b6b): How do the methods differ? | Visits by week |
| 18 | [Multi Series Line Chart](https://vega.github.io/vega-lite/examples/line_color.html) | [Syndromic surveillance, 2026](https://github.com/digital-twin-ph/example-2026-syndromic-surveillance/tree/9c09950378258992c7ee910047e6aca56b726b6b): Was there an unusual rise in any syndrome? | — |
| 19 | [Multi Series Line Chart with Repeat Operator](https://vega.github.io/vega-lite/examples/repeat_layer.html) | [Syndromic surveillance, 2026](https://github.com/digital-twin-ph/example-2026-syndromic-surveillance/tree/9c09950378258992c7ee910047e6aca56b726b6b): How do the methods differ? | Visits by week and syndrome |
| 20 | [Multi Series Line Chart with Halo Stroke](https://vega.github.io/vega-lite/examples/line_color_halo.html) | [MERS in South Korea, 2015](https://github.com/digital-twin-ph/example-2015-mers-korea/tree/a73d2336205744c8716dc6eedb7c8988d65557a7): Did it come in waves? | — |
| 21 | [Line Chart with Markers and Invalid Values](https://vega.github.io/vega-lite/examples/line_skip_invalid_mid_overlay.html) | [Syndromic surveillance, 2026](https://github.com/digital-twin-ph/example-2026-syndromic-surveillance/tree/9c09950378258992c7ee910047e6aca56b726b6b): How do the methods differ? | — |
| 22 | [Line Chart with Varying Stroke Dash](https://vega.github.io/vega-lite/examples/line_strokedash.html) | [Syndromic surveillance, 2026](https://github.com/digital-twin-ph/example-2026-syndromic-surveillance/tree/9c09950378258992c7ee910047e6aca56b726b6b): How do the methods differ? | — |
| 23 | [Table Heatmap](https://vega.github.io/vega-lite/examples/rect_heatmap.html) | [Syndromic surveillance, 2026](https://github.com/digital-twin-ph/example-2026-syndromic-surveillance/tree/9c09950378258992c7ee910047e6aca56b726b6b): How do the methods differ? | Visits by syndrome and facility |
| 24 | [Annual Weather Heatmap](https://vega.github.io/vega-lite/examples/rect_heatmap_weather.html) | [Syndromic surveillance, 2026](https://github.com/digital-twin-ph/example-2026-syndromic-surveillance/tree/9c09950378258992c7ee910047e6aca56b726b6b): How do the methods differ? | Visits by day and facility |
| 25 | [Lasagna Plot](https://vega.github.io/vega-lite/examples/rect_lasagna.html) | [Syndromic surveillance, 2026](https://github.com/digital-twin-ph/example-2026-syndromic-surveillance/tree/9c09950378258992c7ee910047e6aca56b726b6b): How do the methods differ? | — |
| 26 | [Bar Chart Highlighting Values beyond a Threshold](https://vega.github.io/vega-lite/examples/layer_bar_annotations.html) | [MERS in South Korea, 2015](https://github.com/digital-twin-ph/example-2015-mers-korea/tree/a73d2336205744c8716dc6eedb7c8988d65557a7): Who were the 185 cases KDCA confirmed? | — |
| 27 | [Mean overlay over precipitation chart](https://vega.github.io/vega-lite/examples/layer_precipitation_mean.html) | [Syndromic surveillance, 2026](https://github.com/digital-twin-ph/example-2026-syndromic-surveillance/tree/9c09950378258992c7ee910047e6aca56b726b6b): How do the methods differ? | Visits by week |
| 28 | [Line Chart with Highlighted Rectangles](https://vega.github.io/vega-lite/examples/layer_falkensee.html) | [Syndromic surveillance, 2026](https://github.com/digital-twin-ph/example-2026-syndromic-surveillance/tree/9c09950378258992c7ee910047e6aca56b726b6b): How do the methods differ? | — |
| 29 | [Layering Rolling Averages over Raw Values](https://vega.github.io/vega-lite/examples/layer_line_rolling_mean_point_raw.html) | [MERS in South Korea, 2015](https://github.com/digital-twin-ph/example-2015-mers-korea/tree/a73d2336205744c8716dc6eedb7c8988d65557a7): Did it come in waves? | Cases by day of onset |
| 30 | [Layering Averages over Raw Values](https://vega.github.io/vega-lite/examples/layer_line_mean_point_raw.html) | [MERS in South Korea, 2015](https://github.com/digital-twin-ph/example-2015-mers-korea/tree/a73d2336205744c8716dc6eedb7c8988d65557a7): Did it come in waves? | Cases by day of onset |
| 31 | [Lookup](https://vega.github.io/vega-lite/examples/lookup.html) | [South London, 1854](https://github.com/digital-twin-ph/example-1855-cholera-south-london/tree/37fb5715df900711da75428105ef6c0234b1a5b0): How did cholera in 1854 compare with 1849? | — |
| 32 | [Error Bars Showing Confidence Interval](https://vega.github.io/vega-lite/examples/layer_point_errorbar_ci.html) | [Salmonella in Germany, 2021](https://github.com/digital-twin-ph/example-2021-salmonella-germany/tree/10e03829a6b9a7efdb1dea3274f2e12a422a671a): Adjusted for age and sex, is Galia melon still the answer? | — |
| 33 | [Line Chart with Confidence Interval Band](https://vega.github.io/vega-lite/examples/layer_line_errorband_ci.html) | [Sea-level rise at Manila’s health facilities](https://github.com/digital-twin-ph/example-2026-sea-level-rise-philippines/tree/a84f43fd1928e6ac5059666fb267c71fa0c422ba) | none: the example’s own chart, each scenario’s median and likely range every decade to 2150 |
| 34 | [Calculate Difference from Average](https://vega.github.io/vega-lite/examples/joinaggregate_mean_difference.html) | [South London, 1854](https://github.com/digital-twin-ph/example-1855-cholera-south-london/tree/37fb5715df900711da75428105ef6c0234b1a5b0): How many died per 1,000 people in each sub-district? | The mean beside each sub-district, The rate less the mean, The difference, one per sub-district |
| 35 | [Calculate Difference from Annual Average](https://vega.github.io/vega-lite/examples/joinaggregate_mean_difference_by_year.html) | [Syndromic surveillance, 2026](https://github.com/digital-twin-ph/example-2026-syndromic-surveillance/tree/9c09950378258992c7ee910047e6aca56b726b6b): How do the methods differ? | Visits by syndrome and facility, Each facility’s mean beside its syndromes, Visits less the facility’s mean, The difference, one per syndrome and facility |
| 36 | [Calculate Residuals](https://vega.github.io/vega-lite/examples/joinaggregate_residual_graph.html) | [Syndromic surveillance, 2026](https://github.com/digital-twin-ph/example-2026-syndromic-surveillance/tree/9c09950378258992c7ee910047e6aca56b726b6b): How do the methods differ? | Visits by week, The weekly mean beside each week, Visits less the mean, The difference, one per week |
| 37 | [Top-K Items](https://vega.github.io/vega-lite/examples/window_top_k.html) | [Salmonella in Germany, 2021](https://github.com/digital-twin-ph/example-2021-salmonella-germany/tree/10e03829a6b9a7efdb1dea3274f2e12a422a671a): Where did the cases live? | The five with the most cases |
| 38 | [Bar Chart Showing Argmax Value](https://vega.github.io/vega-lite/examples/bar_argmax.html) | [MERS in South Korea, 2015](https://github.com/digital-twin-ph/example-2015-mers-korea/tree/a73d2336205744c8716dc6eedb7c8988d65557a7): Who spread it, and how fast? | Cases each case infected, in each setting, The most in each setting |

## Maps

Vega-Lite's gallery draws maps too. Fieldwork draws them with Map, not Chart, so the inventory marks them Elsewhere.
Each workflow here is a worked example's own map, copied with every step before it and not changed; the gallery
example it stands for is the one whose form it shares. Number 44 needs Fieldwork 0.219 or later to run from
the Notes tab's **Run workflows**: before it, a network built from a line layer was taken to be waiting for a
download, and was skipped.

| | Gallery example | Taken from |
| --- | --- | --- |
| 39 | [Choropleth of Unemployment Rate per County](https://vega.github.io/vega-lite/examples/geo_choropleth.html) | [Nigeria’s immunization coverage](https://github.com/digital-twin-ph/example-2024-nigeria-immunization/tree/e814f3dc79ae4835e7b190065ad4835d1542cf48): Where is DTP1 coverage lowest? |
| 40 | [One Dot per Zipcode in the U.S.](https://vega.github.io/vega-lite/examples/geo_circle.html) | [MERS in South Korea, 2015](https://github.com/digital-twin-ph/example-2015-mers-korea/tree/a73d2336205744c8716dc6eedb7c8988d65557a7): Where were the cases in hospital? |
| 41 | [One Dot per Airport in the U.S. Overlayed on Geoshape](https://vega.github.io/vega-lite/examples/geo_layer.html) | [Oswego, 1940](https://github.com/digital-twin-ph/example-1940-oswego-church-supper/tree/55d074c10d3181400b24d6db20719246d356c586): Where was the church supper? |
| 42 | [Rules (line segments) Connecting SEA to every Airport Reachable via Direct Flights](https://vega.github.io/vega-lite/examples/geo_rule.html) | [Street networks](https://github.com/digital-twin-ph/example-2026-drc-street-networks/tree/d56025bae15a8c66ee50d5ec069d1aed6ae34b58): From Tchomia, Kasenyi and Mahagi Port, which Kikuube landing is nearest across the lake, and how far? |
| 43 | [Three Choropleths Representing Disjoint Data from the Same Table](https://vega.github.io/vega-lite/examples/geo_repeat.html) | [Street networks](https://github.com/digital-twin-ph/example-2026-drc-street-networks/tree/d56025bae15a8c66ee50d5ec069d1aed6ae34b58): Which streets reach Bunia’s hospital on foot, by source? |
| 44 | [Line between Airports in the U.S.](https://vega.github.io/vega-lite/examples/geo_line.html) | [Street networks](https://github.com/digital-twin-ph/example-2026-drc-street-networks/tree/d56025bae15a8c66ee50d5ec069d1aed6ae34b58): How far is Nimule from Pakwach along the Albert Nile? |

Number 43 was to be the census example's Rwanda map, four sources side by side. Its steps read raster windows that
the browser keeps, which the build here, run outside a browser, cannot, so Bunia's streets by source stand in.

Two maps of Fieldwork's own follow, as Vega-Lite's gallery has none like them: Nigeria's coverage map in ColorBrewer's
colours at seven classes, at values given, and its change map diverging at 0, blue for a fall and red for a rise. Each is
the example's own map with only its classes changed. They need Map 0.65.0 (Fieldwork 0.232) or later. The sea level's
contours with the ground below them in Blues is not here yet: its rasters are kept in the browser, as Rwanda's were.

| | Map | Taken from | Changed |
| --- | --- | --- | --- |
| 45 | Where is DTP1 coverage lowest, in seven classes? | [Nigeria’s immunization coverage](https://github.com/digital-twin-ph/example-2024-nigeria-immunization/tree/e814f3dc79ae4835e7b190065ad4835d1542cf48) | classes at 0.4, 0.5, 0.6, 0.7, 0.8 and 0.9: 109, 61, 92, 90, 108, 173 and 141 of the 774 LGAs |
| 46 | Where did DTP1 coverage rise or fall from 2005 to 2024? | [Nigeria’s immunization coverage](https://github.com/digital-twin-ph/example-2024-nigeria-immunization/tree/e814f3dc79ae4835e7b190065ad4835d1542cf48) | diverging at 0: 172 of the 774 LGAs fell |

## Networks

Vega-Lite's gallery has no network, so these two are Fieldwork's only: the open-access example's own Network steps,
copied with every step before them and not changed. They need Fieldwork 0.219 or later, where a network is drawn in the
Notes and a gallery; before it, a network wrote no note and could not be printed.

| | Network | Taken from |
| --- | --- | --- |
| 47 | Countries whose authors publish together | [Open-access field epidemiology](https://github.com/digital-twin-ph/example-2026-open-access-epi-journals/tree/2a3240db6e3f5d68b298395e8acdb079f00bb832): Which countries' authors publish open-access field epidemiology together? |
| 48 | Who writes together in Eurosurveillance | [Open-access field epidemiology](https://github.com/digital-twin-ph/example-2026-open-access-epi-journals/tree/2a3240db6e3f5d68b298395e8acdb079f00bb832): Who writes together in Eurosurveillance? |

## Population pyramids from the census tables

Fieldwork's own, from [census-tables](https://github.com/digital-twin-ph/census-tables/tree/9bff4698893bf3351943675cac5a6a23c3685100)
rather than a worked example: Kenya and Rwanda by age and sex, each at a census near the height of the HIV epidemic and at
its latest census, one pyramid per census, each bar a percent of its own census's people. It needs Chart 0.31.0
(Fieldwork 0.223) or later; before it, a pyramid could not be drawn once per census or on a percent scale.

| | Workflow | Read from |
| --- | --- | --- |
| 49 | Population pyramids, side by side | `KEN/age-sex-75plus.csv` (Kenya 1999 and 2019) and `RWA/age-sex-75plus.csv` (Rwanda 1991 and 2022), every age from 75 summed into 75+; Unknown ages left out by Select rows |

## Genomic epidemiology

Fieldwork's own genomic epidemiology visualizations (Experiment 259, Phase B): a scale-barred vector SVG phylogram drawn
directly by **Phylogenetic tree** (`tree_input`) and harvested into the gallery alongside charts, maps, and networks, plus
an HIV-1 molecular cluster network computed end-to-end from raw GenBank FASTA sequences through **Sequence data**,
**Call mutations**, **Genetic distance** (WHO 2009 SDRM-masked TN93), **Shape as a network**, and **Network**.

| | Figure | Taken from |
| --- | --- | --- |
| 50 | Phylogenetic tree (1,610 Ebola genomes, colored by country) | [West Africa Ebola genomic epidemiology](https://github.com/digital-twin-ph/example-2014-west-africa-ebola-genomics): How does the 1,610-genome Ebola phylogeny unfold across countries and time? |
| 51 | HIV-1 pol molecular cluster network (TN93 ≤ 0.015, WHO SDRM-masked) | [Africa HIV drug resistance genomic epidemiology](https://github.com/digital-twin-ph/example-2025-africa-hiv-drug-resistance): Can we call WHO 2009 SDRMs and HIV-1 molecular clusters directly from 277 raw GenBank pol sequences? |

## Not here yet

Chart draws these; no worked example has the data for them yet:

| Gallery example | What stands in the way |
| --- | --- |
| [Scatterplot with Null Values in Grey](https://vega.github.io/vega-lite/examples/point_invalid_color.html) | Chart draws it; no worked example's table has two columns of numbers and a third with empty cells to shade by |

Each one Chart or a step closes later is added here.

## Files

| File | What it is |
| --- | --- |
| `fieldwork-project.json.gz` | The Fieldwork project: 46 workflows: 37 charts and 6 maps, one for each gallery example, 2 networks, and the census pyramids |
| `sources.json` | Which gallery example each workflow reproduces, the worked example and commit its steps were taken from, and the steps added; for the pyramids, the census-tables files and commit |
| `scripts/build_project.mjs` | Builds the project from the examples at those commits with Fieldwork's own modules, and runs every workflow before writing |
| `provenance.json` | What was run, when, and with which versions |
| `NOTICE.txt` | The terms of each example's data, which every workflow taken from it keeps |

To build it again, with Fieldwork built and the example repositories and census-tables checked out side by side:

```sh
node scripts/build_project.mjs <Fieldwork, built> <the folder holding the example repositories>
```

## Terms

The data in each workflow is its example's, under that example's terms: see `NOTICE.txt`. The maps carry databases under the
Open Database License, so `fieldwork-project.json.gz` is distributed under ODbL 1.0. `LICENSE` (CC0) covers this
repository's own files, not the data. Vega-Lite's gallery is named and linked, not copied: none of its data or
specifications are here.

## What this does not establish

That each chart is a good choice for its data: each reproduces a gallery example's form, and the data was chosen because
a worked example had it in that shape. Nor that a chart matches its gallery example in every detail: the form is the
same, the styling is Fieldwork's.
