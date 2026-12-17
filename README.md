# VPP deferral incentive project: handoff kit

SUMA 5715 Intelligent Energy Systems, final project, **Track 3 (Option 3, "It's All About the Long Game"): a 7–10 page white paper on Virtual Power Plants**.
Team: Khalid Alharthi, Maxx Goldstein, Mridu Jhangiani, Jacob Marre, Ashish Sharma.

This folder holds everything needed to continue without Maxx's Claude project. Every file is plain text (Markdown, CSV, HTML, JS, Python), so you can open it yourself or give it to your own Claude.

---

## 1. Where we are (as of Dec 17, 2026)

**The pivot.** We dropped the CAISO-wide "VPP integration explorer" and the nine-lens framing. The new question:

> *How would changing utility incentive structures change how much VPP capacity gets integrated, node by node?*

Today Con Ed earns a regulated return (9.4% ROE) on substations it builds, but nothing on VPP capacity it buys, so poles and wires win by default. We test one fix: **a shared-savings deferral incentive.** The regulator lets Con Ed keep a share of the customer savings from deferring an upgrade. Con Ed keeps part of that as profit and spends the rest paying customers for VPP capacity. The model checks whether that money buys enough *firm* capacity to cover the network's shortfall, and who comes out ahead: ratepayers, Con Ed shareholders and VPP providers.

**Two real Con Ed nodes:**

| | Parkview (South Bronx) | Bensonhurst No. 2 (Southern Brooklyn) |
|---|---|---|
| Planned upgrade | $202M new area station | $36M fifth transformer |
| Shortfall | 6 MW in 2029 (+2.7 MW/yr) | 8 MW in 2026 (+4.83 MW/yr) |
| Cost per kW of first-year gap | ~$34,000 | ~$4,500 |
| Result at defaults* | **Defer 3 years; all 3 stakeholders better off** (savings $34.8M, ratepayers +$7.0M, Con Ed +$1.1M, VPP providers paid $13.9M for 16.5 MW at ~$166/kW-yr) | **Build on schedule** at every realistic setting. This matches reality: Con Ed dropped its non-wires alternative here in 2023 as not cost-effective. |

*Defaults: 3-year target deferral, 80% incentive, Con Ed keeps 50%, medium reliability (75%), half the 4-year need already installed, 30% device subsidy.

**Headline findings so far (Parkview):**
- NY's current 30% shared-savings level buys only 1 year and leaves Con Ed $2.7M worse off. Con Ed needs roughly **75–80% of customer savings** before it breaks even on a 3-year deferral.
- Already-installed batteries and devices are decisive. With none, nothing is funded; with enough for 4 years, the same deal stretches to 5 years.
- Reliability matters more than price. At 45% reliability, only 1 year is funded; at 90%, 5 years are.
- Deferrals of 8–10 years are out of reach at any price, because the shortfall outgrows the most VPP capacity one network can enroll.
- Deferral never saves the upgrade's cost, only the cost of paying later: about 17% of the cost for 3 years.

**Deliverables status:**
- Interactive explorer: done (v5), shared as a Claude artifact. Source is in `artifact/`.
- Paper: outline done (`PAPER_OUTLINE.md`). The Technology Assessment section is drafted in the team Google Doc; everything else needs writing.
- Deadline: the guidelines say Dec 15. **Confirm the actual deadline with Maxx or the professor.**

## 2. What's in this folder

