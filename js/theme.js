/*
 * Light / dark mode. Loaded in <head> so the saved theme applies before the page is drawn.
 * Until the learner picks one, the theme follows the device setting.
 */
(function () {
  const KEY = "hsmc.theme";
  const root = document.documentElement;
  const media = window.matchMedia ? window.matchMedia("(prefers-color-scheme: dark)") : null;

  function saved() {
    try { return localStorage.getItem(KEY); } catch (e) { return null; }
  }
  function current() {
    return saved() || (media && media.matches ? "dark" : "light");
  }
  function apply(theme) {
    root.setAttribute("data-theme", theme);
    const button = document.getElementById("theme-toggle");
    if (button) {
      const dark = theme === "dark";
      button.setAttribute("aria-pressed", String(dark));
      button.querySelector(".theme-label").textContent = dark ? "Light mode" : "Dark mode";
      button.title = dark ? "Switch to light mode" : "Switch to dark mode";
    }
  }

  apply(current());
  if (media && media.addEventListener) {
    media.addEventListener("change", () => { if (!saved()) apply(current()); });
  }

  document.addEventListener("DOMContentLoaded", () => {
    const nav = document.querySelector(".site-header nav");
    if (!nav) return;
    const button = document.createElement("button");
    button.type = "button";
    button.id = "theme-toggle";
    button.className = "theme-toggle";
    button.innerHTML = '<span class="knob" aria-hidden="true"></span><span class="theme-label"></span>';
    button.addEventListener("click", () => {
      const next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
      try { localStorage.setItem(KEY, next); } catch (e) { /* private mode: still switch for this page */ }
      apply(next);
    });
    const tools = document.createElement("div");
    tools.className = "header-tools";
    nav.replaceWith(tools);
    tools.append(nav, button);
    apply(current());
  });
})();
