(function () {
  var B = window.MACAHU.biz;
  document.querySelectorAll("[data-biz]").forEach(function (e) { var v = B[e.dataset.biz]; if (v != null) e.textContent = v; });
  var w = document.getElementById("wa"); if (w) w.href = "https://wa.me/" + B.whatsapp;
  var m = document.getElementById("ml"); if (m) m.href = "mailto:" + B.email;
  document.addEventListener("click", function (e) {
    if (!e.target.closest("button[data-theme]")) return;
    var h = document.documentElement, t = h.dataset.theme == "dark" ? "light" : "dark"; h.dataset.theme = t;
    try { localStorage.setItem("mb_theme", t); } catch (x) {}
  });
})();