| Path | What it is | Use it for |
|---|---|---|
| `README.md` | This file | Start here |
| `PAPER_DRAFT.md` | Full first draft of the paper (~4,600 words), with open gaps marked ⟦GAP · Owner⟧ | Writing the paper: start here |
| `PAPER_OUTLINE.md` | 7–10 page outline mapped to the Track 3 guidelines, with the numbers to cite | Writing the paper |
| `MODEL_SPEC.md` | Every equation, parameter and default, plus a worked example | Methodology section and appendix; checking the math |
| `DECISIONS.md` | Choices the team made in reviews, and why | Avoid re-arguing settled points |
| `START_HERE_FOR_CLAUDE.md` | A prompt to paste into your own Claude with this folder | Getting your Claude up to speed |
| `data/sources_assumptions.csv` | All 28 inputs: value, status (Public / Derived / Proxy / Assumption / Data need), source and URLs | Sources table and references; the 3 "Data need" rows are open work |
| `data/node_inputs.csv` | The two nodes' inputs with exact filing citations | Case-study sections |
| `data/scenario_results.csv` | 810 model runs: 2 nodes × 5 deferral targets × 3 incentive levels × 3 keep shares × 3 reliability tiers × 3 installed levels | Sensitivity tables and figures in the paper |
| `model/vpp_model.py` | Python port of the model. Matches the explorer exactly. No dependencies. | `python vpp_model.py` prints both cases; `python vpp_model.py --grid` regenerates `scenario_results.csv` |
| `artifact/index.html` | The explorer as one self-contained file | Double-click to open it in any browser |
| `artifact/src/` | The explorer's source in 5 pieces (`page.html`, `methodology.html`, `model.js`, `sources.js`, `ui.js`) | Editing the explorer |
| `artifact/build.sh` | Puts the pieces back together into `index.html` | Run after editing anything in `src/` |
| `screenshots/` | Full-page captures of the explorer in 7 states (see section 3a) | Figures for the paper or slides, or a quick look without opening the file |
| `notes/` | Earlier working files: the first indifference calculation, the question lists, the Bensonhurst round-2 notes, the node comparison | Background only. **Some numbers in these files are superseded** (for example ROE 9.7% → 9.4%, and the old enrollment curve). If they disagree with the CSVs or `MODEL_SPEC.md`, the CSVs and spec win. |

## 3. How to rebuild or change the explorer

**You don't need to rebuild it to use it.** Two options:
1. **Keep using Maxx's artifact.** Maxx shares the link with you. You can view and use it, but only Maxx's account can update that link.
2. **Make your own copy.** Open `artifact/index.html` in a browser to check it works. To change it, edit the files in `artifact/src/` (or ask your Claude to), run `bash artifact/build.sh`, and open `index.html` again. To get a shareable link, ask your own Claude to publish `artifact/index.html` as a new artifact. That gives you your own copy, which you can edit.

Notes:
- The page loads one web font from Google Fonts. Everything else is inline, with no other dependencies.
- If you change the model math, change it in **both** `artifact/src/model.js` and `model/vpp_model.py`. Then run `python model/vpp_model.py` and check that the Parkview default still gives savings $34.77M and price $166.49 (or explain why it changed).
- If you add a source, add it to **both** `artifact/src/sources.js` (the `SRC` array) and `data/sources_assumptions.csv`.

## 3a. Screenshots of the explorer

Full-page captures (1280 px wide) taken Dec 17, 2026 from `artifact/index.html`. Use them as paper figures or appendix images.

| File | What it shows |
|---|---|
| `screenshots/01_parkview_default_defer_3yrs_all_win.png` | Parkview with default settings: defer 3 years, all 3 stakeholders better off |
| `screenshots/02_parkview_ny_30pct_incentive.png` | Parkview at a 30% incentive (closer to NY's current shared-savings levels): defer 1 year only if the incentive improves, Con Ed loses $2.7M |
| `screenshots/03_parkview_no_installed_capacity_build.png` | Parkview with no installed home batteries: VPPs can't cover the shortfall, build on schedule |
| `screenshots/04_parkview_5yr_high_reliability.png` | Parkview with a 5-year target and high reliability |
| `screenshots/05_bensonhurst_build_on_schedule.png` | Bensonhurst: the pool is too small, build on schedule |
| `screenshots/06_sources_and_methodology.png` | Sources, assumptions and the full methodology math |
| `screenshots/07_sources_filtered_data_needs.png` | Sources table filtered to the open data needs (red) |

## 4. Next steps (suggested split, adjust as needed)

1. **Confirm the deadline and the role/scope table.** The guidelines require a table of each member's role and scope.
2. **Write the Integration & Impact section** (the core, about 3 pages) from `PAPER_OUTLINE.md` §3, using `scenario_results.csv` for a sensitivity table.
3. **Tighten Technology Assessment** (already drafted) to about 1.5 pages, and end it with the utility-incentive barrier as the bridge into §3.
4. **Market & Ecosystem Outlook:** policy precedents (NY 30%, BQDM 50%, SDG&E, Louisiana denial, UK counterpoint) plus the screening rule for which nodes this works on.
5. **Close the 3 data needs** in `sources_assumptions.csv` (network boundaries, overload hours, installed devices per network), or state them as limitations.
6. **Figures:** screenshots from the explorer (Parkview chart and recommendation; Bensonhurst "Build on schedule"), plus one roadmap or timeline figure, which Track 3 encourages.
7. **Final check:** every number in the paper traces to a row in the CSVs or to `MODEL_SPEC.md`.
