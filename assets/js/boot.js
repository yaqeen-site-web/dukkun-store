/* Paint theme + language before first paint (no flash of the wrong theme).
   Loaded synchronously from <head>, so it must stay tiny and dependency-free. */
(function () {
  try {
    var t = localStorage.getItem("dukkan:theme");
    if (!t) t = matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
    document.documentElement.dataset.theme = t;
    var pal = new URLSearchParams(location.search).get("palette");
    if (pal && ["saffron", "clay", "citrus"].indexOf(pal) >= 0) document.documentElement.dataset.palette = pal;
    var l = localStorage.getItem("dukkan:lang");
    if (l === "en") {
      document.documentElement.lang = "en";
      document.documentElement.dir = "ltr";
    }
  } catch (e) {}
})();
