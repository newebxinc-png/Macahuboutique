(function () {
  var M = window.MACAHU, B = M.biz, P = M.products, C = M.categories;
  var $ = function (s) { return document.querySelector(s); }, $$ = function (s) { return document.querySelectorAll(s); }, H = document.documentElement;
  var cop = function (n) { return "$" + n.toLocaleString("es-CO"); };
  var esc = function (s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); };
  var ld = function (k) { try { return JSON.parse(localStorage.getItem(k)) || {}; } catch (e) { return {}; } };
  var sv = function (k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} };
  var cart = ld("mb_cart"), fav = ld("mb_fav"), q = "", cat = "Todo", sort = "", mode = "cart";
  var reduce = window.matchMedia && matchMedia("(prefers-reduced-motion:reduce)").matches;
  var IC = { heart: '<path d="M12 20.5s-8-4.9-8-11A4.6 4.6 0 0 1 12 7a4.6 4.6 0 0 1 8 2.5c0 6.1-8 11-8 11z"/>', bag: '<path d="M6 8h12l-1 12H7zM9 8a3 3 0 0 1 6 0"/>', close: '<path d="M6 6l12 12M18 6L6 18"/>',
    sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2.5v2M12 19.5v2M2.5 12h2M19.5 12h2M5.3 5.3l1.4 1.4M17.3 17.3l1.4 1.4M5.3 18.7l1.4-1.4M17.3 6.7l1.4-1.4"/>', moon: '<path d="M20 14.5A8 8 0 0 1 9.5 4 8 8 0 1 0 20 14.5z"/>',
    search: '<circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/>', grid: '<rect x="4" y="4" width="7" height="7" rx="2"/><rect x="13" y="4" width="7" height="7" rx="2"/><rect x="4" y="13" width="7" height="7" rx="2"/><rect x="13" y="13" width="7" height="7" rx="2"/>',
    leaf: '<path d="M5 19c0-8 5-14 14-14 0 9-6 14-14 14z"/><path d="M5 19l8-8"/>', chat: '<path d="M4 5h16v11H9l-5 4z"/>', ask: '<circle cx="12" cy="12" r="9"/><path d="M9.5 9.5a2.5 2.5 0 1 1 3.5 2.3c-.7.4-1 .9-1 1.7M12 17h.01"/>',
    check: '<circle cx="12" cy="12" r="9"/><path d="M8 12.5l3 3 5-6"/>', medal: '<circle cx="12" cy="9" r="5"/><path d="M8.5 13.5L7 21l5-3 5 3-1.5-7.5"/>', gem: '<path d="M7 4h10l4 5-9 11L3 9z"/><path d="M3 9h18M10 4L8 9l4 11 4-11-2-5"/>',
    pin: '<path d="M12 21s-7-6-7-11a7 7 0 0 1 14 0c0 5-7 11-7 11z"/><circle cx="12" cy="10" r="2.5"/>', clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>', mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/>',
    ring: '<circle cx="12" cy="15" r="6"/><path d="M9.5 6.5L12 3l2.5 3.5L12 9z"/>', chain: '<path d="M10 14a4 4 0 0 0 5.500 0l3-3a4 4 0 0 0-5.600-5.600l-1 1"/><path d="M14 10a4 4 0 0 0-5.500 0l-3 3a4 4 0 0 0 5.600 5.600l1-1"/>', choker: '<path d="M4 7c2 9 14 9 16 0"/><circle cx="12" cy="15.500" r="1.800"/>',
    set: '<path d="M4 6c2 7 14 7 16 0"/><ellipse cx="12" cy="17" rx="7" ry="3"/>', pendant: '<path d="M12 3v4"/><path d="M12 7l5 5-5 9-5-9z"/>', hoop: '<path d="M12 2.500v3"/><circle cx="12" cy="13" r="7.500"/>', stud: '<circle cx="12" cy="12" r="3"/><circle cx="12" cy="12" r="8" stroke-dasharray="1.500 3.500"/>',
    anklet: '<path d="M7 3v8l-3 4 8 5 8-5-3-4V3"/>', bracelet: '<ellipse cx="12" cy="12" rx="9" ry="6"/><circle cx="12" cy="18" r="1.500"/>', bow: '<path d="M12 12L4 7v10zM12 12l8-5v10z"/>',
    eye: '<path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>', target: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1"/>', shield: '<path d="M12 3l8 3v6c0 5-3.500 8-8 9-4.500-1-8-4-8-9V6z"/>', users: '<circle cx="9" cy="8" r="3.500"/><path d="M2.500 20c0-3.500 3-6 6.500-6s6.500 2.500 6.500 6M16 5a3.500 3.500 0 0 1 0 6.500M18 14c2.500.7 3.500 3 3.500 6"/>', mountain: '<path d="M3 19l6-11 4 7 3-4 5 8z"/>', earcuff: '<path d="M16 4a6 6 0 0 0-8 5c0 3 2 4 2 7a3 3 0 0 0 5 2"/><path d="M13 9a2 2 0 0 1 2 2"/>' };
  var svg = function (n) { return '<svg viewBox="0 0 24 24">' + (IC[n] || "") + "</svg>"; };
  var CI = { Todo: "grid", Anillos: "ring", Cadenas: "chain", Choker: "choker", "Choker + Pulsera": "set", Juegos: "gem", Dijes: "pendant", Candongas: "hoop", Topos: "stud", Tobilleras: "anklet", Pulseras: "bracelet", Corbatines: "bow", "Ear Cuffs": "earcuff" };
  var HEART = svg("heart");
  function hyd() { $$("[data-ic]").forEach(function (e) { e.innerHTML = svg(e.dataset.ic); }); }
  var find = function (id) { return P.filter(function (p) { return p.id == id; })[0]; };
  var ids = function (o) { return Object.keys(o).map(find).filter(Boolean); };
  var save = function () { sv("mb_cart", cart); sv("mb_fav", fav); var n = 0; for (var k in cart) n += cart[k]; $("#bc").textContent = n || ""; $("#bf").textContent = Object.keys(fav).length || ""; };
  function toast(t) { var e = $("#toast"); e.textContent = t; e.classList.add("on"); clearTimeout(toast.t); toast.t = setTimeout(function () { e.classList.remove("on"); }, 2000); }
  function bump(el) { el.classList.remove("bump"); void el.offsetWidth; el.classList.add("bump"); }
  function fly(img, to) {
    if (!img || reduce) return bump(to);
    var a = img.getBoundingClientRect(), b = to.getBoundingClientRect(), el = document.createElement("div");
    el.className = "fly"; el.style.cssText = "left:" + a.left + "px;top:" + a.top + "px;width:" + a.width + "px;height:" + a.height + "px;background-image:url(" + (img.currentSrc || img.src) + ")";
    document.body.appendChild(el);
    var dx = b.left + b.width / 2 - (a.left + a.width / 2), dy = b.top + b.height / 2 - (a.top + a.height / 2);
    var an = el.animate([{ transform: "translate(0,0) scale(1)", opacity: 1 }, { transform: "translate(" + dx * .55 + "px," + (dy * .55 - 70) + "px) scale(.5)", opacity: .95, offset: .55 }, { transform: "translate(" + dx + "px," + dy + "px) scale(.05)", opacity: .25, borderRadius: "50%" }], { duration: 750, easing: "cubic-bezier(.5,0,.2,1)" });
    an.onfinish = function () { el.remove(); bump(to); };
  }
  function lab(b, n) { b.textContent = n ? "¿Añadir otro?" : (b.dataset.l || "Agregar"); b.classList.toggle("in", !!n); }
  function upd(id) {
    var n = cart[id] || 0;
    $$('.card[data-id="' + id + '"] .note').forEach(function (e) { e.textContent = n ? "✓ " + n + " en tu carrito" : ""; });
    $$('[data-add="' + id + '"]').forEach(function (b) { lab(b, n); });
  }
  function card(p, i) {
    var n = cart[p.id] || 0;
    return '<article class="card" data-id="' + p.id + '" style="--i:' + Math.min(i, 12) + '"><button class="heart' + (fav[p.id] ? " on" : "") + '" data-fav="' + p.id + '" aria-label="Favorito">' + HEART + '</button><button class="pic" data-view="' + p.id + '" aria-label="Ver ' + esc(p.name) + '"><img src="' + p.image + '" alt="' + esc(p.name) + '" loading="lazy" decoding="async"></button><div class="meta"><h3>' + esc(p.name) + '</h3><p class="price' + (p.price ? "" : " ask") + '">' + (p.price ? cop(p.price) : "Consultar precio") + '</p><p class="note">' + (n ? "✓ " + n + " en tu carrito" : "") + "</p>" + (p.price ? '<button class="btn' + (n ? " in" : "") + '" data-add="' + p.id + '" data-l="Agregar">' + (n ? "¿Añadir otro?" : "Agregar") : '<button class="btn" data-ask="' + p.id + '">Consultar') + "</button></div></article>";
  }
  function empty(t, d, b) { return '<div class="empty"><h3>' + t + "</h3><p>" + d + '</p><button class="btn" data-go>' + b + "</button></div>"; }
  var LIST = [], SHOWN = 0, STEP = 24;
  function more() { var chunk = LIST.slice(SHOWN, SHOWN + STEP); $("#grid").insertAdjacentHTML("beforeend", chunk.map(function (p, i) { return card(p, i); }).join("")); SHOWN += chunk.length; }
  function fill() { if ($('[data-v="catalogo"]').hidden || SHOWN >= LIST.length) return; if (SHOWN && $("#sentinel").getBoundingClientRect().top > window.innerHeight + 700) return; more(); setTimeout(fill, 30); }
  function render() {
    var l = P.filter(function (p) { return (cat == "Todo" || p.cat == cat) && (!q || (p.name + " " + p.sku + " " + p.cat).toLowerCase().indexOf(q) > -1); });
    if (sort) l.sort(function (a, b) { return sort == "asc" ? (a.price || 1e9) - (b.price || 1e9) : (b.price || 0) - (a.price || 0); });
    $("#cnt").textContent = cat == "Todo" ? "Todo el catálogo" : cat;
    LIST = l; SHOWN = 0; $("#grid").innerHTML = l.length ? "" : empty("Nada por aquí", q ? "No encontramos «" + esc(q) + "». Prueba con otra palabra o ve a todo el catálogo." : "Esta categoría aún no tiene piezas. Ve a todo el catálogo.", "Ver todo el catálogo");
    fill();
    $("#cf").innerHTML = ["Todo"].concat(C.map(function (c) { return c.id; })).map(function (c) { return '<button data-cat="' + esc(c) + '" class="' + (c == cat ? "on" : "") + '"><i class="i">' + svg(CI[c]) + "</i>" + esc(c) + "</button>"; }).join("");
  }
  function row(p, extra) { return '<div class="row"><img src="' + p.image + '" alt=""><div class="ri"><b>' + esc(p.name) + "</b><span>" + (p.price ? cop(p.price) : "Consultar precio") + "</span>" + extra + '</div><button class="rm" data-' + (mode == "cart" ? "rm" : "fav") + '="' + p.id + '">Quitar</button></div>'; }
  function draw() {
    var b = $("#pbody"), f = $("#pfoot"), it, t = 0;
    if (mode == "cart") {
      $("#ptitle").textContent = "Tu carrito"; it = ids(cart);
      if (!it.length) { b.innerHTML = empty("Nada por aquí", "Tu carrito está vacío. Ve al catálogo y añade las piezas que te gusten.", "Ver catálogo"); f.innerHTML = ""; return; }
      b.innerHTML = it.map(function (p) { t += p.price * cart[p.id]; return row(p, '<div class="qty"><button data-dec="' + p.id + '">−</button><span>' + cart[p.id] + '</span><button data-inc="' + p.id + '">+</button></div>'); }).join("");
      f.innerHTML = '<div class="tot"><span>Total</span><b>' + cop(t) + '</b></div><button class="btn big" data-send>Enviar pedido por WhatsApp</button><small>Solo envías lo que quieres comprar; el resto lo coordinamos en el chat.</small>';
    } else {
      $("#ptitle").textContent = "Favoritos"; it = ids(fav); f.innerHTML = "";
      b.innerHTML = it.length ? it.map(function (p) { var n = cart[p.id] || 0; return row(p, p.price ? '<button class="btn' + (n ? " in" : "") + '" data-add="' + p.id + '" data-l="Agregar al carrito">' + (n ? "¿Añadir otro?" : "Agregar al carrito") + "</button>" : '<button class="btn" data-ask="' + p.id + '">Consultar</button>'); }).join("") : empty("Nada por aquí", "Aún no tienes favoritos. Toca el corazón en cualquier pieza y aparecerá aquí. Ve al catálogo para añadir.", "Ver catálogo");
    }
  }
  function show(m) { mode = m; draw(); $("#panel").classList.add("on"); $("#ov").classList.add("on"); H.classList.add("lock"); }
  function closeAll() { ["#panel", "#ov", "#modal"].forEach(function (s) { $(s).classList.remove("on"); }); H.classList.remove("lock"); }
  function view(id) {
    var p = find(id), n = cart[id] || 0;
    $("#mbody").innerHTML = '<div class="mb"><img src="' + (p.big || p.image) + '" alt="' + esc(p.name) + '"><div class="mi"><small>' + esc(p.cat) + " · " + esc(p.sku) + "</small><h2>" + esc(p.name) + '</h2><span class="price">' + (p.price ? cop(p.price) : "Consultar precio") + "</span><p>" + esc(p.desc || "") + '</p><div class="acts">' + (p.price ? '<button class="btn' + (n ? " in" : "") + '" data-add="' + p.id + '" data-l="Agregar al carrito">' + (n ? "¿Añadir otro?" : "Agregar al carrito") + "</button>" : '<button class="btn" data-ask="' + p.id + '">Consultar por WhatsApp</button>') + '<button class="btn ghost" data-fav="' + p.id + '">' + (fav[p.id] ? "Quitar de favoritos" : "Guardar ♡") + "</button></div></div></div>";
    $("#modal").classList.add("on"); $("#ov").classList.add("on"); H.classList.add("lock");
  }
  var wa = function (t) { window.open("https://wa.me/" + B.whatsapp + "?text=" + encodeURIComponent(t), "_blank", "noopener"); };
  var V = ["catalogo", "como", "nosotros", "preguntas"];
  function route() {
    var h = location.hash.slice(1); if (V.indexOf(h) < 0) h = "catalogo";
    $$(".view").forEach(function (v) { v.hidden = v.dataset.v != h; });
    $$("#tabs a").forEach(function (a) { a.classList.toggle("on", a.getAttribute("href") == "#" + h); });
    window.scrollTo(0, 0); closeAll(); if (h == "catalogo") fill();
  }
  document.addEventListener("click", function (e) {
    var t = e.target.closest("button"); if (!t) return; var d = t.dataset, p, im, src = t.closest(".card,.mb,.row");
    im = src && src.querySelector("img");
    if (d.add) { cart[d.add] = Math.min(20, (cart[d.add] || 0) + 1); save(); upd(d.add); fly(im, $("#cbtn")); toast("Añadido al carrito · ¿Añadir otro?"); if ($("#panel").classList.contains("on")) draw(); }
    else if (d.ask) { p = find(d.ask); wa("Hola Macahu Boutique 👋 Quiero saber el precio de: " + p.name + " (" + p.sku + ")"); }
    else if (d.fav) { var on = !fav[d.fav]; if (on) fav[d.fav] = 1; else delete fav[d.fav]; save(); $$('.heart[data-fav="' + d.fav + '"]').forEach(function (x) { x.classList.toggle("on", on); if (on) { x.classList.remove("pop"); void x.offsetWidth; x.classList.add("pop"); } }); if (on) { fly(im, $("#hbtn")); toast("Guardado en favoritos"); } if ($("#modal").classList.contains("on")) { var m = $("#modal .mi .btn.ghost"); if (m) m.textContent = on ? "Quitar de favoritos" : "Guardar ♡"; } if ($("#panel").classList.contains("on") && mode == "fav") draw(); }
    else if (d.view) view(d.view);
    else if (d.cat) { cat = d.cat; render(); }
    else if (d.inc) { cart[d.inc] = Math.min(20, cart[d.inc] + 1); save(); upd(d.inc); draw(); }
    else if (d.dec) { if (--cart[d.dec] < 1) delete cart[d.dec]; save(); upd(d.dec); draw(); }
    else if (d.rm) { delete cart[d.rm]; save(); upd(d.rm); draw(); }
    else if (d.send !== undefined) { var it = ids(cart), tot = 0; wa("Hola Macahu Boutique 👋 Quiero pedir:\n" + it.map(function (p) { tot += p.price * cart[p.id]; return "• " + cart[p.id] + " × " + p.name + " (" + p.sku + ") — " + cop(p.price * cart[p.id]); }).join("\n") + "\n\nTotal: " + cop(tot)); }
    else if (d.go !== undefined) { q = ""; cat = "Todo"; $("#q").value = ""; render(); closeAll(); if (location.hash && location.hash != "#catalogo") location.hash = "#catalogo"; setTimeout(function () { $("#tb").scrollIntoView(); }, 60); }
    else if (d.close !== undefined) closeAll();
    else if (d.open) show(d.open);
    else if (d.theme !== undefined) { var th = H.dataset.theme == "dark" ? "light" : "dark"; H.dataset.theme = th; try { localStorage.setItem("mb_theme", th); } catch (e) {} }
  });
  $("#ov").addEventListener("click", closeAll);
  document.addEventListener("keydown", function (e) { if (e.key == "Escape") closeAll(); });
  $("#q").addEventListener("input", function (e) { q = e.target.value.trim().toLowerCase(); if (location.hash && location.hash != "#catalogo") location.hash = "#catalogo"; render(); });
  $("#sort").addEventListener("change", function (e) { sort = e.target.value; render(); });
  $("#mq").innerHTML = (function () { var s = C.map(function (c) { return "<span>" + esc(c.id) + "</span>"; }).join(""); return s + s; })();
  $("#wa").href = "https://wa.me/" + B.whatsapp; $("#wa span").textContent = B.whatsappLabel;
  $("#ml").href = "mailto:" + B.email; $("#ml span").textContent = B.email; $("#ad").textContent = B.address + ". " + B.city; $("#hr").textContent = B.hours;
  if ("IntersectionObserver" in window && !reduce) { var io = new IntersectionObserver(function (es) { es.forEach(function (x) { if (x.isIntersecting) { x.target.classList.add("in"); io.unobserve(x.target); } }); }, { threshold: .12 }); $$(".rv").forEach(function (x) { io.observe(x); }); } else $$(".rv").forEach(function (x) { x.classList.add("in"); });
  if ("IntersectionObserver" in window) new IntersectionObserver(function (e) { if (e[0].isIntersecting) fill(); }, { rootMargin: "700px" }).observe($("#sentinel")); else window.addEventListener("scroll", fill, { passive: true });
  window.addEventListener("hashchange", route); hyd(); save(); render(); route();
})();
