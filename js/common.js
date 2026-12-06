(function () {
  "use strict";
  var D = window.MACAHU, B = D.biz, $ = function (s) { return document.querySelector(s); };
  var doc = document.documentElement, reduce = matchMedia("(prefers-reduced-motion:reduce)").matches;

  /* tema claro / oscuro */
  var saved = null; try { saved = localStorage.getItem("macahu_theme"); } catch (e) {}
  doc.dataset.theme = saved || "light";
  var tb = $("#theme");
  if (tb) tb.onclick = function () {
    doc.dataset.theme = doc.dataset.theme === "dark" ? "light" : "dark";
    try { localStorage.setItem("macahu_theme", doc.dataset.theme); } catch (e) {}
  };

  /* datos del negocio en toda la web */
  document.querySelectorAll("[data-biz]").forEach(function (el) {
    var v = B[el.dataset.biz] || ""; el.textContent = v;
    if (v.charAt(0) === "[") el.classList.add("pending");
  });
  document.querySelectorAll("[data-wa]").forEach(function (a) {
    a.href = "https://wa.me/" + B.whatsapp + "?text=" + encodeURIComponent(a.dataset.wa || "Hola Macahu Boutique, quisiera más información.");
  });
  document.querySelectorAll("[data-ig]").forEach(function (a) { a.href = "https://instagram.com/" + B.instagram; });
  document.querySelectorAll("[data-year]").forEach(function (a) { a.textContent = new Date().getFullYear(); });

  /* preloader (una vez por sesión) */
  var pre = $("#pre");
  if (pre) {
    var seen = false; try { seen = sessionStorage.getItem("macahu_pre"); sessionStorage.setItem("macahu_pre", "1"); } catch (e) {}
    if (seen || reduce) pre.remove();
    else setTimeout(function () { pre.classList.add("out"); setTimeout(function () { pre.remove(); }, 700); }, 1700);
  }

  /* menú móvil */
  var bg = $("#burger"), nav = $("#nav");
  if (bg) {
    bg.onclick = function () { var o = nav.classList.toggle("open"); bg.setAttribute("aria-expanded", o); };
    nav.addEventListener("click", function (e) { if (e.target.tagName === "A") { nav.classList.remove("open"); bg.setAttribute("aria-expanded", "false"); } });
  }

  /* scroll: barra de progreso, header, volver arriba, parallax */
  var bar = $("#prog"), top = $(".top"), up = $("#up"), mark = $(".hero .mark"), tick = false;
  function onScroll() {
    var y = scrollY, h = doc.scrollHeight - innerHeight;
    if (bar) bar.style.width = (h > 0 ? y / h * 100 : 0) + "%";
    if (top) top.classList.toggle("sc", y > 10);
    if (up) up.classList.toggle("on", y > 700);
    tick = false;
  }
  addEventListener("scroll", function () { if (!tick) { tick = true; requestAnimationFrame(onScroll); } }, { passive: true });
  if (up) up.onclick = function () { scrollTo({ top: 0 }); };
  onScroll();

  /* animaciones al hacer scroll */
  var rv = document.querySelectorAll(".rv");
  if ("IntersectionObserver" in window && !reduce) {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } });
    }, { threshold: .12 });
    rv.forEach(function (el) { io.observe(el); });
  } else rv.forEach(function (el) { el.classList.add("in"); });

  /* índice automático en páginas legales */
  var toc = $("#toc"), hs = document.querySelectorAll(".doc h2");
  if (toc && hs.length) {
    toc.innerHTML = Array.prototype.map.call(hs, function (h, i) {
      h.id = h.id || "s" + (i + 1); return '<a href="#' + h.id + '">' + h.textContent + "</a>";
    }).join("");
    var links = toc.querySelectorAll("a");
    var so = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        if (e.isIntersecting) links.forEach(function (l) { l.classList.toggle("on", l.getAttribute("href") === "#" + e.target.id); });
      });
    }, { rootMargin: "-20% 0px -70% 0px" });
    hs.forEach(function (h) { so.observe(h); });
  }

  /* aviso de cookies / almacenamiento local */
  var ck = $("#ck"), choice = null; try { choice = localStorage.getItem("macahu_ck"); } catch (e) {}
  if (ck && !choice) {
    setTimeout(function () { ck.classList.add("on"); document.body.classList.add("ckon"); }, 1800);
    ck.addEventListener("click", function (e) {
      var v = e.target.dataset.ck; if (!v) return;
      try { localStorage.setItem("macahu_ck", v); } catch (x) {}
      ck.classList.remove("on"); document.body.classList.remove("ckon");
    });
  }

  /* 404: hojas cayendo */
  var lf = $("#leaves");
  if (lf && !reduce) for (var i = 0; i < 14; i++) {
    var s = document.createElement("span"); s.className = "leaf";
    s.style.cssText = "left:" + Math.random() * 100 + "%;animation-duration:" + (7 + Math.random() * 8) + "s;animation-delay:-" + Math.random() * 10 + "s;opacity:" + (.3 + Math.random() * .5);
    lf.appendChild(s);
  }
})();
