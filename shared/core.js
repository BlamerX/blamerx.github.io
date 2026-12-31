(function () {
  "use strict";

  const sectionInits = [];

  const App = {
    config: { github: "BlamerX" },

    $(sel, ctx) {
      return (ctx || document).querySelector(sel);
    },
    $$(sel, ctx) {
      return Array.from((ctx || document).querySelectorAll(sel));
    },

    flash(el) {
      if (!el) return;
      el.classList.remove("flash");
      void el.offsetWidth;
      el.classList.add("flash");
    },

    setSyncPill(source, state, label) {
      const pill = this.$('[data-sync="' + source + '"]');
      if (!pill) return;
      pill.dataset.state = state;
      const lbl = this.$(".sync-label", pill);
      if (lbl) lbl.textContent = label;
    },

    fmtNumber(v) {
      if (v == null || v === "") return "—";
      const n = typeof v === "string" ? Number(v.replace(/,/g, "")) : v;
      return isNaN(n) ? String(v) : Number(n).toLocaleString();
    },

    sig() {
      return typeof AbortSignal !== "undefined" && AbortSignal.timeout
        ? AbortSignal.timeout(6000)
        : undefined;
    },

    esc(s) {
      return String(s == null ? "" : s).replace(
        /[&<>"]/g,
        (c) => "&#" + c.charCodeAt(0) + ";",
      );
    },

    /* One delegated handler for every [data-tip] on the page. Works for nodes
       built at runtime too, and flips below the element when there is no room
       above it. */

    initTip() {
      const tip = this.$("#tipBox");
      if (!tip || tip._on) return;
      tip._on = 1;
      const show = (el) => {
        tip.textContent = el.getAttribute("data-tip") || "";
        const r = el.getBoundingClientRect();
        tip.classList.add("on");
        const w = tip.offsetWidth,
          h = tip.offsetHeight;
        tip.style.left =
          Math.round(
            Math.min(
              Math.max(r.left + r.width / 2 - w / 2, 8),
              innerWidth - w - 8,
            ),
          ) + "px";
        tip.style.top =
          Math.round(r.top - h - 10 >= 4 ? r.top - h - 10 : r.bottom + 10) +
          "px";
      };
      const hide = () => tip.classList.remove("on");
      const find = (e) =>
        e.target.closest ? e.target.closest("[data-tip]") : null;
      document.addEventListener("pointerover", (e) => {
        const t = find(e);
        t ? show(t) : hide();
      });
      document.addEventListener("focusin", (e) => {
        const t = find(e);
        t ? show(t) : hide();
      });
      document.addEventListener("pointerdown", hide);
      document.addEventListener("focusout", hide);
      addEventListener("scroll", hide, { passive: true });
    },

    reduced() {
      return (
        window.matchMedia &&
        window.matchMedia("(prefers-reduced-motion: reduce)").matches
      );
    },

    observeOnce(els, cb, opts) {
      if (!("IntersectionObserver" in window)) {
        els.forEach(cb);
        return;
      }
      const obs = new IntersectionObserver((entries, o) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            cb(e.target);
            o.unobserve(e.target);
          }
        });
      }, opts);
      els.forEach((el) => obs.observe(el));
    },

    initReveal() {
      const self = this;
      this.observeOnce(
        this.$$(".reveal, .journey, .skill-group"),
        (el) => {
          el.classList.add("in");
          if (el.classList.contains("section-head") && !self.reduced()) {
            const t = el.querySelector(".section-title");
            if (t) self.scramble(t);
          }
        },
        { rootMargin: "0px 0px -8% 0px", threshold: 0.1 },
      );
    },

    scramble(el) {
      const txt = el.textContent;
      const chars = "01<>-_/[]{}=+*#%";
      let frame = 0;
      const step = () => {
        let out = "";
        for (let i = 0; i < txt.length; i++) {
          out +=
            txt[i] === " " || i < frame / 2
              ? txt[i]
              : chars[(Math.random() * chars.length) | 0];
        }
        el.textContent = out;
        if (frame++ / 2 < txt.length) requestAnimationFrame(step);
        else el.textContent = txt;
      };
      step();
    },

    initTilt() {
      if (this.reduced() || !matchMedia("(pointer:fine)").matches) return;
      this.$$(".project-card").forEach((card) => {
        card.addEventListener("pointermove", (e) => {
          const r = card.getBoundingClientRect();
          const px = (e.clientX - r.left) / r.width;
          const py = (e.clientY - r.top) / r.height;
          card.style.setProperty("--rx", ((0.5 - py) * 4).toFixed(2) + "deg");
          card.style.setProperty("--ry", ((px - 0.5) * 4).toFixed(2) + "deg");
        });
        card.addEventListener("pointerleave", () => {
          card.style.setProperty("--rx", "0deg");
          card.style.setProperty("--ry", "0deg");
        });
      });
    },

    applyAll(prefix, data) {
      this.$$("[data-" + prefix + "]").forEach((el) => {
        const val = data[el.getAttribute("data-" + prefix)];
        if (val === undefined || val === null || val === "") return;
        const formatted =
          typeof val === "number" ? this.fmtNumber(val) : String(val);
        if (el.textContent.trim() !== formatted) {
          el.textContent = formatted;
          this.flash(el);
        }
      });
    },

    /* GitHub's daily tally, via a CORS-enabled mirror of it — the one activity
       feed dense enough to draw. Memoised per tab, and the block stays hidden
       rather than showing an empty frame if the feed is unreachable. */

    relWhen(p) {
      if (!p) return "recently";
      const days = Math.floor((Date.now() - new Date(p)) / 864e5);
      if (days < 7) return "this week";
      if (days < 31) return days + "d ago";
      const mo = Math.floor(days / 30.4);
      return mo < 12 ? mo + "mo ago" : Math.floor(mo / 12) + "y ago";
    },

    /* keep Tab focus inside an open dialog (shared by case-study and resume modals) */
    trapFocus(e, container) {
      if (e.key !== "Tab" || !container) return;
      const items = this.$$(
        "a[href], button:not([disabled]), [tabindex]:not([tabindex='-1'])",
        container,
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
    },

    /* which project cards actually used each skill — hovering a tag
       opens a popover whose entries jump straight to that card */

    extend(props) {
      Object.assign(this, props);
    },

    registerSection(name, initFn) {
      sectionInits.push({ name, initFn });
    },

    async loadSections() {
      const slots = Array.from(document.querySelectorAll("[data-include]"));
      const parser = new DOMParser();
      await Promise.all(
        slots.map(async (slot) => {
          const url = slot.getAttribute("data-include");
          const res = await fetch(url);
          if (!res.ok) throw new Error("Failed to load " + url + " (" + res.status + ")");
          const text = await res.text();
          const doc = parser.parseFromString(text, "text/html");
          /* strip any auto-reload <script> injected by dev servers like VS Code Live Server */
          doc.body.querySelectorAll("script").forEach((s) => s.remove());
          slot.outerHTML = doc.body.innerHTML;
        }),
      );
    },

    async init() {
      try {
        await this.loadSections();
      } catch (err) {
        console.error("[portfolio] section load failed:", err);
        const main = document.getElementById("main");
        if (main && !main.querySelector("section")) {
          main.innerHTML =
            '<div class="container" style="padding:80px 0;text-align:center">' +
            '<h2>Local server required</h2>' +
            '<p>Run <code>python -m http.server 8000</code> and open <code>http://localhost:8000</code> to load section files.</p>' +
            '</div>';
        }
        return;
      }
      this.initReveal();
      this.initTilt();
      this.initTip();
      for (const s of sectionInits) {
        try {
          s.initFn.call(this);
        } catch (err) {
          console.error("[portfolio] init failed for section:", s.name, err);
        }
      }
    },
  };

  window.App = App;

  window.addEventListener("DOMContentLoaded", () => {
    /* Wait until all deferred section scripts have registered before booting */
    App.init();
  });
})();
