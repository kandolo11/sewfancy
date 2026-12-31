/* SewFancy: turns on offline support (see sw.js) and tells visitors when they are offline. */
(function () {
  "use strict";
  if (!("serviceWorker" in navigator)) return;

  /* 1. Save the site on this device ------------------------------------- */
  navigator.serviceWorker.register("sw.js").catch(function () {});
  function saveLoaded() {
    navigator.serviceWorker.ready.then(function (reg) {
      var urls = performance.getEntriesByType("resource").map(function (r) { return r.name; }).filter(function (u) {
        return (u.indexOf(location.origin + "/assets/") === 0) || /^https:\/\/fonts\.(googleapis|gstatic)\.com\//.test(u);
      });
      if (reg.active) reg.active.postMessage({ type: "save", urls: urls });
    });
  }
  if (document.readyState === "complete") saveLoaded(); else window.addEventListener("load", saveLoaded);

  /* 2. Offline message --------------------------------------------------- */
  var css = document.createElement("style");
  css.textContent = ".off-bar{position:fixed;left:12px;right:92px;bottom:16px;z-index:60;max-width:560px}" +
    ".off-bar>div{display:flex;gap:12px;align-items:center;background:#231014;color:#fff;padding:12px 14px;border-radius:14px;font-size:15px;line-height:1.45;box-shadow:0 10px 30px rgba(0,0,0,.35)}" +
    ".off-bar a{color:#fff;text-decoration:underline;white-space:nowrap}" +
    ".off-bar button{flex:none;min-width:44px;min-height:44px;border:1px solid #fff;border-radius:10px;background:none;color:#fff;font:inherit;padding:0 10px;cursor:pointer}" +
    ".off-bar :focus-visible{outline:3px solid #E4CDB5;outline-offset:2px}" +
    ".off-map{display:flex;align-items:center;justify-content:center;min-height:240px;height:100%;padding:24px;text-align:center;background:#F6EAF0;color:#231014}";
  document.head.appendChild(css);
  var bar = document.createElement("div");
  bar.className = "off-bar"; bar.setAttribute("role", "status");
  document.body.appendChild(bar);

  var PHONE = ' You can still call <a href="tel:+260976044750">+260 97 604 4750</a>.';
  function say(html) {
    bar.innerHTML = "";
    if (!html) return;
    var box = document.createElement("div"), text = document.createElement("span"), close = document.createElement("button");
    text.innerHTML = html; close.type = "button"; close.textContent = "Close";
    close.setAttribute("aria-label", "Close offline message");
    close.addEventListener("click", function () { say(""); });
    box.appendChild(text); box.appendChild(close); bar.appendChild(box);
  }

  var offline = false, map = document.querySelector('iframe[src*="google.com/maps"]'), mapNote = null;
  function setOffline(now) {
    if (now === offline) return;
    offline = now;
    say(now ? "You’re offline. This is the copy of SewFancy saved on your device." + PHONE : "");
    if (!map) return;
    if (now && !mapNote) {
      mapNote = document.createElement("div");
      mapNote.className = "off-map"; mapNote.textContent = "The map needs an internet connection.";
      map.parentNode.insertBefore(mapNote, map);
    }
    map.style.display = now ? "none" : "";
    if (mapNote) mapNote.style.display = now ? "" : "none";
    if (!now) map.src = map.src;
  }
  /* A phone can be connected with no data left, so ask the site itself. */
  function check() {
    if (!navigator.onLine) { setOffline(true); return; }
    fetch("robots.txt?online-check=" + Date.now(), { method: "HEAD", cache: "no-store" })
      .then(function () { setOffline(false); }, function () { setOffline(true); });
  }
  window.addEventListener("online", check);
  window.addEventListener("offline", check);
  document.addEventListener("visibilitychange", function () { if (!document.hidden && offline) check(); });
  check();

  /* Links that cannot open offline explain why. Calls work, and WhatsApp can hold a message until there is data. */
  document.addEventListener("click", function (e) {
    var a = e.target.closest && e.target.closest('a[href^="http"]');
    if (!offline || !a || a.origin === location.origin || a.hostname === "wa.me") return;
    e.preventDefault(); e.stopPropagation();
    say("That link needs an internet connection." + PHONE);
    check();
  }, true);
})();
