(function () {
  "use strict";
  const App = window.App;
  if (!App) return;

  App.registerSection("footer", function () {
    const y = this.$("#year");
    if (y) y.textContent = new Date().getFullYear();
  });
})();
