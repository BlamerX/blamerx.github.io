(function () {
  "use strict";
  const App = window.App;
  if (!App) return;

  App.extend({
    initHeroGlow() {
      const hero = this.$(".hero");
      if (!hero || this.reduced() || !matchMedia("(pointer:fine)").matches)
        return;
      hero.addEventListener("pointermove", (e) => {
        const r = hero.getBoundingClientRect();
        hero.style.setProperty("--hx", e.clientX - r.left + "px");
        hero.style.setProperty("--hy", e.clientY - r.top + "px");
        hero.classList.add("glow-on");
      });
      hero.addEventListener("pointerleave", () =>
        hero.classList.remove("glow-on"),
      );
    },

    initCounters() {
      const reduced = this.reduced();
      const run = (el) => {
        const ac = el.getAttribute("data-autocount");
        if (ac)
          el.setAttribute(
            "data-count",
            this.$$(ac).length || el.getAttribute("data-count"),
          );
        const target = parseFloat(el.getAttribute("data-count"));
        const dec = parseInt(el.getAttribute("data-decimals") || "0", 10);
        const suffix = el.getAttribute("data-suffix") || "";
        const unit = suffix ? '<span class="unit">' + suffix + "</span>" : "";
        if (reduced) {
          el.innerHTML = target.toFixed(dec) + unit;
          return;
        }
        const dur = 1500,
          start = performance.now();
        const tick = (now) => {
          const t = Math.min(1, (now - start) / dur);
          const eased = 1 - Math.pow(1 - t, 3);
          /* live data can replace data-count while this is running, so re-read
             it every frame — otherwise the final frame writes back the stale
             placeholder and the hero settles on the wrong number */
          const goal = parseFloat(el.getAttribute("data-count")) || 0;
          el.innerHTML = (goal * eased).toFixed(dec) + unit;
          if (t < 1) requestAnimationFrame(tick);
          else el.innerHTML = goal.toFixed(dec) + unit;
        };
        requestAnimationFrame(tick);
      };
      this.observeOnce(this.$$(".stat-num[data-count]"), run, {
        threshold: 0.4,
      });
    },

    initTyper() {
      const el = this.$("#typer");
      if (!el) return;
      const roles = [
        "AI / ML Engineer",
        "Generative AI",
        "Data Science",
        "Computer Vision",
      ];
      /* deliberately NOT gated on reduced-motion: letter-by-letter typing is
         a content change, not animation — the old opt-out branch swapped
         whole words every few seconds and read as flashing */
      let ri = 0,
        ci = 0,
        del = false;
      const tick = () => {
        const w = roles[ri];
        ci += del ? -1 : 1;
        el.textContent = w.slice(0, ci);
        let d;
        if (!del && ci === w.length) {
          del = true;
          d = 1700;
        } else if (del && ci === 0) {
          del = false;
          ri = (ri + 1) % roles.length;
          d = 350;
        } else d = del ? 40 : 75;
        setTimeout(tick, d);
      };
      setTimeout(tick, 600);
    },
  });

  App.registerSection("hero", function () {
    this.initCounters();
    this.initTyper();
    this.initHeroGlow();
  });
})();
