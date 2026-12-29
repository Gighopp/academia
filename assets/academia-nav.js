/* Menú común de la Academia Gighopp × Make It Exist.
   Para agregar una guía nueva: añade una línea a GUIAS (en orden) y listo:
   aparece en el menú de todas las páginas y en "Sigue con otra guía". */
(function () {
  var GUIAS = [
    { n: "01", slug: "verosimilitud", t: "Verosimilitud aplicada a la publicidad", d: "Las 10 leyes para que te crean." },
    { n: "02", slug: "cliente-personaje", t: "El cliente es el personaje", d: "Construye a tu cliente como un personaje de novela." },
    { n: "03", slug: "niveles", t: "Los 5 niveles de conciencia", d: "Qué decirle a tu cliente según lo que ya sabe." },
    { n: "04", slug: "deseos", t: "Lo que tu cliente de verdad desea", d: "Encuentra su deseo y escríbele la promesa exacta." }
  ];

  var path = location.pathname.replace(/\/index\.html$/, "/");
  var parts = path.split("/").filter(Boolean);
  var current = parts.length ? parts[parts.length - 1] : "";
  var inGuide = GUIAS.some(function (g) { return g.slug === current; });
  var root = inGuide || current === "gracias" ? "../" : "./";

  var css = "" +
    ".acnav{position:sticky;top:0;z-index:50;background:#0B0B0B;color:#F7E1A6;border-bottom:3px solid #FFB549;padding-top:env(safe-area-inset-top,0px)}" +
    ".acnav .in{max-width:1040px;margin:0 auto;padding:10px max(20px,env(safe-area-inset-right,0px)) 10px max(20px,env(safe-area-inset-left,0px));display:flex;align-items:center;justify-content:space-between;gap:12px}" +
    ".acnav a.home{font-family:Impact,'Anton','Arial Narrow Bold',sans-serif;text-transform:uppercase;font-size:20px;letter-spacing:.03em;color:#FFB549;text-decoration:none;line-height:1}" +
    ".acnav a.home span{color:#F7E1A6}" +
    ".acnav button{font-family:Impact,'Anton','Arial Narrow Bold',sans-serif;text-transform:uppercase;font-size:16px;letter-spacing:.04em;background:#F7E1A6;color:#0B0B0B;border:2px solid #F7E1A6;box-shadow:3px 3px 0 #FFB549;padding:7px 12px;cursor:pointer;display:flex;align-items:center;gap:8px;transition:transform .12s,box-shadow .12s}" +
    ".acnav button:hover,.acnav button:focus-visible,.acnav button[aria-expanded=true]{transform:translate(3px,3px);box-shadow:0 0 0 #FFB549;outline:none}" +
    ".acnav .panel{max-width:1040px;margin:0 auto;padding:4px max(20px,env(safe-area-inset-right,0px)) 18px max(20px,env(safe-area-inset-left,0px));display:grid;gap:0}" +
    ".acnav .panel a{display:grid;grid-template-columns:auto minmax(0,1fr);gap:4px 14px;align-items:baseline;padding:12px 4px;border-top:1px solid rgba(247,225,166,.18);color:#F7E1A6;text-decoration:none}" +
    ".acnav .panel a b{font-family:Impact,'Anton',sans-serif;font-weight:400;font-size:22px;color:#FFB549;grid-row:span 2}" +
    ".acnav .panel a strong{font-family:'Bricolage Grotesque','Arial Black',sans-serif;font-weight:800;font-size:18px;letter-spacing:-.02em;line-height:1.1}" +
    ".acnav .panel a small{font-family:Roboto,system-ui,sans-serif;font-size:13px;opacity:.7}" +
    ".acnav .panel a:hover,.acnav .panel a:focus-visible{background:#FFB549;color:#0B0B0B;outline:none}" +
    ".acnav .panel a:hover b,.acnav .panel a:focus-visible b{color:#0B0B0B}" +
    ".acnav .panel a.on{background:rgba(255,181,73,.14)}" +
    ".acnav .panel a.on small::after{content:' · Estás aquí';font-weight:700;color:#FFB549}" +
    ".acnav .panel .all{font-family:Roboto,system-ui,sans-serif;font-weight:700;font-size:13px;letter-spacing:.14em;text-transform:uppercase}" +
    ".acmore{background:#FFFDF7;color:#141210;padding-block:clamp(48px,7vw,88px)}" +
    ".acmore .in{max-width:1040px;margin:0 auto;padding-left:max(20px,env(safe-area-inset-left,0px));padding-right:max(20px,env(safe-area-inset-right,0px))}" +
    ".acmore h2{font-family:Impact,'Anton',sans-serif;font-weight:400;text-transform:uppercase;font-size:clamp(36px,6vw,64px);line-height:.95;margin:0 0 28px}" +
    ".acmore .g{display:grid;grid-template-columns:repeat(auto-fit,minmax(260px,1fr));gap:20px}" +
    ".acmore a{display:grid;gap:8px;align-content:start;background:#F7E1A6;color:#0B0B0B;border:3px solid #0B0B0B;box-shadow:6px 6px 0 #0B0B0B;padding:22px;text-decoration:none;margin-right:6px;transition:transform .12s,box-shadow .12s}" +
    ".acmore a:hover,.acmore a:focus-visible{transform:translate(6px,6px);box-shadow:0 0 0 #0B0B0B;outline:none}" +
    ".acmore a .k{font-family:Roboto,sans-serif;font-weight:700;font-size:12px;letter-spacing:.16em;text-transform:uppercase}" +
    ".acmore a strong{font-family:'Bricolage Grotesque','Arial Black',sans-serif;font-weight:800;font-size:24px;letter-spacing:-.03em;line-height:1.05}" +
    ".acmore a p{margin:0;font-family:Roboto,sans-serif;font-size:15px}" +
    ".acmore a .go{font-family:Impact,'Anton',sans-serif;text-transform:uppercase;font-size:18px}" +
    "@media (prefers-reduced-motion:reduce){.acnav button,.acmore a{transition:none}}";

  var st = document.createElement("style");
  st.textContent = css;
  document.head.appendChild(st);

  function el(tag, attrs, html) {
    var e = document.createElement(tag);
    for (var k in attrs) e.setAttribute(k, attrs[k]);
    if (html != null) e.innerHTML = html;
    return e;
  }

  // Barra superior
  var nav = el("nav", { "class": "acnav", "aria-label": "Academia" });
  var bar = el("div", { "class": "in" });
  bar.appendChild(el("a", { "class": "home", href: root }, "Academia <span>· Make It Exist</span>"));
  var btn = el("button", { type: "button", "aria-expanded": "false", "aria-controls": "acnav-panel" }, "Guías <span aria-hidden='true'>▾</span>");
  bar.appendChild(btn);
  nav.appendChild(bar);

  var panel = el("div", { "class": "panel", id: "acnav-panel", hidden: "" });
  GUIAS.forEach(function (g) {
    var a = el("a", { href: root + g.slug + "/" }, "<b>" + g.n + "</b><strong>" + g.t + "</strong><small>" + g.d + "</small>");
    if (g.slug === current) { a.className = "on"; a.setAttribute("aria-current", "page"); }
    panel.appendChild(a);
  });
  panel.appendChild(el("a", { "class": "all", href: root }, "<b>→</b><span>Ver todas en la Academia</span>"));
  nav.appendChild(panel);

  btn.addEventListener("click", function () {
    var open = panel.hidden;
    panel.hidden = !open;
    btn.setAttribute("aria-expanded", String(open));
  });
  document.addEventListener("click", function (e) {
    if (!panel.hidden && !nav.contains(e.target)) { panel.hidden = true; btn.setAttribute("aria-expanded", "false"); }
  });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && !panel.hidden) { panel.hidden = true; btn.setAttribute("aria-expanded", "false"); btn.focus(); }
  });

  document.body.insertBefore(nav, document.body.firstChild);

  // "Sigue con otra guía" al final de cada guía
  if (inGuide) {
    var others = GUIAS.filter(function (g) { return g.slug !== current; });
    if (others.length) {
      var more = el("section", { "class": "acmore", "aria-label": "Más guías" });
      var inn = el("div", { "class": "in" });
      inn.appendChild(el("h2", {}, "Sigue con otra guía"));
      var grid = el("div", { "class": "g" });
      others.forEach(function (g) {
        grid.appendChild(el("a", { href: root + g.slug + "/" }, "<span class='k'>Guía " + g.n + "</span><strong>" + g.t + "</strong><p>" + g.d + "</p><span class='go'>Leer →</span>"));
      });
      inn.appendChild(grid);
      more.appendChild(inn);
      var footer = document.querySelector("footer");
      if (footer) footer.parentNode.insertBefore(more, footer); else document.body.appendChild(more);
    }
  }
})();
