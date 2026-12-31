(function () {
  "use strict";
  const App = window.App;
  if (!App) return;

  App.extend({
    proofNames: {
      gan: "GAN Portraits",
      skin: "Skin Cancer",
      stock: "Stock LSTM",
      querylab: "QueryLab RAG",
      sign: "Sign Language",
      aqi: "AQI Pipeline",
      playground: "Playground S6",
      birdclef: "BirdCLEF 2026",
      age: "Age & Gender",
    },
    skillProof: {
      Python: ["querylab", "aqi", "playground", "stock"],
      SQL: ["querylab", "aqi"],
      MySQL: ["aqi"],
      TensorFlow: ["gan", "skin", "birdclef"],
      Keras: ["age", "gan"],
      "Scikit-learn": ["aqi"],
      XGBoost: ["aqi", "playground"],
      LightGBM: ["aqi", "playground"],
      CatBoost: ["aqi", "playground"],
      OpenCV: ["skin", "sign", "age"],
      Pandas: ["aqi", "playground", "stock"],
      NumPy: ["aqi", "playground", "gan"],
      Plotly: ["aqi", "stock"],
      Seaborn: ["aqi", "skin", "sign"],
      Streamlit: ["stock"],
      Flask: ["aqi"],
      LangGraph: ["querylab"],
      LangChain: ["querylab"],
      LangSmith: ["querylab"],
      "Hybrid RAG": ["querylab"],
      "RRF Fusion": ["querylab"],
      Reranking: ["querylab"],
      LLMs: ["querylab"],
      Embeddings: ["querylab"],
      "Prompt Engineering": ["querylab"],
      "AI Agents": ["querylab"],
      "Voice AI": ["querylab"],
      JavaScript: ["querylab"],
      FastAPI: ["querylab"],
      Pydantic: ["querylab"],
      SQLite: ["querylab"],
      Mermaid: ["querylab"],
      Markdown: ["querylab"],
      Render: ["querylab", "aqi"],
      Git: ["playground", "aqi", "querylab"],
      Kaggle: ["playground", "birdclef"],
      Colab: ["sign", "age"],
      Jupyter: ["playground", "skin"],
    },
    initSkillProof() {
      const names = this.proofNames;
      const groups = new Map();
      this.$$(".tag").forEach((t) => {
        const ks = this.skillProof[t.textContent.trim()];
        if (!ks) return;
        t.classList.add("w" + Math.min(3, ks.length));
        const g = t.closest(".skill-group");
        if (g) {
          if (!groups.has(g)) groups.set(g, new Set());
          ks.forEach((k) => groups.get(g).add(k));
        }
        t.classList.add("has-proof");
        t.setAttribute("tabindex", "0");
        const pop = document.createElement("span");
        pop.className = "proof-pop";
        pop.innerHTML =
          "<em>Used in</em>" +
          ks.map((k) => '<a href="#p-' + k + '">' + names[k] + "</a>").join("");
        t.appendChild(pop);
      });
      groups.forEach((set, g) => {
        const h = g.querySelector("h3");
        if (h)
          h.insertAdjacentHTML(
            "beforeend",
            '<span class="sg-count">\u2192 ' +
              set.size +
              (set.size === 1 ? " project" : " projects") +
              "</span>",
          );
      });
    },
  });

  App.registerSection("skills", function () {
    this.initSkillProof();
  });
})();
