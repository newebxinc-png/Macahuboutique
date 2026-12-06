(function () {
  "use strict";
  var D = window.MACAHU, B = D.biz, P = D.products || [];
  var $ = function (s) { return document.querySelector(s); };
  var reduce = matchMedia("(prefers-reduced-motion:reduce)").matches;
  var ICON = {
    Anillos: '<circle cx="32" cy="40" r="16"/><path d="M26 22l6-8 6 8-6 6z"/>',
    Juegos: '<path d="M12 12c0 22 10 32 20 32s20-10 20-32"/><circle cx="20" cy="52" r="3"/><circle cx="44" cy="52" r="3"/>',
    Choker: '<path d="M10 22c8 18 36 18 44 0"/><path d="M32 40v6"/><circle cx="32" cy="50" r="4"/>',
    Tobilleras: '<ellipse cx="32" cy="34" rx="20" ry="9"/><circle cx="32" cy="43" r="3"/><circle cx="18" cy="40" r="2"/><circle cx="46" cy="40" r="2"/>',
    Pulseras: '<ellipse cx="32" cy="32" rx="20" ry="14"/><ellipse cx="32" cy="32" rx="13" ry="8"/>',
    Simuladores: '<path d="M14 24l8-10h20l8 10-18 28z"/><path d="M14 24h36M26 24l6 28 6-28"/>'
  };
  var HEART = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 21s-8-5.2-8-11a4.5 4.5 0 018-2.8A4.5 4.5 0 0120 10c0 5.8-8 11-8 11z"/></svg>';
  var st = { cat: "Todo", sort: "nuevo", q: "", max: 0, favs: false };
  var cart = load("macahu_cart"), fav = load("macahu_fav");

  function load(k) { try { return JSON.parse(localStorage.getItem(k)) || {}; } catch (e) { return {}; } }
  function save(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  function cop(n) { return "$" + Number(n).toLocaleString("es-CO"); }
  function icon(c) { return '<svg class="ji" viewBox="0 0 64 64" aria-hidden="true">' + (ICON[c] || ICON.Anillos) + "</svg>"; }
  function cat(id) { return D.categories.filter(function (c) { return c.id === id; })[0] || D.categories[0]; }
  function cs(c) { return "--a:" + c.a + ";--b:" + c.b; }
  function find(id) { return P.filter(function (p) { return String(p.id) === String(id); })[0]; }
  function vis(p) { return p.image ? '<img src="' + esc(p.image) + '" alt="' + esc(p.name) + '" loading="lazy">' : icon(p.cat); }
  function count(o) { return Object.keys(o).length; }
  function toast(m) { var t = $("#toast"); t.textContent = m; t.classList.add("on"); clearTimeout(toast.t); toast.t = setTimeout(function () { t.classList.remove("on"); }, 2000); }

  /* ---------- categorías ---------- */
  function renderCats() {
    $("#cats").innerHTML = D.categories.map(function (c, i) {
      var n = P.filter(function (p) { return p.cat === c.id; }).length;
      return '<button class="cat" style="' + cs(c) + ';--d:' + i * .07 + 's" data-cat="' + c.id + '">' + icon(c.id) + "<span>" + c.id +
        "</span><small>" + (n ? n + (n === 1 ? " pieza" : " piezas") : "Próximamente") + "</small></button>";
    }).join("");
    $("#chips").innerHTML = ["Todo"].concat(D.categories.map(function (c) { return c.id; })).map(function (c) {
      return '<button class="chip" data-chip="' + c + '" aria-pressed="' + (c === st.cat) + '">' + c + "</button>";
    }).join("");
  }

  /* ---------- catálogo ---------- */
  function card(p, i) {
    var c = cat(p.cat), off = p.oldPrice && p.oldPrice > p.price ? Math.round((1 - p.price / p.oldPrice) * 100) : 0;
    return '<article class="card" style="--d:' + Math.min(i, 8) * .06 + 's"><div style="position:relative"><button class="pic" style="' + cs(c) + '" data-view="' + p.id + '" aria-label="Ver ' + esc(p.name) + '">' + vis(p) +
      (p.soldOut ? '<span class="tag">Agotado</span>' : p.tag ? '<span class="tag">' + esc(p.tag) + "</span>" : "") +
      (off ? '<span class="tag off">-' + off + "%</span>" : "") + '</button><button class="fav ' + (fav[p.id] ? "on" : "") + '" data-fav="' + p.id + '" aria-label="Guardar en favoritos" aria-pressed="' + !!fav[p.id] + '">' + HEART + '</button></div>' +
      '<div class="info"><h3>' + esc(p.name) + "</h3><small>" + esc(p.cat) + '</small><div class="row"><span class="price">' + cop(p.price) +
      (off ? "<s>" + cop(p.oldPrice) + "</s>" : "") + '</span><button class="add" data-add="' + p.id + '"' + (p.soldOut ? " disabled" : "") + ">" + (p.soldOut ? "Agotado" : "Agregar") + "</button></div></div></article>";
  }
  function renderGrid() {
    var has = P.length > 0;
    $("#empty").hidden = has; $("#shopTools").hidden = !has; $("#grid").hidden = !has; $("#meta").hidden = !has;
    if (!has) return;
    var q = st.q.trim().toLowerCase();
    var list = P.filter(function (p) {
      return (st.cat === "Todo" || p.cat === st.cat) && p.price <= st.max && (!st.favs || fav[p.id]) &&
        (!q || (p.name + " " + p.cat + " " + (p.desc || "")).toLowerCase().indexOf(q) > -1);
    });
    if (st.sort === "menor") list.sort(function (a, b) { return a.price - b.price; });
    if (st.sort === "mayor") list.sort(function (a, b) { return b.price - a.price; });
    $("#grid").innerHTML = list.map(card).join("") ||
      '<p class="meta" style="grid-column:1/-1;text-align:center;padding:40px 0">No encontramos joyas con esos filtros. Prueba con otra categoría o busca otra palabra.</p>';
    $("#meta").textContent = list.length + (list.length === 1 ? " pieza" : " piezas") + (st.favs ? " en tus favoritos" : "");
    document.querySelectorAll(".chip").forEach(function (b) { b.setAttribute("aria-pressed", b.dataset.chip === st.cat); });
    tilt();
  }
  function setupFilters() {
    if (!P.length) return;
    var mx = Math.max.apply(null, P.map(function (p) { return p.price; }));
    var r = $("#rng"); r.max = mx; r.min = Math.min.apply(null, P.map(function (p) { return p.price; })); r.value = mx; st.max = mx; $("#rngv").textContent = cop(mx);
    r.oninput = function () { st.max = +r.value; $("#rngv").textContent = cop(st.max); renderGrid(); };
  }

  /* ---------- inclinación 3D en tarjetas ---------- */
  function tilt() {
    if (reduce || !matchMedia("(hover:hover)").matches) return;
    document.querySelectorAll(".card").forEach(function (c) {
      c.onpointermove = function (e) {
        var r = c.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
        c.style.setProperty("--ry", x * 7 + "deg"); c.style.setProperty("--rx", -y * 7 + "deg");
      };
      c.onpointerleave = function () { c.style.setProperty("--ry", "0deg"); c.style.setProperty("--rx", "0deg"); };
    });
  }

  /* ---------- vista rápida ---------- */
  var lastFocus;
  function overlay(on, el) {
    $("#veil").classList.toggle("on", on);
    el.classList.toggle("on", on); el.setAttribute("aria-hidden", !on);
    document.body.style.overflow = on ? "hidden" : "";
    if (on) { lastFocus = document.activeElement; var f = el.querySelector("button"); f && f.focus(); } else if (lastFocus) lastFocus.focus();
  }
  function closeAll() { ["#drawer", "#modal"].forEach(function (s) { var e = $(s); if (e.classList.contains("on")) overlay(false, e); }); }
  function view(id) {
    var p = find(id); if (!p) return;
    $("#mBody").innerHTML = '<button class="mx" data-close aria-label="Cerrar">×</button><div class="pic" style="' + cs(cat(p.cat)) + '">' + vis(p) + '</div><div class="mi"><small>' + esc(p.cat) +
      "</small><h2>" + esc(p.name) + '</h2><span class="price">' + cop(p.price) + (p.oldPrice > p.price ? "<s>" + cop(p.oldPrice) + "</s>" : "") + "</span><p>" +
      esc(p.desc || "Pregúntanos por materiales, medidas y disponibilidad. Te respondemos por WhatsApp.") + '</p><div style="margin-top:auto;display:grid;gap:10px"><button class="btn btn-p" data-add="' + p.id + '"' + (p.soldOut ? " disabled" : "") + ">" +
      (p.soldOut ? "Agotado" : "Agregar al carrito") + '</button><a class="btn btn-o" style="color:var(--purple);box-shadow:inset 0 0 0 1.5px var(--line)" target="_blank" rel="noopener" href="https://wa.me/' + B.whatsapp + "?text=" +
      encodeURIComponent("Hola Macahu Boutique, quiero información sobre: " + p.name) + '">Preguntar por WhatsApp</a></div></div>';
    overlay(true, $("#modal"));
  }

  /* ---------- carrito ---------- */
  function totals() {
    var ids = Object.keys(cart).filter(find), n = 0, t = 0;
    ids.forEach(function (i) { n += cart[i]; t += cart[i] * find(i).price; });
    return { ids: ids, n: n, t: t };
  }
  function renderCart() {
    var T = totals();
    $("#items").innerHTML = T.ids.length ? T.ids.map(function (i) {
      var p = find(i);
      return '<div class="it"><div class="t" style="' + cs(cat(p.cat)) + '">' + vis(p) + '</div><div class="n">' + esc(p.name) + "<br><small>" + cop(p.price) +
        '</small></div><div class="qty"><button data-dec="' + i + '" aria-label="Quitar uno">−</button>' + cart[i] + '<button data-inc="' + i + '" aria-label="Agregar uno">+</button></div></div>';
    }).join("") : '<p class="cempty">Tu carrito está vacío.<br>Cuando agregues joyas aparecerán aquí.</p>';
    $("#chk").hidden = !T.ids.length;
    $("#count").textContent = T.n; $("#count").hidden = !T.n;
    $("#cTotal").textContent = cop(T.t);
    $("#favCount").textContent = count(fav); $("#favCount").hidden = !count(fav);
    $("#favBtn").classList.toggle("on", st.favs);
    save("macahu_cart", cart); save("macahu_fav", fav);
  }
  function bad(el, on) { el.classList.toggle("err", on); el.nextElementSibling && el.nextElementSibling.classList.contains("erm") && (el.nextElementSibling.textContent = on ? "Este dato es necesario." : ""); }
  function send() {
    var T = totals(); if (!T.ids.length) return;
    var f = { n: $("#cName"), c: $("#cCity"), a: $("#cAddr"), t: $("#cTerms") }, ok = true, first;
    ["n", "c", "a"].forEach(function (k) { var e = !f[k].value.trim(); bad(f[k], e); if (e) { ok = false; first = first || f[k]; } });
    if (!f.t.checked) { ok = false; first = first || f.t; toast("Debes aceptar los términos y la política de privacidad."); }
    if (!ok) { first.focus(); return; }
    var m = "Hola " + B.name + ", quiero hacer este pedido:\n\n";
    T.ids.forEach(function (i) { var p = find(i); m += "• " + cart[i] + " x " + p.name + " (" + cop(cart[i] * p.price) + ")\n"; });
    m += "\nTotal productos: " + cop(T.t) + "\n(El envío se confirma por este chat)\n\nNombre: " + f.n.value.trim() + "\nCiudad: " + f.c.value.trim() + "\nDirección: " + f.a.value.trim() +
      "\nForma de pago: " + $("#cPay").value + "\nEmpaque de regalo: " + ($("#cGift").checked ? "Sí. Mensaje: " + ($("#cGiftMsg").value.trim() || "sin mensaje") : "No");
    if ($("#cNote").value.trim()) m += "\nNotas: " + $("#cNote").value.trim();
    m += "\n\nAcepto los términos y condiciones y la política de privacidad.";
    window.open("https://wa.me/" + B.whatsapp + "?text=" + encodeURIComponent(m), "_blank", "noopener");
    toast("Abrimos WhatsApp para enviar tu pedido");
  }

  /* ---------- destellos del hero ---------- */
  function sparkles() {
    var cv = $("#spark"); if (!cv || reduce) return;
    var x = cv.getContext("2d"), W, H, ps = [], on = true, dpr = Math.min(devicePixelRatio || 1, 2);
    function size() { W = cv.clientWidth; H = cv.clientHeight; cv.width = W * dpr; cv.height = H * dpr; x.setTransform(dpr, 0, 0, dpr, 0, 0); }
    size(); addEventListener("resize", size);
    for (var i = 0; i < 46; i++) ps.push({ x: Math.random(), y: Math.random(), s: 2 + Math.random() * 5, p: Math.random() * 6.28, v: .4 + Math.random() * 1.2, g: Math.random() > .5 });
    function star(cx, cy, r) { x.beginPath(); x.moveTo(cx, cy - r); x.quadraticCurveTo(cx, cy, cx + r, cy); x.quadraticCurveTo(cx, cy, cx, cy + r); x.quadraticCurveTo(cx, cy, cx - r, cy); x.quadraticCurveTo(cx, cy, cx, cy - r); x.fill(); }
    (function loop(t) {
      if (on) {
        x.clearRect(0, 0, W, H);
        ps.forEach(function (p) {
          var a = (Math.sin(t / 900 * p.v + p.p) + 1) / 2;
          x.globalAlpha = a * .85; x.fillStyle = p.g ? "#C9A86A" : "#FFFFFF";
          star(p.x * W, p.y * H - (t / 60 * p.v * .15) % 30, p.s * (.6 + a * .6));
        });
      }
      requestAnimationFrame(loop);
    })(0);
    new IntersectionObserver(function (e) { on = e[0].isIntersecting; }).observe(cv);
  }

  /* ---------- eventos ---------- */
  document.addEventListener("click", function (e) {
    if (e.target.id === "modal") closeAll();
    var b = e.target.closest("button,a"); if (!b) return; var d = b.dataset;
    if (d.cat) { st.cat = d.cat; st.favs = false; renderGrid(); renderCart(); $("#tienda").scrollIntoView(); }
    if (d.chip) { st.cat = d.chip; renderGrid(); }
    if (d.view) view(d.view);
    if (d.fav) { if (fav[d.fav]) delete fav[d.fav]; else { fav[d.fav] = 1; toast("Guardado en favoritos"); } renderCart(); if (st.favs) renderGrid(); else { b.classList.toggle("on", !!fav[d.fav]); b.setAttribute("aria-pressed", !!fav[d.fav]); } }
    if (d.add) { var p = find(d.add); if (p && !p.soldOut) { cart[d.add] = (cart[d.add] || 0) + 1; renderCart(); toast(p.name + " agregado al carrito"); } }
    if (d.inc) { cart[d.inc]++; renderCart(); }
    if (d.dec) { if (--cart[d.dec] < 1) delete cart[d.dec]; renderCart(); }
    if (d.close !== undefined) closeAll();
  });
  $("#openCart").onclick = function () { overlay(true, $("#drawer")); };
  $("#closeCart").onclick = $("#veil").onclick = closeAll;
  $("#clear").onclick = function () { cart = {}; renderCart(); };
  $("#send").onclick = send;
  $("#cGift").onchange = function () { $("#cGiftMsg").hidden = !this.checked; };
  $("#favBtn").onclick = function () {
    if (!P.length) { toast("Aún no hay productos para guardar"); return; }
    st.favs = !st.favs; renderGrid(); renderCart(); $("#tienda").scrollIntoView();
    if (st.favs && !count(fav)) toast("Toca el corazón de una joya para guardarla");
  };
  $("#q").oninput = function () { st.q = this.value; renderGrid(); };
  $("#sort").onchange = function () { st.sort = this.value; renderGrid(); };
  document.addEventListener("keydown", function (e) { if (e.key === "Escape") closeAll(); });
  ["#cName", "#cCity", "#cAddr"].forEach(function (s) { $(s).oninput = function () { bad(this, false); }; });

  $("#cPay").innerHTML = D.payments.map(function (p) { return "<option>" + esc(p) + "</option>"; }).join("");
  renderCats(); setupFilters(); renderGrid(); renderCart(); sparkles();
})();
