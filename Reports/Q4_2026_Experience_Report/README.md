# CodeBeyond Experience Report · Q4 2026

This folder contains the final Q4 research rendered as a website and two
survey-specific archival PDFs:

- `site/index.html` — the interactive website and research overview.
- `output/CodeBeyond_Developer_Experience_Q4_2026_Final.pdf`
- `output/CodeBeyond_PM_Experience_Q4_2026_Final.pdf`

Both use the same aggregate data generated in `site/report-data.js`.

## View the website

Open `site/index.html` directly, or run:

```bash
python3 -m http.server 4173 --directory site
```

Then visit `http://localhost:4173`.

## Update with newer survey exports

The update script reads the Qualtrics CSVs inside the supplied ZIP files, strips
identifiers, recalculates the aggregates, and rewrites the site data:

```bash
python3 scripts/build_report_data.py \
  --developer "/path/to/new-developer-export.zip" \
  --pm "/path/to/new-pm-export.zip" \
  --snapshot-label "December 2, 2026"
```

After updating the data, regenerate the PDF from the same website:

```bash
bash scripts/render_pdf.sh
```

## Privacy

The Qualtrics exports contain names, email addresses, IP addresses, coordinates,
and response IDs. They are read only to calculate aggregate results and are
never copied into the report assets. Do not place raw exports in this report
folder or distribute them with the website/PDF.

## Reporting limitations

- Optional open text is shown as manually coded, non-exclusive themes and
  should not be generalized to all respondents.
- Several Qualtrics dashboard widgets were misconfigured. Multi-select results
  without a verified answer-label map are withheld rather than inferred.
- Multi-select caps and exclusive-answer logic were not consistently enforced;
  shown results are raw selection rates and should not be combined into scores.
- Q3–Q4 developer comparisons are repeated cross-sectional comparisons, not a
  longitudinal panel of the same respondents.
