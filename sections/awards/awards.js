(function () {
  "use strict";
  const App = window.App;
  if (!App) return;

  App.extend({
    initRecWater() {
      this.$$(".recognition-card").forEach((c) => {
        const svg = c.querySelector(".rec-icon svg");
        if (svg)
          c.insertAdjacentHTML(
            "beforeend",
            '<span class="rec-water" aria-hidden="true">' +
              svg.outerHTML +
              "</span>",
          );
      });
    },
  });

  App.registerSection("awards", function () {
    this.initRecWater();
  });
})();
