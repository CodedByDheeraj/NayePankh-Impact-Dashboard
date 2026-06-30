<<<<<<< HEAD
# NayePankh-Impact-Dashboard
Interactive NGO Impact Dashboard built using HTML, CSS and JavaScript.
=======
# NayePankh Foundation — Impact Analytics Dashboard
**Data Analytics Internship — Practical Project Submission**

## What this is
An interactive dashboard analyzing 12 months of NayePankh Foundation's programme activity
(food distribution, sanitary kit distribution, clothes distribution, education/tutoring),
fundraising, volunteer strength, and social media growth across the cities they operate in.

Open **`dashboard.html`** in any browser — it's interactive, responsive, and pulls in
`styles.css` and `script.js` from the same folder, so keep all three files together.

## Files
| File | Purpose |
|---|---|
| `dashboard.html` | Page markup — structure, sections, chart containers |
| `styles.css` | All styling — design tokens, layout, responsive rules |
| `script.js` | Renders the KPI cards, all 5 charts, and the auto-generated insights from the embedded dataset |
| `generate_data.py` | Builds the underlying dataset |
| `nayepankh_monthly_activity.csv` | The dataset itself (12 months × 5 cities × 8 metrics) |
| `analyze.py` | Computes growth rates, correlations, and city rankings used in the dashboard |
| `insights.json` | The computed analysis output (also embedded directly inside `script.js`) |

## How to view it
No build step, no install — just open `dashboard.html` in a browser. To deploy it
publicly (e.g. for sharing a link with the internship reviewer), any static host works
since there's no backend:
- **Netlify Drop** (app.netlify.com/drop) — drag the three files in, get a live link instantly.
- **GitHub Pages** — push the files to a repo (rename `dashboard.html` to `index.html`,
  or keep both), enable Pages in repo settings. This also shows your code, which is a
  plus for an internship submission.
- **Vercel** — connect the repo, no configuration needed for static HTML/CSS/JS.

## A note on the data
NayePankh Foundation doesn't publish granular internal data (donation logs, monthly
beneficiary counts, city-wise breakdowns), so I couldn't pull a real dataset. Instead of
making up numbers arbitrarily, I:

1. Researched the organisation's public profile (website, LinkedIn, Facebook, Instagram,
   Internshala) to confirm what they actually do — UP Govt-registered, 80G/12A NGO,
   student-led, based in Kanpur, running food relief, menstrual hygiene, clothing, and
   education programmes for over 2 lakh people to date.
2. Built a **synthetic but realistic** dataset around those real facts: 12 months across
   5 plausible operating cities, with organic month-on-month growth and seasonal dips
   modelled around college exam season (Mar–Apr, since volunteers are mostly students)
   and monsoon season (Aug, logistics slowdown).
3. Ran the same analysis (`analyze.py`) a real analyst would run on this kind of NGO data —
   trend lines, growth-rate comparisons, correlation between volunteers and output,
   cost-efficiency (meals per ₹1,000 donated), and city ranking.

This means the **pipeline is real and reusable** — if NayePankh shares an actual CSV/Excel
export from their donation tracker, Google Forms, or volunteer sign-up sheets, the same
`analyze.py` script and dashboard can be pointed at it. Just regenerate `insights.json`
and paste the new `DATA` object into `script.js` — no rebuild of the design needed.

## Key insights the dashboard surfaces
- Active volunteer count and meals served are almost perfectly correlated (~0.98) —
  volunteer recruitment is the strongest lever on programme delivery.
- Donations grew ~39% quarter-over-quarter while Instagram followers grew ~51% —
  social reach is outpacing donation conversion, a clear opportunity.
- March–April shows a dip across nearly every metric, lining up with college exams.
- Kanpur drives roughly a third of total output; Delhi NCR and Lucknow are the next
  strongest cities, suggesting a tiered city strategy for fundraising/volunteer drives.
- At current rates, every ₹1,000 donated funds roughly 40 meals — a number worth
  publishing on the donation page for transparency and persuasion.

## Design notes
Built as a working dashboard rather than a marketing page: a fixed sidebar with section
navigation, a restrained 3-color palette (deep blue / terracotta / teal), Manrope for
text and JetBrains Mono for the KPI figures to give the numbers a "data tool" feel.
Accessible by default — skip-to-content link, visible focus states, `aria-label`s on
every chart, semantic HTML throughout, and respects `prefers-reduced-motion`.

## What I'd suggest as next steps for NayePankh
- Start logging the 8 metrics in this dashboard monthly (even in a shared Google Sheet) —
  most NGOs already collect this informally; the gap is usually in tracking it consistently.
- Re-run this dashboard quarterly once real data exists, and use it in donor reports and
  social media to show transparent, numbers-backed impact.
>>>>>>> d4a1064 (Launch)
