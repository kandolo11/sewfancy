/* Sew Fancy: visitor statistics (GoatCounter, no cookies).
   Counts page visits (done by GoatCounter's own script) and clicks on the
   buttons that matter, so they show up on sewfancy.art/admin/.
   Each click is recorded under a name such as "click-whatsapp". */
(function () {
  "use strict";

  var RULES = [
    [/wa\.me|whatsapp/i,                "click-whatsapp",  "WhatsApp"],
    [/^tel:/i,                          "click-phone",     "Phone call"],
    [/instagram\.com/i,                 "click-instagram", "Instagram"],
    [/facebook\.com/i,                  "click-facebook",  "Facebook"],
    [/tiktok\.com/i,                    "click-tiktok",    "TikTok"],
    [/forms\.gle|docs\.google\.com\/forms/i, "click-form", "Measurement form"],
    [/maps\.app\.goo\.gl|google\.[a-z.]+\/maps/i, "click-map", "Google Maps"]
  ];

  document.addEventListener("click", function (e) {
    var a = e.target.closest && e.target.closest("a[href]");
    if (!a || !window.goatcounter || !window.goatcounter.count) return;
    var href = a.getAttribute("href") || "";
    for (var i = 0; i < RULES.length; i++) {
      if (RULES[i][0].test(href)) {
        window.goatcounter.count({ path: RULES[i][1], title: RULES[i][2], event: true });
        return;
      }
    }
  }, true);
})();
