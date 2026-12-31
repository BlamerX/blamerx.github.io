(function () {
  "use strict";
  const App = window.App;
  if (!App) return;

  App.extend({
    /* Embed the live Google Drive preview directly — Google Drive blocks
       cross-origin fetch() with Sec-Fetch-Mode: cors (403), so avoid doomed
       CORS fetches and render the live Drive /preview iframe cleanly with a
       safety timeout fallback so the loading veil never hangs. */
    RESUME_ID: "1sLPLNhHqkDzfMtl0Afeg8qD6gMEyFpLW",

    resumePreviewUrl() {
      return (
        "https://drive.google.com/file/d/" +
        this.RESUME_ID +
        "/preview"
      );
    },

    showResumeFallback(stage, pagesEl, fr, fb) {
      if (pagesEl) pagesEl.hidden = true;
      if (fr) fr.hidden = true;
      if (fb) fb.hidden = false;
      if (stage) {
        stage.classList.remove("is-pdfjs");
        stage.classList.add("resume-ready");
      }
    },

    openResumeIframe(stage, pagesEl, fr, fb) {
      if (pagesEl) pagesEl.hidden = true;
      if (fb) fb.hidden = true;
      if (stage) stage.classList.remove("is-pdfjs");
      if (!fr) return this.showResumeFallback(stage, pagesEl, fr, fb);
      const url = this.resumePreviewUrl();
      fr.hidden = false;
      clearTimeout(this._resumeTimer);
      this._resumeTimer = setTimeout(() => {
        if (stage && !stage.classList.contains("resume-ready")) {
          this.showResumeFallback(stage, pagesEl, fr, fb);
        }
      }, 6500);
      if (fr.getAttribute("data-src") !== url) {
        fr.setAttribute("data-src", url);
        fr.src = url;
      } else if (stage) {
        clearTimeout(this._resumeTimer);
        stage.classList.add("resume-ready");
      }
    },

    openResume() {
      const ov = this.$("#resumeOverlay");
      if (!ov) return;
      const fr = this.$("#resumeFrame"),
        stage = this.$(".resume-stage"),
        pagesEl = this.$("#resumePages"),
        fb = this.$("#resumeFallback");

      this._resumeTrigger = document.activeElement || this.$("#resumeBtn");
      ov.hidden = false;
      document.body.classList.add("resume-open");
      const close = this.$("#resumeClose");
      if (close) close.focus();

      if (stage) stage.classList.remove("resume-ready");
      this.openResumeIframe(stage, pagesEl, fr, fb);
    },

    closeResume() {
      const ov = this.$("#resumeOverlay");
      if (!ov || ov.hidden) return;
      clearTimeout(this._resumeTimer);
      ov.hidden = true;
      document.body.classList.remove("resume-open");
      const back = this._resumeTrigger;
      if (back && back.isConnected && back.focus) back.focus();
    },

    initResume() {
      const btn = this.$("#resumeBtn"),
        ov = this.$("#resumeOverlay");
      if (!btn || !ov) return;
      const fr = this.$("#resumeFrame");
      if (fr) {
        fr.addEventListener("load", () => {
          if (fr.getAttribute("src") === "about:blank") return;
          clearTimeout(this._resumeTimer);
          const stage = this.$(".resume-stage");
          if (stage) stage.classList.add("resume-ready");
        });
        fr.addEventListener("error", () => {
          clearTimeout(this._resumeTimer);
          this.showResumeFallback(
            this.$(".resume-stage"),
            this.$("#resumePages"),
            fr,
            this.$("#resumeFallback"),
          );
        });
      }
      btn.addEventListener("click", () => this.openResume());
      this.$("#resumeClose").addEventListener("click", () => this.closeResume());
      ov.addEventListener("click", (e) => {
        if (e.target === ov) this.closeResume();
      });
      document.addEventListener("keydown", (e) => {
        if (ov.hidden) return;
        if (e.key === "Escape") {
          this.closeResume();
          return;
        }
        /* keep Tab focus inside the résumé dialog */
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

  App.registerSection("resume", function () {
    this.initResume();
  });
})();
