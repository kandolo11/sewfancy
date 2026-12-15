/* Sew Fancy: main script
   1 Config · 2 Links · 3 Menu · 4 Gallery + lightbox · 5 6 Showcase · 7 Reveal + nav highlight
   Edit CONFIG below to change links; nothing else needs touching. */
(function () {
  "use strict";

  /* 1. CONFIG ---------------------------------------------------------- */
  var CONFIG = {
    whatsappNumber: "260961899438",
    links: {
      instagram: "https://www.instagram.com/sewfancy_/",
      facebook: "https://web.facebook.com/SewFancy00",
      tiktok: "https://www.tiktok.com/@sewfancy_",
      measurementForm: "https://forms.gle/VL46FJUr4AjRJGfm6",
      mapLink: "https://maps.app.goo.gl/gLcyJgjZ2wFG3qhw8"
    },
    messages: {
      order: "Hello Sew Fancy, I would like to enquire about having a custom outfit made. Please assist me with the ordering process.",
      general: "Hello Sew Fancy, I would like to enquire about having a custom outfit made. Please assist me with the ordering process."
    }
  };

  var CATS = {
    "bridal": "Bridal gowns", "bridesmaids": "Bridesmaids’ dresses", "kitchen-party": "Kitchen party",
    "chilanga-mulilo": "Chilanga mulilo", "bubu": "Bubu designs", "ankara": "Ankara fashion",
    "matron": "Matron dresses", "graduation": "Graduation", "evening": "Evening wear", "custom": "Custom occasion wear"
  };

  /* [file, [categories], alt text, width, height] */
  var PHOTOS = [
    ["sf29", ["bridal"], "A bride in a white gown with a lace bodice, holding a white bouquet in a garden", 900, 1125],
    ["sf23", ["bridal", "bridesmaids"], "A bride in white with her bridesmaids in champagne gowns in a garden", 900, 1125],
    ["fb254", ["bridal"], "A bride in a white ball gown with off-shoulder lace sleeves, holding a bouquet on a lawn", 900, 1125],
    ["fb369", ["bridal"], "A bride in a full white satin ball gown with a lace bodice, holding a bouquet", 900, 1125],
    ["sf30", ["bridesmaids"], "Four bridesmaids in matching champagne satin gowns", 900, 1125],
    ["fb316", ["bridesmaids"], "Three bridesmaids in burgundy satin slip gowns", 900, 1120],
    ["fb364", ["bridesmaids"], "Bridesmaids in plum gowns with pink shawls walking down a church aisle", 900, 1125],
    ["sf12", ["kitchen-party"], "A guest in a coral off-shoulder puff dress at a kitchen party", 900, 1125],
    ["sf44", ["kitchen-party", "evening"], "A woman in a hot pink gown at a bridal shower", 900, 1125],
    ["sf37", ["chilanga-mulilo", "ankara"], "A guest in a fitted African print outfit at a chilanga mulilo", 900, 1125],
    ["sf38", ["chilanga-mulilo", "ankara"], "A guest in a floral print gown at a chilanga mulilo", 900, 1125],
    ["sf40", ["bubu", "custom"], "A woman in a colourful print kimono by the water", 900, 1125],
    ["fb417", ["bubu", "ankara"], "A woman in a red and yellow print short dress with batwing sleeves", 900, 1124],
    ["sf36", ["ankara"], "A woman in an African print mermaid gown holding flowers", 900, 1125],
    ["sf55", ["kitchen-party", "ankara"], "A woman in a black top and a long red and black print skirt, seated in a wicker chair at a kitchen party backdrop of pallets and flowers", 900, 1125],
    ["sf53", ["kitchen-party", "matron"], "A woman in a sky-blue ball gown with puffed sleeves, seated in a wicker chair in front of a wooden backdrop with woven baskets", 900, 1125],
    ["sf54", ["ankara", "matron"], "A woman in a red, maroon and white geometric print dress with brown satin sleeves, standing on a paved driveway", 900, 1125],
    ["sf09", ["matron", "evening"], "A woman in a teal gown with beaded lace sleeves", 641, 801],
    ["fb165", ["matron"], "A woman in a lilac satin dress and a silver fascinator hat", 900, 1125],
    ["sf31", ["graduation"], "A graduate in a black gown with a patterned sash", 900, 1124],
    ["fb138", ["graduation"], "A graduate in a lilac trouser suit holding her mortarboard against a brown backdrop", 900, 1125],
    ["sf08", ["evening"], "A woman in a wine-coloured satin gown with a high slit", 900, 1039],
    ["sf43", ["evening"], "A woman in an emerald satin gown with a feathered bodice on a red carpet", 900, 1125],
    ["fb389", ["evening"], "A woman in a navy sequin off-shoulder gown with a high slit by a fountain", 900, 1125],
    ["fb196", ["evening"], "A woman in a red lace gown holding a white and red feather fan", 900, 1125],
    ["sf15", ["custom"], "A woman in a short pink satin party dress with a full skirt", 900, 1125],
    ["sf51", ["evening", "custom"], "A woman in a black glitter corset dress with a full tulle skirt and long black gloves, seated on an orange leather sofa", 900, 1125],
    ["sf52", ["custom"], "A woman in a peach satin traditional dress with red and black stripes, a black fringed sash and a matching hat, smiling in a studio", 900, 1125],
    ["fb336", ["custom"], "A woman in a short orange tulle dress against a black backdrop", 900, 1125],
    ["fb204", ["matron"], "A woman in a yellow satin dress with gold lace detail and a yellow fascinator", 900, 1125]
  ];

  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var waUrl = function (text) { return "https://wa.me/" + CONFIG.whatsappNumber + "?text=" + encodeURIComponent(text); };

  /* 2. LINKS from CONFIG ------------------------------------------------ */
  $$("[data-wa]").forEach(function (a) { a.href = waUrl(CONFIG.messages[a.dataset.wa] || CONFIG.messages.general); });
  $$("[data-link]").forEach(function (a) {
    var url = CONFIG.links[a.dataset.link];
    if (url) { a.href = url; a.removeAttribute("aria-disabled"); }
    else if (a.getAttribute("aria-disabled")) { a.addEventListener("click", function (e) { e.preventDefault(); }); }
  });

  /* 3. Mobile menu ------------------------------------------------------ */
  var toggle = $(".menu-toggle"), menu = $("#mobile-menu");
  function setMenu(open) { menu.classList.toggle("open", open); toggle.setAttribute("aria-expanded", open); }
  toggle.addEventListener("click", function () { setMenu(!menu.classList.contains("open")); });
  $$("a", menu).forEach(function (a) { a.addEventListener("click", function () { setMenu(false); }); });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape" && menu.classList.contains("open")) { setMenu(false); toggle.focus(); } });

  /* 4. Gallery + lightbox ----------------------------------------------- */
  var grid = $("#masonry"), filtersEl = $("#filters"), live = $("#live");
  var tiles = PHOTOS.map(function (p, i) {
    var b = document.createElement("button");
    b.type = "button"; b.className = "tile reveal";
    b.setAttribute("aria-label", "Open photo: " + p[2]);
    b.innerHTML = '<img src="assets/images/' + p[0] + '.webp" width="' + p[3] + '" height="' + p[4] + '" loading="lazy" alt="">' +
      '<span class="cap"><small>' + CATS[p[1][0]] + '</small><span class="signature">made by fwebene</span></span>';
    b.addEventListener("click", function () { openLb(visible().indexOf(i)); });
    grid.appendChild(b);
    return b;
  });
  var current = "all", PAGE = 30, limit = PAGE;
  function visible() { var out = []; tiles.forEach(function (t, i) { if (!t.hidden) out.push(i); }); return out; }

  var chips = [["all", "All designs"]].concat(Object.keys(CATS).map(function (k) { return [k, CATS[k]]; }));
  chips.forEach(function (c) {
    var b = document.createElement("button");
    b.type = "button"; b.className = "chip"; b.textContent = c[1]; b.dataset.filter = c[0];
    b.setAttribute("aria-pressed", c[0] === "all");
    b.addEventListener("click", function () { setFilter(c[0]); });
    filtersEl.appendChild(b);
  });

  // The gallery shows 12 photos at a time, with a "Show more" button, to keep the page short.
  var moreWrap = document.createElement("div"), moreBtn = document.createElement("button");
  moreWrap.className = "more-wrap"; moreBtn.type = "button"; moreBtn.className = "btn btn-burgundy";
  moreWrap.appendChild(moreBtn); grid.parentNode.insertBefore(moreWrap, grid.nextSibling);
  moreBtn.addEventListener("click", function () { limit += PAGE; render(); });

  function render() {
    var n = 0, shown = 0;
    tiles.forEach(function (t, i) {
      var match = current === "all" || PHOTOS[i][1].indexOf(current) > -1;
      if (match) n++;
      var show = match && shown < limit;
      if (show) { shown++; t.classList.add("in"); }
      t.hidden = !show;
    });
    var rest = n - shown;
    moreWrap.hidden = rest <= 0;
    moreBtn.textContent = "Show " + Math.min(rest, PAGE) + " more designs";
    live.textContent = "Showing " + shown + " of " + n + (n === 1 ? " design" : " designs") + (current === "all" ? "" : " in " + CATS[current]) + ".";
  }

  function setFilter(key) {
    if (key !== "all" && !CATS[key]) key = "all";
    current = key; limit = PAGE;
    $$(".chip").forEach(function (c) { c.setAttribute("aria-pressed", c.dataset.filter === key); });
    render();
  }
  setFilter("all");
  $$(".card[data-filter]").forEach(function (c) { c.addEventListener("click", function () { setFilter(c.dataset.filter); }); });

  var lb = $("#lb"), lbImg = $("#lb-img"), lbCount = $("#lb-count");
  var list = [], pos = 0, lastFocus = null, tx = null;
  function showLb(i, animate) {
    pos = (i + list.length) % list.length;
    var p = PHOTOS[list[pos]];
    function apply() {
      lbImg.src = "assets/images/" + p[0] + ".webp"; lbImg.alt = p[2];
      lbCount.textContent = (pos + 1) + " of " + list.length;
      lbImg.classList.remove("swap");
    }
    if (animate) { lbImg.classList.add("swap"); setTimeout(apply, 180); } else apply();
  }
  function openLb(i) {
    list = visible(); lastFocus = document.activeElement;
    showLb(i, false);
    lb.classList.add("open"); lb.setAttribute("aria-hidden", "false"); document.body.classList.add("lb-open");
    $(".lb-close", lb).focus();
  }
  function closeLb() {
    lb.classList.remove("open"); lb.setAttribute("aria-hidden", "true"); document.body.classList.remove("lb-open");
    if (lastFocus) lastFocus.focus();
  }
  $(".lb-close", lb).addEventListener("click", closeLb);
  $(".lb-prev", lb).addEventListener("click", function () { showLb(pos - 1, true); });
  $(".lb-next", lb).addEventListener("click", function () { showLb(pos + 1, true); });
  lb.addEventListener("click", function (e) { if (e.target === lb || e.target.classList.contains("lb-stage")) closeLb(); });
  document.addEventListener("keydown", function (e) {
    if (!lb.classList.contains("open")) return;
    if (e.key === "Escape") closeLb();
    else if (e.key === "ArrowLeft") showLb(pos - 1, true);
    else if (e.key === "ArrowRight") showLb(pos + 1, true);
    else if (e.key === "Tab") {  // keep focus inside the viewer
      var f = $$(".lb-btn", lb), first = f[0], last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
  });
  lb.addEventListener("touchstart", function (e) { tx = e.changedTouches[0].clientX; }, { passive: true });
  lb.addEventListener("touchend", function (e) {
    if (tx === null) return; var dx = e.changedTouches[0].clientX - tx; tx = null;
    if (Math.abs(dx) > 50) showLb(pos + (dx < 0 ? 1 : -1), true);
  }, { passive: true });

  /* 6. Showcase strip --------------------------------------------------- */
  var strip = $("#strip");
  var picks = ["sf29", "sf08", "sf36", "sf30", "sf12", "sf09", "sf44", "sf51", "sf53", "sf43", "fb389", "fb254"];
  [0, 1].forEach(function (copy) {
    picks.forEach(function (n) {
      var fig = document.createElement("figure");
      if (copy) fig.setAttribute("aria-hidden", "true");
      var p = PHOTOS.filter(function (x) { return x[0] === n; })[0];
      fig.innerHTML = '<img src="assets/images/' + n + '.webp" width="' + p[3] + '" height="' + p[4] + '" alt="' + (copy ? "" : p[2]) + '">';
      strip.appendChild(fig);
    });
  });

  /* 7. Scroll reveal + active nav --------------------------------------- */
  // A plain position check, so a photo can never stay hidden (the earlier observer missed some).
  function revealCheck() {
    var h = window.innerHeight || document.documentElement.clientHeight;
    $$(".reveal:not(.in)").forEach(function (el) {
      if (el.hidden) return;
      var r = el.getBoundingClientRect();
      if (r.top < h * 0.92 && r.bottom > 0) el.classList.add("in");
    });
  }
  window.addEventListener("scroll", revealCheck, { passive: true });
  window.addEventListener("resize", revealCheck);
  window.addEventListener("load", revealCheck);
  window.addEventListener("hashchange", revealCheck);
  revealCheck();
  // Safety net: after a few seconds, show everything regardless.
  setTimeout(function () { $$(".reveal").forEach(function (el) { el.classList.add("in"); }); }, 6000);

  var navLinks = $$(".nav-pill a"), ids = navLinks.map(function (a) { return a.getAttribute("href").slice(1); });
  function spy() {
    var y = window.scrollY + 140, active = ids[0];
    ids.forEach(function (id) { var s = document.getElementById(id); if (s && s.offsetTop <= y) active = id; });
    // The designer, order, map, social sections belong to the nearest nav item above them
    var map = { designer: "story", order: "gallery", social: "contact" };
    var cur = ["home", "story", "designer", "collections", "gallery", "order", "contact", "social"], best = "home";
    cur.forEach(function (id) { var s = document.getElementById(id); if (s && s.offsetTop <= y) best = id; });
    var target = map[best] || best;
    navLinks.forEach(function (a) { var on = a.getAttribute("href") === "#" + target; a.classList.toggle("active", on); if (on) a.setAttribute("aria-current", "true"); else a.removeAttribute("aria-current"); });
  }
  window.addEventListener("scroll", spy, { passive: true }); spy();
})();
