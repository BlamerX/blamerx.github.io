(function () {
  "use strict";
  const App = window.App;
  if (!App) return;

  App.extend({
    initEarly() {
      const btn = this.$("#earlyToggle");
      const ol = this.$(".journey");
      if (!btn || !ol) return;
      btn.addEventListener("click", () => {
        const open = ol.classList.toggle("show-early");
        btn.setAttribute("aria-expanded", open);
        if (open)
          this.$$(".milestone.is-early", ol).forEach((m) =>
            m.classList.add("in"),
          );
      });
    },
  });

  App.registerSection("journey", function () {
    this.initEarly();
  });
})();
