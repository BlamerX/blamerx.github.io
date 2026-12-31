(function () {
  "use strict";
  const App = window.App;
  if (!App) return;

  App.extend({
    initScrollUI() {
      const header = this.$("#header");
      const progress = this.$("#progress");
      const backToTop = this.$("#backToTop");
      let ticking = false;
      const onScroll = () => {
        const y = window.scrollY || window.pageYOffset;
        if (header) header.classList.toggle("scrolled", y > 6);
        if (progress) {
          const h = document.documentElement.scrollHeight - window.innerHeight;
          progress.style.setProperty(
            "--p",
            Math.min(1, Math.max(0, h > 0 ? y / h : 0)),
          );
        }
        if (backToTop) backToTop.classList.toggle("visible", y > 600);
        const jn = this.$(".journey");
        if (jn) {
          const b = jn.getBoundingClientRect();
          for (const d of jn.querySelectorAll(".mile-dot"))
            d.classList.toggle(
              "past",
              d.getBoundingClientRect().top < window.innerHeight * 0.72,
            );
          jn.style.setProperty(
            "--sp",
            Math.max(
              0,
              Math.min(1, (window.innerHeight * 0.72 - b.top) / b.height),
            ).toFixed(3),
          );
        }
        ticking = false;
      };
      window.addEventListener(
        "scroll",
        () => {
          if (!ticking) {
            ticking = true;
            requestAnimationFrame(onScroll);
          }
        },
        { passive: true },
      );
      onScroll();

      if (backToTop) {
        backToTop.addEventListener("click", () => {
          window.scrollTo({ top: 0, behavior: "smooth" });
        });
      }
    },

    initNav() {
      const menuBtn = this.$("#menuBtn");
      const nav = this.$("#nav");
      if (!menuBtn || !nav) return;
      const close = () => {
        nav.classList.remove("open");
        menuBtn.setAttribute("aria-expanded", "false");
      };
      menuBtn.addEventListener("click", () => {
        const open = nav.classList.toggle("open");
        menuBtn.setAttribute("aria-expanded", open ? "true" : "false");
      });
      this.$$(".nav-link", nav).forEach((l) =>
        l.addEventListener("click", close),
      );
      document.addEventListener("click", (e) => {
        if (!nav.contains(e.target) && !menuBtn.contains(e.target)) close();
      });
      document.addEventListener("keydown", (e) => {
        if (e.key === "Escape") close();
      });

      const sections = this.$$("main section[id]");
      const links = this.$$(".nav-link");
      if ("IntersectionObserver" in window && sections.length) {
        const obs = new IntersectionObserver(
          (entries) => {
            entries.forEach((e) => {
              if (e.isIntersecting) {
                const id = e.target.id;
                links.forEach((l) =>
                  l.classList.toggle(
                    "active",
                    l.getAttribute("href") === "#" + id,
                  ),
                );
              }
            });
          },
          { rootMargin: "-45% 0px -50% 0px", threshold: 0 },
        );
        sections.forEach((s) => obs.observe(s));
      }
    },
  });

  App.registerSection("header", function () {
    this.initScrollUI();
    this.initNav();
  });
})();
