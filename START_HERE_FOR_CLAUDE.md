# Prompt to give your own Claude

Upload or attach this whole folder (or point your Claude at the repo), then paste:

---

I'm on a 5-person team writing a 7–10 page white paper for SUMA 5715 (Intelligent Energy Systems), Track 3 / Option 3: a research white paper on Virtual Power Plants for long-horizon investors and policy planners. Our angle: how changing utility incentive structures, specifically a shared-savings deferral incentive, could change how much VPP capacity gets integrated node by node at Con Edison. We model two real nodes, Parkview (Bronx, $202M) and Bensonhurst No. 2 (Brooklyn, $36M).

This folder is the full handoff from a teammate's earlier work. Please:
1. Read README.md, then DECISIONS.md, MODEL_SPEC.md and PAPER_OUTLINE.md, in that order.
2. Treat data/sources_assumptions.csv and data/node_inputs.csv as the source of truth for every number and citation. Files in notes/ are older background and may have superseded values.
3. Don't re-open decisions in DECISIONS.md unless I ask.
4. If you change the model, change it in both artifact/src/model.js and model/vpp_model.py, then check that `python model/vpp_model.py` still gives Parkview savings of $34.77M and a price of $166.49 (or tell me why it changed).
5. To edit the interactive explorer, edit artifact/src/*, then run `bash artifact/build.sh`, and open artifact/index.html in a browser.
6. Cite only sources in the CSV, or new ones you find and add to both the CSV and artifact/src/sources.js. Label anything new as Public, Derived, Proxy, Assumption or Data need.

My part of the paper is: [fill in your section from the roles table].
