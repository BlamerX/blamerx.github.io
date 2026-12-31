(function () {
  "use strict";
  const App = window.App;
  if (!App) return;

  App.extend({
    initFilters() {
      const btns = this.$$(".filter-btn");
      const cards = this.$$(".project-card");
      cards.forEach((c) => {
        const n = c.querySelector(".pc-num"),
          b = c.querySelector(".pc-band");
        if (n && b)
          b.insertAdjacentHTML(
            "beforeend",
            '<span class="pc-water" aria-hidden="true">' +
              n.textContent +
              "</span>",
          );
      });
      btns.forEach((btn) => {
        const f = btn.getAttribute("data-filter");
        btn.setAttribute("aria-current", f === "all" ? "true" : "false");
        const badge = btn.querySelector(".count");
        if (badge)
          badge.textContent =
            f === "all"
              ? cards.length
              : cards.filter((c) =>
                  (c.getAttribute("data-category") || "")
                    .split(/\s+/)
                    .includes(f),
                ).length;
        btn.addEventListener("click", () => {
          btns.forEach((b) => {
            b.classList.remove("active");
            b.setAttribute("aria-current", "false");
          });
          btn.classList.add("active");
          btn.setAttribute("aria-current", "true");
          const f = btn.getAttribute("data-filter");
          cards.forEach((card) => {
            const cats = (card.getAttribute("data-category") || "").split(
              /\s+/,
            );
            card.classList.toggle(
              "hidden",
              !(f === "all" || cats.indexOf(f) !== -1),
            );
          });
        });
      });
      /* arriving at a card from a skill popover / chip while a filter
         hides it would land on nothing — reset to All first */
      document.addEventListener("click", (e) => {
        const a = e.target.closest && e.target.closest('a[href^="#p-"]');
        if (!a) return;
        const card = document.querySelector(a.getAttribute("href"));
        if (card && card.classList.contains("hidden"))
          this.$(".filter-btn[data-filter='all']").click();
      });
    },

    initBandDraw() {
      this.$$(".pc-band-icon svg").forEach((s) =>
        s
          .querySelectorAll("path,circle,rect")
          .forEach((el) => el.setAttribute("pathLength", 100)),
      );
    },
  });

  App.registerSection("projects", function () {
    this.initFilters();
    this.initBandDraw();
  });
})();
