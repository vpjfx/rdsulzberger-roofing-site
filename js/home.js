/* Home page: photo viewer, town finder, estimate form, map. land.js runs first and remembers where the visit came from. */
(function () {
  "use strict";
  var $ = function (s, r) { return (r || document).querySelector(s); };

  /* Links from before v70 that pointed to tools now on the roof guide page */
  var MOVED = { visualizer: 1, anatomy: 1, process: 1, storms: 1, area: 1 };
  var h = location.hash.slice(1);
  if (MOVED[h]) { location.replace(h === "area" ? "/areas/" : "/roof-guide#" + h); return; }

  /* ---- photos ---- */
  var lb = $("#lb"), list = [], at = 0, back = null;
  var data = JSON.parse($("#jobs-data").textContent);
  function show(i) {
    at = (i + list.length) % list.length; var p = list[at];
    $("img", lb).src = p.src; $("img", lb).alt = p.alt;
    $("[data-cap]", lb).textContent = p.stage + ": " + p.cap;
    $("[data-n]", lb).textContent = (at + 1) + " of " + list.length;
  }
  document.addEventListener("click", function (e) {
    var b = e.target.closest("[data-job]"); if (!b || !lb.showModal) return;
    back = b; list = data[b.dataset.job]; show(+b.dataset.i || 0); lb.showModal();
  });
  $("[data-prev]", lb).onclick = function () { show(at - 1); };
  $("[data-next]", lb).onclick = function () { show(at + 1); };
  $("[data-close]", lb).onclick = function () { lb.close(); };
  lb.addEventListener("close", function () { $("img", lb).removeAttribute("src"); if (back) back.focus(); });
  lb.addEventListener("keydown", function (e) { if (e.key === "ArrowLeft") show(at - 1); if (e.key === "ArrowRight") show(at + 1); });

  /* ---- find a town: goes to that town's page ---- */
  var find = $("#find"), T = window.RD_TOWN_PAGES || {}, Z = window.RD_ZIPS || {};
  var low = {}; Object.keys(T).forEach(function (n) { low[n.toLowerCase()] = T[n]; });
  find.addEventListener("submit", function (e) {
    e.preventDefault();
    var out = $("p", find), v = find.town.value.trim().toLowerCase().replace(/,?\s*(il|illinois)$/, "").replace(/\s+/g, " ");
    var zip = Z[v];
    if (!v) { out.textContent = "Type a town or ZIP code."; return; }
    if (low[v] || zip) { out.textContent = "Opening the page for that town."; location.href = "/areas/" + (low[v] || T[zip]); return; }
    out.textContent = "That town is not on the list. Call (708) 258-9553 to check.";
  });

  /* ---- a photo of the visitor's own house: shrunk here, handed to the color tool, never uploaded ---- */
  var drop = $("#drop"), own = $("#own-photo"), dt = $("#drop-t");
  function take(file) {
    if (!file) return;
    if (!/^image\//.test(file.type)) { dt.textContent = "That file is not a photo. Try a JPG or PNG."; return; }
    dt.textContent = "Opening your photo...";
    var im = new Image(), u = URL.createObjectURL(file);
    im.onload = function () {
      var k = Math.min(1, 1600 / Math.max(im.naturalWidth, im.naturalHeight)), c = document.createElement("canvas");
      c.width = Math.round(im.naturalWidth * k); c.height = Math.round(im.naturalHeight * k);
      c.getContext("2d").drawImage(im, 0, 0, c.width, c.height); URL.revokeObjectURL(u);
      try { sessionStorage.setItem("rd_photo", c.toDataURL("image/jpeg", .85)); location.href = "/roof-guide#visualizer"; }
      catch (e) { dt.textContent = "That photo is too large. Try a smaller one."; }
    };
    im.onerror = function () { dt.textContent = "That photo did not open. Try a JPG or PNG."; };
    im.src = u;
  }
  own.addEventListener("change", function () { take(own.files[0]); own.value = ""; });
  ["dragenter", "dragover"].forEach(function (t) { drop.addEventListener(t, function (e) { e.preventDefault(); drop.classList.add("over"); }); });
  ["dragleave", "drop"].forEach(function (t) { drop.addEventListener(t, function (e) { e.preventDefault(); drop.classList.remove("over"); }); });
  drop.addEventListener("drop", function (e) { take(e.dataTransfer.files[0]); });

  /* ---- map: loads only when asked, so Google sets no cookies before that ---- */
  $("#map-on").onclick = function () {
    var f = document.createElement("iframe");
    f.title = "Map of 28345 S 88th Ave, Peotone, Illinois";
    f.src = "https://www.google.com/maps?q=28345+S+88th+Ave,+Peotone,+IL+60468&output=embed";
    f.referrerPolicy = "no-referrer-when-downgrade";
    this.parentNode.replaceChildren(f);
  };

  /* ---- estimate form ---- */
  var f = $("#estimate-form"), st = $(".status", f), how = f.how_heard, ref = $("#ref");
  how.addEventListener("change", function () { ref.hidden = how.value !== "Referral"; });
  try { var want = new URLSearchParams(location.search).get("color"); if (want) f.message.value = "Shingle color: " + want.slice(0, 60); } catch (e) {}
  function say(c, t) { st.className = "status full " + c; st.textContent = t; }
  f.addEventListener("submit", function (e) {
    e.preventDefault();
    var name = f.elements.name.value.trim(), digits = f.phone.value.replace(/\D/g, "");
    if (!name) { say("err", "Add your name."); f.elements.name.focus(); return; }
    if (digits.length < 10) { say("err", "Add a 10-digit phone number."); f.phone.focus(); return; }
    var mail = f.email.value.trim();
    if (mail && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(mail)) { say("err", "Check the email address."); f.email.focus(); return; }
    var a = null; try { a = JSON.parse(sessionStorage.getItem("rd_attr") || "null"); } catch (x) {}
    var p = new URLSearchParams(new FormData(f)), r = how.value === "Referral" ? f.referrer.value.trim() : "";
    if (a && a.tema) r = (r ? r + "; " : "") + "post: " + a.tema;
    p.set("referrer", r);
    p.set("page", location.pathname); p.set("channel", (a && a.channel) || "Directo");
    if (a && a.ref_code) p.set("ref_code", a.ref_code);
    p.set("rid", "w" + Date.now().toString(36) + Math.random().toString(36).slice(2, 10));
    var b = $("button", f); b.disabled = true; say("", "Sending...");
    fetch("/", { method: "POST", headers: { "Content-Type": "application/x-www-form-urlencoded" }, body: p.toString() })
      .then(function (x) {
        if (!x.ok) throw new Error(x.status);
        f.reset(); ref.hidden = true; say("ok", "Request sent. Expect a call back to set up the estimate.");
      })
      .catch(function () { say("err", "The request did not go through. Please call (708) 258-9553."); })
      .then(function () { b.disabled = false; });
  });
})();
