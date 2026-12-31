(function () {
  "use strict";
  const App = window.App;
  if (!App) return;

  App.extend({
    caseData: {
      gan: {
        kicker: "Generative Deep Learning",
        title: "Beyond the Canvas — Painterly GAN Portraits",
        problem:
          "Painting datasets are small and wildly inconsistent compared to photo datasets — a GAN trained naively on 10,000+ WikiArt works collapses into copying one or two styles.",
        flow: [
          "Curate 10k+ WikiArt works",
          "Normalise &amp; augment",
          "Generator vs discriminator",
          "Adversarial tuning",
          "Blind gallery test",
        ],
        approach:
          "The two networks were trained head-to-head: every discriminator upgrade forced the generator to chase real brushwork, and heavy augmentation kept the small dataset from being memorised.",
        outcome:
          "Generated portraits blend into the source gallery around 80% of the time — the Beyond the Canvas notebook documents the duel curves.",
        facts: [
          ["10k+", "WikiArt paintings"],
          ["80%", "judge-blend rate"],
          ["Stack", "Python · TensorFlow · Keras"],
          ["Notebook", "Beyond the Canvas"],
        ],
      },
      skin: {
        kicker: "Medical Computer Vision",
        title: "Skin Cancer Classification — DenseNet121",
        problem:
          "Dermatoscopic images are small, noisy and heavily class-imbalanced — seven lesion types where a generic CNN just memorises the majority classes.",
        flow: [
          "Balance 9k+ images",
          "Heavy augmentation",
          "Transfer-learn DenseNet121",
          "Fine-tune top blocks",
          "Per-class evaluation",
        ],
        approach:
          "An ImageNet-pretrained DenseNet121 was fine-tuned behind a rotation, flip, zoom and colour-shift augmentation pipeline that multiplies rare classes instead of letting them drown.",
        outcome:
          "90%+ accuracy across all seven clinical classes; the notebook is the top-voted work on the Kaggle profile with 160+ votes.",
        facts: [
          ["7", "clinical classes"],
          ["9k+", "dermoscopic images"],
          ["90%+", "validation accuracy"],
          ["Stack", "TensorFlow · Keras · OpenCV"],
        ],
      },
      stock: {
        kicker: "Time Series · Deployed App",
        title: "Stock Price Prediction Website",
        problem:
          "Price-forecasting notebooks stop at the metrics screenshot — nobody can actually use them without opening Python.",
        flow: [
          "Pull yfinance history",
          "Window the sequences",
          "Train LSTM",
          "Validate forward",
          "Streamlit UI + Plotly",
          "Deploy",
        ],
        approach:
          "An LSTM reads rolling windows of daily price data, and the whole pipeline is wrapped in a Streamlit interface — enter any Yahoo Finance ticker and get the next 5-trading-day forecast with its back-test chart.",
        outcome:
          "Permanently live on Streamlit Cloud — anyone can stress-test the model on their own ticker in ten seconds.",
        facts: [
          ["5-day", "forecast horizon"],
          ["Live", "streamlit.app deployment"],
          ["Stack", "Python · LSTM · Streamlit · Plotly"],
          ["Data", "Yahoo Finance (yfinance)"],
        ],
      },
      querylab: {
        kicker: "Gen-AI · Hybrid RAG &amp; LangGraph",
        title: "QueryLab — Hybrid RAG Workspace",
        problem:
          "Production Hybrid RAG stacks break on Render Free (512 MB RAM, 0.1 vCPU) — local PyTorch rerankers, Docling layout models and managed vector DBs either trigger immediate OOM crashes or require paid tiers and credit cards.",
        flow: [
          "Lazy stream &amp; 1k/150 chunk",
          "BM25 &#8741; SQLite dense (768d)",
          "RRF fusion (c=60)",
          "Cohere &#8594; Jina rerank",
          "4 LangGraph studios + SQLite",
          "Citations, Mermaid &amp; Voice",
        ],
        approach:
          "<strong>Shared Hybrid Retrieval:</strong> One reusable module streams PDF/DOCX/MD lazily into overlapping 1,000-char chunks, caches L2-normalized float32 embeddings in local SQLite (SHA-256 deduplicated, provider-locked per collection), fuses parallel BM25 + dense hits via RRF (c=60), and reranks with Cohere → Jina fallback.<br><br><strong>Orchestration &amp; Reliability:</strong> Four stateful LangGraph agents share SqliteSaver checkpoints, strict Pydantic discriminated unions, global auto-summarization, live 4-state health dots, multi-provider LLM failover, and a 2-worker concurrency guard (HTTP 429 fail-fast) to stay stable inside 512 MB RAM.",
        outcome:
          "Four live studios verified end-to-end on Render (21 live LLM benchmarks, 13/13 API checks passed): grounded Q&amp;A (~1.6s, inline [id: source] citations &amp; web-vs-AI image provenance), Blog Writer (dynamic Mermaid/SVG vs FLUX selection with CSP sandbox), 16:9 Slide Deck Studio (auto-repaired Mermaid diagrams, swipe navigation &amp; speaker-note TTS), and text-only adaptive Quiz Studio (hints, streak HUD &amp; retry missed). Verified Blog Writer and Slide Deck executing concurrently without crashing.",
        facts: [
          ["4", "LangGraph studios + SQLite checkpoints"],
          ["21", "live LLM benchmarks · 13/13 API checks"],
          ["~1.6s", "Grounded Hybrid Q&amp;A · 512 MB RAM"],
          [
            "Stack",
            "FastAPI · LangGraph · LangChain · Pydantic · SQLite · Mermaid · Tavily · Cohere · Jina · Piper · Whisper",
          ],
        ],
      },
      sign: {
        kicker: "Computer Vision · Classification",
        title: "Sign Language Detection — ASL + ISL",
        problem:
          "Sign datasets reward memorisation: near-duplicate frames leak between train and test, so headline accuracy is often a lie.",
        flow: [
          "EDA on raw sign frames",
          "Split-leak check",
          "Normalise &amp; augment",
          "CNN training",
          "Confusion review",
        ],
        approach:
          "Two routes were modelled — landmark key-points of ASL digits and raw-pixel CNNs over ISL alphabet images — each validated with per-class confusion instead of a single accuracy number.",
        outcome:
          "100% on the ASL digit set with clean splits; the EDA-first notebook collected 140+ votes on Kaggle.",
        facts: [
          ["100%", "ASL digit-set accuracy"],
          ["2", "sign languages covered"],
          ["Stack", "OpenCV · TensorFlow · CNN"],
          ["Notebook", "EDA + 100% Acc"],
        ],
      },
      aqi: {
        kicker: "Data engineering → Product",
        title: "India AQI Prediction System",
        problem:
          "Air quality data across Indian cities is scattered, noisy and published as raw pollutant concentrations — useless to a normal resident deciding whether to go for a run.",
        flow: [
          "Scrape real-time pollutant data",
          "Clean &amp; feature-engineer",
          "Benchmark 10+ models",
          "Flask prediction API",
          "Health-advisory UI",
        ],
        approach:
          "Multiple gradient-boosting candidates — XGBoost, LightGBM, CatBoost and more — were trained on the same CV split and only the best predictor was wired into the deployed API.",
        outcome:
          "One click gives a city's predicted AQI with personalised health guidance; the whole pipeline runs on a live Render deployment.",
        facts: [
          ["470+", "Indian cities scraped"],
          ["2.3 MSE", "best model across 10+ tested"],
          ["Live", "aqi-vov2.onrender.com"],
          ["Stack", "Python · Flask · XGBoost · LightGBM · CatBoost"],
        ],
      },
      playground: {
        kicker: "Competitive ML",
        title: "Kaggle Playground Series — Season 6",
        flowTitle: "Method",
        problem:
          "Synthetic tabular challenges (EV buying interest, F1 pit stops, irrigation need) where everything leaks unless your validation mirrors the private leaderboard.",
        flow: [
          "EDA + CV design",
          "LGBM baseline",
          "XGB denoising",
          "CatBoost DART",
          "Pseudo-labels + KD",
          "Ridge meta-ensemble",
        ],
        approach:
          "Every trial was logged — OOF vs LB gap, training time, verdict — so each version could build on a hill-climbed ensemble instead of guesswork.",
        outcome:
          "146 tracked submissions across the season; the final meta-ensemble set a personal-best LB score, beating every single-model attempt.",
        facts: [
          ["146", "logged submissions"],
          ["6", "competition episodes tackled"],
          ["Stack", "LightGBM · XGBoost · CatBoost · TabM · Ridge"],
          ["Edge", "Experiment journaling"],
        ],
      },
      birdclef: {
        kicker: "Audio ML · Kaggle Competition",
        title: "BirdCLEF+ 2026 — Few-shot Species Recognition",
        problem:
          "650+ candidate species, ultra-rare classes and 30-second wetland soundscapes that often contain nothing — full fine-tuning is slow and overfits the rarities.",
        flow: [
          "Decode 30s soundscapes",
          "Perch v2 embeddings",
          "Linear-probe classifier",
          "Per-species thresholds",
          "Six logged iterations",
          "Train + inference pair",
        ],
        approach:
          "Instead of training an audio CNN from scratch, precomputed Perch v2 embeddings turned each species into a cheap linear probe — every experiment logged as a new notebook version so regressions stayed visible.",
        outcome:
          "Personal-best 0.907 on the inference notebook with a reusable train→inference pipeline others can fork.",
        facts: [
          ["650+", "candidate species"],
          ["0.907", "inference PB score"],
          ["6", "logged model versions"],
          ["Stack", "TensorFlow · Perch v2 · ROC-AUC"],
        ],
      },
      age: {
        kicker: "Computer Vision · Regression",
        title: "Age &amp; Gender Prediction from Faces",
        problem:
          "Age is regression, gender is classification — one face pipeline has to serve both targets cleanly.",
        flow: [
          "Parse 20k+ UTKFace crops",
          "Self-labelled filenames",
          "Normalise &amp; balance",
          "Two CNN heads",
          "Ship .h5 models",
        ],
        approach:
          "UTKFace filenames carry their own labels, so dataset assembly was fully automated; two CNNs trained on the shared crop pipeline and exported as portable Keras models.",
        outcome:
          "A reusable pair of .h5 models plus a combined-prediction notebook — drop any face in, get age 0–116 and gender out.",
        facts: [
          ["20k+", "labelled face crops"],
          ["0–116", "age regression range"],
          ["2", "deployed .h5 models"],
          ["Stack", "Keras · OpenCV · CNN"],
        ],
      },
      "cert-tcsion": {
        kicker: "TCS iON · Career Edge",
        title: "Generative AI Essentials",
        problem:
          "GenAI tooling moves faster than most curricula — the goal was to finish a structured programme on how these models actually work and where they are usable at work, not just hype.",
        flowTitle: "What it covered",
        flow: [
          "Foundations of generative models",
          "Prompt design and iteration",
          "LLM capabilities and limits",
          "Responsible and safe usage",
          "Applied workplace workflows",
        ],
        approach:
          "Completed the full two-week programme (12–26 Sep 2026), pairing each concept with a hands-on use case from day-to-day data work.",
        outcome:
          "Certificate of completion — the signed certificate is linked under the card.",
        facts: [
          ["Issuer", "TCS iON"],
          ["Programme", "Career Edge"],
          ["Dates", "12 – 26 Sep 2026"],
          ["Topic", "Generative AI"],
        ],
      },
      "cert-kaggle": {
        kicker: "Kaggle · Notebook Expert",
        title: "Earning Notebook Expert",
        problem:
          "Tiers aren't handed out for posting code — a Notebooks Expert has to keep publishing kernels the community actually upvotes and learns from.",
        flowTitle: "What it took",
        flow: [
          "Pick a fresh dataset",
          "Structure EDA → model",
          "Write for readers not judges",
          "Iterate on public feedback",
          "Repeat, consistently",
        ],
        approach:
          "Every notebook is built as a teachable walkthrough — clear narrative, reproducible cells, visualised results — so vote counts and comments compound rather than spike once.",
        outcome:
          "Notebook Expert tier — the current rank and medal counts are shown live in the Activity card above.",
        facts: [
          ["Tier", "Notebook Expert"],
          ["Division", "Notebooks"],
          ["Earned", "2024"],
          ["Stats", "live in Activity ↑"],
        ],
      },
      "cert-kpmg": {
        kicker: "KPMG · Virtual Internship",
        title: "Data Analytics Consulting",
        problem:
          "A client wants numbers turned into decisions — the hard part isn't the model, it's framing a business question a slide can actually answer.",
        flowTitle: "What I did",
        flow: [
          "Read the client brief",
          "Clean &amp; explore data",
          "Build the analysis",
          "Distil insights",
          "Write recommendations",
        ],
        approach:
          "Treated it like a real consulting deliverable: analysis kept defensible, and every finding mapped back to a decision the client could make on Monday.",
        outcome:
          "A completed consulting-style workflow — full working documented end to end in the shared Drive folder.",
        facts: [
          ["Client", "business question"],
          ["Full", "workflow in Drive"],
          ["Skill", "Analytics → insight"],
          ["Format", "Virtual internship"],
        ],
      },
      "cert-microsoft": {
        kicker: "Microsoft · AI Classroom",
        title: "AI Classroom Series",
        problem:
          "Foundational AI is easy to consume and hard to retain — the value was in mapping concepts to how models actually ship.",
        flowTitle: "What I covered",
        flow: [
          "Core AI concepts",
          "Model lifecycle",
          "Azure ML tooling",
          "Responsible-AI practice",
          "Applied demos",
        ],
        approach:
          "Focused on the parts that change how you build — reproducibility, evaluation, and responsible-AI checks — rather than surface-level hype.",
        outcome:
          "A responsible-AI lens I now apply to every project on this page, from the classifier cards to the deployment pipeline.",
        facts: [
          ["June", "cohort session"],
          ["Azure ML", "tooling exposure"],
          ["Focus", "Responsible AI"],
          ["Format", "Classroom series"],
        ],
      },
      "cert-scaler": {
        kicker: "Scaler · Certificates",
        title: "Other Certificates",
        problem:
          "Breadth has to come from somewhere — the fundamentals-to-advanced gaps were filled with structured courses before projects could composite them.",
        flowTitle: "What they cover",
        flow: [
          "Core DS fundamentals",
          "ML · DL theory",
          "Data analytics",
          "Applied projects",
          "Assessment &amp; certs",
        ],
        approach:
          "Coursework chosen for hands-on assignments, not videos — each certificate maps to a capability later reused in a shipped project.",
        outcome:
          "A certificates trail spanning AI · ML · DL · DA; the full set lives in the linked Drive folder.",
        facts: [
          ["Broad", "AI · ML · DL · DA"],
          ["Span", "multiple years"],
          ["Full", "set in Drive"],
          ["Angle", "practical work"],
        ],
      },
    },

    caseOrder() {
      return Object.keys(this.caseData);
    },

    openCase(name) {
      const ov = this.$("#caseOverlay");
      const c = this.caseData[name];
      if (!ov || !c) return;
      /* remembered so closing can hand focus back to the trigger */
      this._caseTrigger = document.activeElement;
      const src = this.$("#p-" + name);
      if (src)
        ov.style.setProperty(
          "--cc",
          getComputedStyle(src).getPropertyValue("--cat-color").trim(),
        );
      else ov.style.removeProperty("--cc");
      const flow = c.flow
        .map(
          (f, i) =>
            '<span style="--i:' +
            i +
            '"><b>' +
            (i + 1) +
            "</b>" +
            f +
            "</span>",
        )
        .join("<i>\u2192</i>");
      this.$("#caseBody").innerHTML =
        '<p class="case-kicker">Deep dive \u00b7 ' +
        c.kicker +
        "</p>" +
        '<h3 class="case-title" id="caseTitle">' +
        c.title +
        "</h3>" +
        '<div class="case-cols"><div class="case-main">' +
        "<h4>The problem</h4><p>" +
        c.problem +
        "</p>" +
        "<h4>" +
        (c.flowTitle || "Approach") +
        '</h4><div class="flow">' +
        flow +
        "</div><p>" +
        c.approach +
        "</p><h4>Outcome</h4><p>" +
        c.outcome +
        '</p></div><aside class="case-facts">' +
        c.facts
          .map(
            (f) =>
              '<div class="case-fact"><b>' + f[0] + "</b>" + f[1] + "</div>",
          )
          .join("") +
        "</aside></div>";
      this._caseName = name;
      this.syncCaseNav();
      ov.hidden = false;
      document.body.classList.add("case-open");
      const modal = this.$(".case-modal");
      if (modal) modal.scrollTop = 0;
      this.$("#caseClose").focus();
    },

    syncCaseNav() {
      const order = this.caseOrder();
      const i = order.indexOf(this._caseName);
      const pos = this.$("#casePos");
      if (pos) pos.textContent = i + 1 + " / " + order.length;
    },

    stepCase(dir) {
      const order = this.caseOrder();
      const i = order.indexOf(this._caseName);
      if (i < 0) return;
      this.openCase(order[(i + dir + order.length) % order.length]);
    },

    closeCase() {
      const ov = this.$("#caseOverlay");
      if (!ov || ov.hidden) return;
      ov.hidden = true;
      document.body.classList.remove("case-open");
      const back = this._caseTrigger;
      if (back && back.isConnected && back.focus) back.focus();
    },

    initCases() {
      this.$$(".pc-case").forEach((btn) =>
        btn.addEventListener("click", (e) => {
          e.preventDefault();
          this.openCase(btn.dataset.case);
        }),
      );
      const ov = this.$("#caseOverlay");
      if (!ov) return;
      this.$("#caseClose").addEventListener("click", () => this.closeCase());
      this.$("#casePrev").addEventListener("click", () => this.stepCase(-1));
      this.$("#caseNext").addEventListener("click", () => this.stepCase(1));
      ov.addEventListener("click", (e) => {
        if (e.target === ov) this.closeCase();
      });
      document.addEventListener("keydown", (e) => {
        if (e.key === "Escape") this.closeCase();
        if (ov.hidden) return;
        if (e.key === "ArrowLeft") this.stepCase(-1);
        if (e.key === "ArrowRight") this.stepCase(1);
        /* keep Tab inside the dialog so a keyboard user cannot wander into the
           page behind it */
        if (e.key === "Tab") {
          const items = this.$$(
            "a[href], button:not([disabled]), [tabindex]:not([tabindex='-1'])",
            ov,
          ).filter((el) => el.offsetParent !== null);
          if (!items.length) return;
          const first = items[0],
            last = items[items.length - 1];
          if (e.shiftKey && document.activeElement === first) {
            e.preventDefault();
            last.focus();
          } else if (!e.shiftKey && document.activeElement === last) {
            e.preventDefault();
            first.focus();
          }
        }
      });
    },
  });

  App.registerSection("case-study", function () {
    this.initCases();
  });
})();
