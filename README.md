# Adarsh Kumar — Portfolio

**Live site:** https://blamerx.github.io

My portfolio focused on Generative AI, Agentic RAG, ML, and Data Science: 9 projects, Kaggle notebooks, and a competition trail — modular plain HTML, CSS, and JS, no frameworks, no build step.

[![Live](https://img.shields.io/badge/live%20site-blamerx.github.io-9a4f0d?style=for-the-badge)](https://blamerx.github.io)
[![Kaggle](https://img.shields.io/badge/Kaggle-BlamerX-20BEFF?style=for-the-badge&logo=kaggle&logoColor=white)](https://www.kaggle.com/blamerx)
[![LinkedIn](https://img.shields.io/badge/LinkedIn-Adarsh%20Kumar-0A66C2?style=for-the-badge&logo=linkedin&logoColor=white)](https://www.linkedin.com/in/adarshkumar13/)

## What's on the page

- **Hero** — open-to-work status, live-updating counts (Kaggle figures are static by design — their API needs a token no browser should hold)
- **About** — how a project actually goes: gather → clean → model → evaluate → ship
- **Skills** — self-assessed radar profile and 42 tools grouped across four categories
- **Activity** — Kaggle snapshot card, GitHub repo feed and contribution heatmap, language split, and CodeChef/Codeforces/LeetCode contest ratings
- **Journey** — degree, internship and the Kaggle Notebooks Expert tier
- **Projects** — 9 case studies: QueryLab (Hybrid RAG & LangGraph), GAN portraits, Skin Cancer DenseNet121, AQI Flask+XGBoost on Render, Streamlit stock forecaster, BirdCLEF+ 2026, Playground S6 and more — each opens a full deep-dive modal
- **Recognition** — TCS iON Generative AI Essentials (2026), Kaggle Notebooks Expert (peak rank 366, Top 1%), KPMG Data Analytics Consulting Virtual Internship, Microsoft AI Classroom, and further certificates

## Under the hood

Plain **HTML + CSS + vanilla JS** organized into `shared/` and section-specific folders under `sections/` (`html`, `css`, `js` per section), loaded by root `index.html` with no frameworks and no build step. Live data from GitHub, CodeChef, Codeforces, and LeetCode enhances the Activity section; Kaggle figures stay static by design. CSS custom properties power the palette, with a prefers-reduced-motion fallback, a print stylesheet, and distinct visual languages per section over one token set.

```bash
# run locally (HTTP server required to load section partials)
git clone https://github.com/BlamerX/blamerx.github.io
cd blamerx.github.io
python -m http.server 8000
```

## Stats

![repo stars](https://img.shields.io/github/stars/BlamerX/blamerx.github.io?style=social) ·
![pages build](https://img.shields.io/github/deployments/BlamerX/blamerx.github.io/github-pages?label=GitHub%20Pages)

---

_© Adarsh Kumar — built with HTML, CSS & JavaScript._
