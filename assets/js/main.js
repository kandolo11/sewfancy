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
      mapLink: "https://maps.app.goo.gl/MzFc4DXEChp87eCW7"
    },
    messages: {
      order: "Thank you for contacting Sew Fancy! Please let us know how we can help you by sending the following details:\n\n1. A picture or description of the design you would like.\n\n2. If the quotation should include materials or labour only.\n\n3. The due date.\n\nPlease note that our prices vary depending on the design you would like as well as the time frame.\n\nIn case we take long to respond, call us on +260 961 899 438.\n\nThank you 🙏🏿",
      general: "Thank you for contacting Sew Fancy! Please let us know how we can help you by sending the following details:\n\n1. A picture or description of the design you would like.\n\n2. If the quotation should include materials or labour only.\n\n3. The due date.\n\nPlease note that our prices vary depending on the design you would like as well as the time frame.\n\nIn case we take long to respond, call us on +260 961 899 438.\n\nThank you 🙏🏿"
    }
  };

  var CATS = {
    "bridal": "Bridal gowns", "bridesmaids": "Bridesmaids’ dresses", "kitchen-party": "Kitchen party",
    "chilanga-mulilo": "Chilanga mulilo", "bubu": "Bubu designs", "ankara": "Ankara fashion",
    "matron": "Matron dresses", "graduation": "Graduation", "evening": "Evening wear", "custom": "Custom occasion wear"
  };

  /* [file, [categories], alt text, width, height] */
  var PHOTOS = [
    ["gl03", ["bridal"], "A bride in a white ball gown with a very long ruffled train and a sheer cape, wearing a crown in a garden", 900, 600],
    ["gl21", ["custom"], "A woman in a white gown with red stripes and a tall woven headpiece, walking a red carpet among guests", 719, 897],
    ["gl07", ["evening"], "A woman in a black lace corset gown with a high slit and lace gloves, resting her arm on a white pillar", 864, 1080],
    ["sf36", ["ankara"], "A woman in an African print mermaid gown holding flowers", 900, 1125],
    ["gl12", ["matron", "custom"], "A woman in a red traditional gown with patterned panels and puffed sleeves, dancing at a celebration", 854, 1280],
    ["sf51", ["evening", "custom"], "A woman in a black glitter corset dress with a full tulle skirt and long black gloves, seated on an orange leather sofa", 900, 1125],
    ["sf53", ["kitchen-party", "matron"], "A woman in a sky-blue ball gown with puffed sleeves, seated in a wicker chair in front of a wooden backdrop with woven baskets", 900, 1125],
    ["gl10", ["chilanga-mulilo", "ankara"], "A woman in a blue and purple African print gown and white apron, posing at a Chilanga Mulilo display with baskets and signs", 900, 600],
    ["gl16", ["evening", "custom"], "A woman in a short bright pink tulle dress with large ruffled sleeves, a beaded bodice and a long sheer train", 900, 1239],
    ["gl17", ["custom"], "A woman in a lilac trouser suit and white shirt, leaning on a white plinth in a studio", 900, 1125],
    ["gl18", ["bridal"], "A black and white photo of a bride in a fitted strapless satin gown, standing by a window between curtains", 900, 900],
    ["hero", ["custom"], "A woman in a white Sew Fancy gown with red stripes, a red mesh bodice and a tall woven headpiece, smiling among guests in patterned outfits", 577, 719],
    ["gl19", ["chilanga-mulilo", "ankara"], "A woman in a royal blue mermaid gown with a long train edged in blue print ruffles and a matching headwrap", 900, 1127],
    ["gl20", ["kitchen-party", "ankara"], "A woman in an orange, red and grey print mermaid gown with a beaded bodice, in front of a backdrop of woven baskets and flowers", 900, 1125],
    ["gl11", ["bridal"], "A bride in a white tulle ball gown with a lace bodice and a silver crown, seated by a window", 854, 1280],
    ["gl22", ["ankara"], "A woman in a one-shoulder leaf print mermaid gown, holding a white wrapped parcel beside a road", 900, 1125],
    ["gl23", ["custom"], "A little girl in a teal satin and tulle party dress and a birthday tiara, with balloons and a gold number three", 900, 1123],
    ["gl15", ["ankara", "custom"], "A woman in an orange and black print mermaid gown standing beside a man in a black outfit with matching print trim", 720, 1080],
    ["sf23", ["bridal", "bridesmaids"], "A bride in white with her bridesmaids in champagne gowns in a garden", 900, 1125],
    ["gl09", ["matron", "custom"], "A woman in a long black lace dress with a black satin cape, standing on a white podium", 864, 1080],
    ["sf52", ["custom"], "A woman in a peach satin traditional dress with red and black stripes, a black fringed sash and a matching hat, smiling in a studio", 900, 1125],
    ["gl08", ["evening", "custom"], "Two women holding hands, one in a black lace corset gown and one in a short black dress with lace sleeves", 864, 1080],
    ["sf08", ["evening"], "A woman in a wine-coloured satin gown with a high slit", 900, 1039],
    ["gl06", ["ankara", "custom"], "A woman in a cream and purple print two-piece with bow details and puffed off-shoulder sleeves", 900, 1200],
    ["sf09", ["matron", "evening"], "A woman in a teal gown with beaded lace sleeves", 641, 801],
    ["gl13", ["custom", "kitchen-party"], "Two women in traditional outfits, one in a white and red gown with a woven hat, one in a short red print dress", 854, 1280],
    ["sf31", ["graduation"], "A graduate in a black gown with a patterned sash", 900, 1124],
    ["sf30", ["bridesmaids"], "Four bridesmaids in matching champagne satin gowns", 900, 1125],
    ["fb336", ["custom"], "A woman in a short orange tulle dress against a black backdrop", 900, 1125],
    ["gl14", ["chilanga-mulilo", "ankara"], "A woman in a purple and gold print mermaid gown with a lilac tulle skirt and feather detail, posing at a Chilanga Mulilo display", 1200, 801],
    ["gl04", ["ankara", "custom"], "A woman in a royal blue and African print dress with sheer sleeves, a ruffled tulle skirt and a matching head wrap", 900, 1200],
    ["sf12", ["kitchen-party"], "A guest in a coral off-shoulder puff dress at a kitchen party", 900, 1125],
    ["sf55", ["kitchen-party", "ankara"], "A woman in a black top and a long red and black print skirt, seated in a wicker chair at a kitchen party backdrop of pallets and flowers", 900, 1125],
    ["gl01", ["custom"], "A woman in a strapless bright pink dress with a full knee-length skirt and a pale pink trim, posing by a wooden door", 900, 1200],
    ["sf15", ["custom"], "A woman in a short pink satin party dress with a full skirt", 900, 1125],
    ["gl05", ["evening"], "A woman in a red lace gown with sheer sleeves, seated on a white bed holding a feather fan", 900, 1200],
    ["fb364", ["bridesmaids"], "Bridesmaids in plum gowns with pink shawls walking down a church aisle", 900, 1125],
    ["fb316", ["bridesmaids"], "Three bridesmaids in burgundy satin slip gowns", 900, 1120],
    ["sf29", ["bridal"], "A bride in a white gown with a lace bodice, holding a white bouquet in a garden", 900, 1125],
    ["fb165", ["matron"], "A woman in a lilac satin dress and a silver fascinator hat", 900, 1125],
    ["fb204", ["matron"], "A woman in a yellow satin dress with gold lace detail and a yellow fascinator", 900, 1125],
    ["sf54", ["ankara", "matron"], "A woman in a red, maroon and white geometric print dress with brown satin sleeves, standing on a paved driveway", 900, 1125],
    ["gl02", ["ankara", "bubu"], "A woman in a long flowing African print dress in orange, black and cream", 720, 1280],
    ["sf44", ["kitchen-party", "evening"], "A woman in a hot pink gown at a bridal shower", 900, 1125]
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
    b.type = "button"; b.className = "tile reveal" + (["gl03", "gl10", "gl14"].indexOf(p[0]) > -1 ? " wide" : "");
    b.setAttribute("aria-label", "Open photo: " + p[2]);
    b.innerHTML = '<img src="assets/images/' + p[0] + '.webp" width="' + p[3] + '" height="' + p[4] + '" loading="lazy" alt="">' +
      '<span class="cap"><small>' + CATS[p[1][0]] + '</small><span class="signature">made by fwebene</span></span>';
    b.addEventListener("click", function () { openLb(i); });
    grid.appendChild(b);
    return b;
  });
  var current = "all", PAGE = 20, limit = PAGE;

  var chips = [["all", "All designs"]].concat(Object.keys(CATS).filter(function (k) { return PHOTOS.some(function (p) { return p[1].indexOf(k) > -1; }); }).map(function (k) { return [k, CATS[k]]; }));
  chips.forEach(function (c) {
    var b = document.createElement("button");
    b.type = "button"; b.className = "chip"; b.textContent = c[1]; b.dataset.filter = c[0];
    b.setAttribute("aria-pressed", c[0] === "all");
    b.addEventListener("click", function () { setFilter(c[0]); });
    filtersEl.appendChild(b);
  });

  // The gallery shows the first 20 photos. "View more" adds all the rest underneath,
  // in a second block, so the photos already on screen stay where they are.
  var rest = document.createElement("div"), moreWrap = document.createElement("div"), moreBtn = document.createElement("button");
  rest.className = "masonry"; moreWrap.className = "more-wrap"; moreBtn.type = "button"; moreBtn.className = "btn btn-burgundy";
  moreBtn.textContent = "View more";
  grid.parentNode.insertBefore(rest, grid.nextSibling);
  moreWrap.appendChild(moreBtn); grid.parentNode.insertBefore(moreWrap, rest.nextSibling);
  moreBtn.addEventListener("click", function () {
    limit = tiles.length; render();
    if (rest.firstChild) rest.firstChild.focus({ preventScroll: true }); // carry on from the first new photo
  });

  function render() {
    var n = 0, shown = 0;
    tiles.forEach(function (t, i) {
      var match = current === "all" || PHOTOS[i][1].indexOf(current) > -1;
      if (match) n++;
      var show = match && shown < limit;
      if (show) { shown++; t.classList.add("in"); }
      t.hidden = !show;
      (show && shown > PAGE ? rest : grid).appendChild(t);
    });
    moreWrap.hidden = n <= shown;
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

  // Full photo viewer. Photos opened from the gallery have arrows; the slideshow shows one photo only.
  var lb = $("#lb"), lbImg = $("#lb-img"), lastFocus = null;
  var list = [], pos = 0, tx = null, arrows = $$(".lb-prev, .lb-next", lb);
  function showArrows(on) { arrows.forEach(function (a) { a.hidden = !on; }); }
  function step(by) {  // only does anything for a photo opened from the gallery
    if (list.length < 2) return;
    pos = (pos + by + list.length) % list.length;
    var p = PHOTOS[list[pos]];
    lbImg.src = "assets/images/" + p[0] + ".webp"; lbImg.alt = p[2];
  }
  function viewPhoto(name, alt) {
    lastFocus = document.activeElement;
    list = []; showArrows(false);
    lbImg.src = "assets/images/" + name + ".webp"; lbImg.alt = alt;
    lb.classList.add("open"); lb.setAttribute("aria-hidden", "false"); document.body.classList.add("lb-open");
    $(".lb-close", lb).focus();
  }
  function openLb(i) {
    viewPhoto(PHOTOS[i][0], PHOTOS[i][2]);
    tiles.forEach(function (t, k) { if (!t.hidden) list.push(k); });
    pos = list.indexOf(i); showArrows(list.length > 1);
  }
  function closeLb() {
    lb.classList.remove("open"); lb.setAttribute("aria-hidden", "true"); document.body.classList.remove("lb-open");
    if (lastFocus) lastFocus.focus({ preventScroll: true });
  }
  $(".lb-close", lb).addEventListener("click", closeLb);
  lb.addEventListener("click", function (e) { if (e.target === lb || e.target.classList.contains("lb-stage")) closeLb(); });
  document.addEventListener("keydown", function (e) {
    if (!lb.classList.contains("open")) return;
    if (e.key === "Escape") closeLb();
    else if (e.key === "ArrowLeft") step(-1);
    else if (e.key === "ArrowRight") step(1);
    else if (e.key === "Tab") {  // keep focus inside the viewer
      var f = $$(".lb-btn", lb).filter(function (b) { return !b.hidden; });
      var k = f.indexOf(document.activeElement);
      e.preventDefault(); f[(k + (e.shiftKey ? -1 : 1) + f.length) % f.length].focus();
    }
  });
  $(".lb-prev", lb).addEventListener("click", function () { step(-1); });
  $(".lb-next", lb).addEventListener("click", function () { step(1); });
  lb.addEventListener("touchstart", function (e) { tx = e.changedTouches[0].clientX; }, { passive: true });
  lb.addEventListener("touchend", function (e) {
    if (tx === null) return; var dx = e.changedTouches[0].clientX - tx; tx = null;
    if (Math.abs(dx) > 50) step(dx < 0 ? 1 : -1);
  }, { passive: true });
  window.SewFancy = { photos: PHOTOS, categories: CATS, view: viewPhoto };

  /* 6. Showcase strip --------------------------------------------------- */
  var strip = $("#strip");
  var picks = ["sf29", "sf08", "sf36", "sf30", "sf12", "sf09", "sf44", "sf51", "sf53", "gl04", "gl05", "gl06"];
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

/* Opening photo slideshow: the opening photo, then every upright photo in the gallery,
   each fading into the next. Landscape photos are left out because they do not fit the frame.
   Photos added to the PHOTOS list join the slideshow by themselves. Tap a photo to see it in full. */
(function () {
  "use strict";
  var SECONDS = 5;
  var box = document.getElementById("hero-slides"), site = window.SewFancy;
  if (!box || !site) return;
  var figure = box.parentNode, label = figure.querySelector("figcaption small");
  var first = box.querySelector("img");
  var slides = [first], names = ["hero"], captions = [label.textContent];
  site.photos.filter(function (p) { return p[3] <= p[4] && p[0] !== "hero"; })  /* hero is already the first slide */.forEach(function (p) {
    var img = document.createElement("img");
    img.alt = p[2]; img.setAttribute("aria-hidden", "true"); img.decoding = "async";
    img.style.objectPosition = "50% 20%"; img.dataset.src = "assets/images/" + p[0] + ".webp";
    box.appendChild(img); slides.push(img); names.push(p[0]); captions.push(site.categories[p[1][0]]);
  });
  first.classList.add("on");

  var at = 0, timer = null;
  var playing = !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var view = document.createElement("button");
  view.type = "button"; view.className = "slide-view";
  view.setAttribute("aria-label", "View this photo in full");
  view.addEventListener("click", function () { site.view(names[at], slides[at].alt); });
  box.appendChild(view);
  var button = document.createElement("button");
  button.type = "button"; button.className = "slide-toggle";
  figure.appendChild(button);

  function fetchSlide(i) { var s = slides[i]; if (s.dataset.src) { s.src = s.dataset.src; delete s.dataset.src; } }
  function next() {
    if (document.body.classList.contains("lb-open")) return; // hold still while a photo is being viewed
    var i = (at + 1) % slides.length;
    fetchSlide(i);
    if (!slides[i].complete || !slides[i].naturalWidth) return; // wait until it has arrived
    slides[at].classList.remove("on"); slides[at].setAttribute("aria-hidden", "true");
    slides[i].classList.add("on"); slides[i].removeAttribute("aria-hidden");
    label.textContent = captions[i];
    at = i;
    fetchSlide((i + 1) % slides.length);
  }
  function run() {
    clearInterval(timer); timer = null;
    if (playing && !document.hidden) { fetchSlide((at + 1) % slides.length); timer = setInterval(next, SECONDS * 1000); }
    button.innerHTML = playing ? '<span aria-hidden="true">&#10074;&#10074;</span>' : '<span aria-hidden="true">&#9654;</span>';
    button.setAttribute("aria-label", playing ? "Pause slideshow" : "Play slideshow");
  }
  button.addEventListener("click", function () { playing = !playing; run(); });
  document.addEventListener("visibilitychange", run);
  run();
})();
