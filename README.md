# Evidence Workbench

A free, open, browser-based workbench for **teaching systematic reviews and meta-analysis**. It takes a review from the question to the statistics in one place, and shows its working at every step.

**Live tool:** https://jystatistics.github.io/evidence-workbench/ (after GitHub Pages is enabled)

## What it covers

1. **Question**: PICO or PECO, eligibility criteria, and a protocol draft built from every step (ready to edit for PROSPERO or OSF).
2. **Search**: concept blocks turned into a PubMed or Ovid search string, an optional Cochrane RCT filter, and hit counts per source.
3. **Screen**: import RIS or PubMed (.nbib) records, flag duplicates, screen titles/abstracts and full texts with keyboard shortcuts, and record exclusion reasons.
4. **Extract**: two-group binary or continuous data, estimates with 95% CIs (e.g. hazard ratios), or correlations, plus a RoB 2 traffic-light table.
5. **Analyse**: fixed effect, DerSimonian-Laird or REML random effects, optional Hartung-Knapp adjustment; tau², I², Q and a prediction interval; forest and funnel plots, Egger's test, leave-one-out and subgroup analysis; a plain-language interpretation and a table of weights.
6. **Report**: PRISMA 2020 flow diagram (copy as SVG), GRADE ratings with suggested downgrades, a summary-of-findings table, and R code that reproduces the analysis with `metafor` and `meta`.

Everything runs in the browser. Nothing is uploaded; work is saved in the browser and can be exported or imported as a JSON project file.

## Worked example

The tool opens with the BCG vaccine trials (Colditz et al., 1994), the dataset distributed with `metafor` as `dat.bcg`. Search hit counts, screening records and risk-of-bias ratings in the example are illustrative.

## Validation

The statistical code is checked against `metafor` for `dat.bcg` (log risk ratio):

| Model | Estimate | SE | tau² | I² |
|---|---|---|---|---|
| Fixed effect | -0.4303 | 0.0405 | 0 | 92.12% |
| DerSimonian-Laird | -0.7141 | 0.1787 | 0.3088 | 92.12% |
| REML | -0.7145 | 0.1798 | 0.3132 | 92.22% |

Run the check with Node.js:

```
node tests/stats-check.js index.html
```

Notes on methods: zero cells get 0.5 added to every cell of that study and double-zero studies are dropped for ratio measures; Hedges' g uses the exact small-sample correction; the prediction interval uses t with k - 2 degrees of freedom (Cochrane Handbook), whereas `predict()` in `metafor` uses a normal quantile by default.

## Run it locally

It is a single HTML file with no build step. Open `index.html` in a browser, or serve the folder with any static server.

## Contributing

Issues and pull requests are welcome, especially from people teaching evidence synthesis.

## License

MIT. See [LICENSE](LICENSE).
