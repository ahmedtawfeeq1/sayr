/* Pre-hydration theme boot — runs before React. Reads the saved theme
   from localStorage and sets <html data-theme=...> so there's no flash
   on first paint. Kept tiny so the blocking fetch is negligible. */
(function () {
  try {
    /* Migrate legacy "duniawadin-theme" key once if present */
    var legacy = localStorage.getItem("duniawadin-theme");
    if (legacy && !localStorage.getItem("sayr-theme")) {
      localStorage.setItem("sayr-theme", legacy);
      localStorage.removeItem("duniawadin-theme");
    }
    var t = localStorage.getItem("sayr-theme");
    if (t && t !== "official") document.documentElement.setAttribute("data-theme", t);
  } catch (e) {}
})();
