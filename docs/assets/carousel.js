// MyDoIt! screenshot carousel. Pauses on hover and focus; no auto-play with reduced motion.
(function () {
  document.querySelectorAll(".carousel").forEach(function (root) {
    var slides = root.querySelectorAll(".car-slide"), dots = root.querySelectorAll(".car-dot");
    var caption = root.querySelector(".car-caption"), n = slides.length, active = 0, paused = false;
    var mq = window.matchMedia ? window.matchMedia("(prefers-reduced-motion: reduce)") : null;
    function reduced() { return !!(mq && mq.matches); }
    function show(i) {
      active = (i + n) % n;
      var anim = reduced() ? "none" : "transform 0.6s ease, opacity 0.6s ease";
      slides.forEach(function (s, k) {
        var d = ((k - active + n + n / 2) % n) - n / 2, ad = Math.abs(d);
        var scale = Math.max(0.6, 1 - 0.14 * ad), op = ad === 0 ? 1 : ad === 1 ? 0.75 : ad === 2 ? 0.35 : 0;
        var stage = root.querySelector(".car-stage"), w = stage.clientWidth;
        var fit = Math.min(1, (w - 8) / 254), step = (w < 520 ? 200 : 230) * fit;
        stage.style.height = Math.round(480 * fit + 20) + "px";
        s.style.transformOrigin = "50% 0";
        s.style.transform = "translateX(" + d * step + "px) scale(" + scale * fit + ")";
        s.style.opacity = op; s.style.zIndex = 10 - ad; s.style.transition = anim;
        s.style.pointerEvents = op ? "auto" : "none"; s.style.cursor = ad ? "pointer" : "default";
        s.tabIndex = ad <= 1 ? 0 : -1;
        s.setAttribute("aria-hidden", ad > 1 ? "true" : "false");
      });
      dots.forEach(function (dt, k) {
        var sp = dt.firstChild;
        sp.style.width = k === active ? "22px" : "10px";
        sp.style.background = k === active ? "#1F4FC4" : "#C9C2AE";
        sp.style.transition = anim;
        if (k === active) dt.setAttribute("aria-current", "true"); else dt.removeAttribute("aria-current");
      });
      caption.textContent = slides[active].getAttribute("aria-label").replace(/^Show: /, "");
    }
    slides.forEach(function (s, k) { s.addEventListener("click", function () { show(k); }); });
    dots.forEach(function (d, k) { d.addEventListener("click", function () { show(k); }); });
    root.querySelector(".car-prev").addEventListener("click", function () { show(active - 1); });
    root.querySelector(".car-next").addEventListener("click", function () { show(active + 1); });
    root.addEventListener("mouseenter", function () { paused = true; });
    root.addEventListener("mouseleave", function () { paused = false; });
    root.addEventListener("focusin", function () { paused = true; });
    root.addEventListener("focusout", function () { paused = false; });
    window.addEventListener("resize", function () { show(active); });
    setInterval(function () { if (!paused && !reduced() && !document.hidden) show(active + 1); }, 3500);
    show(0);
  });
})();
