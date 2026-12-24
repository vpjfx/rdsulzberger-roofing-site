/* Town, county, insurance and roof-care pages.
   1) Remembers where the visit came from (same rules and key as crm46.js on the home page), so a visitor who lands
      here from Google and then asks for an estimate on the home page is still marked "Google" in the lead sheet.
   2) Sends the roof-care reminder form without leaving the page.
   3) Puts the current year in the footer. */
(function () {
  "use strict";
  var KEY = "rd_attr";
  var CANALES = { instagram: "Instagram", ig: "Instagram", facebook: "Facebook", fb: "Facebook", google: "Google",
    gbp: "Google", letrero: "Letrero", qr: "Letrero", volante: "Volante", nextdoor: "Nextdoor", referido: "Referido",
    email: "Correo", correo: "Correo", ads: "Anuncio" };
  var a = null;
  try { a = JSON.parse(sessionStorage.getItem(KEY) || "null"); } catch (e) { a = null; }
  var q = null; try { q = new URLSearchParams(location.search); } catch (e) {}
  var raw = q ? String(q.get("canal") || q.get("utm_source") || q.get("src") || "").toLowerCase().trim() : "";
  var ref = q ? String(q.get("ref") || "").toUpperCase().replace(/[^A-Z0-9]/g, "").slice(0, 16) : "";
  var canal = ref ? "Referido" : (CANALES[raw] || "");
  if (!canal && !a) {
    var r = ""; try { r = new URL(document.referrer).hostname; } catch (e) {}
    if (/(^|\.)instagram\.com$/.test(r)) canal = "Instagram";
    else if (/(^|\.)(facebook\.com|fb\.com)$/.test(r)) canal = "Facebook";
    else if (/(^|\.)google\./.test(r)) canal = "Google";
    else if (/(^|\.)nextdoor\.com$/.test(r)) canal = "Nextdoor";
    else if (r && r !== location.hostname) canal = "Otro sitio";
  }
  var tema = q ? String(q.get("tema") || q.get("utm_campaign") || "").toLowerCase().replace(/[^a-z0-9-]/g, "").slice(0, 30) : "";
  if (canal) { a = { channel: canal, ref_code: ref, tema: tema }; try { sessionStorage.setItem(KEY, JSON.stringify(a)); } catch (e) {} }
  else if (tema && a) { a.tema = tema; try { sessionStorage.setItem(KEY, JSON.stringify(a)); } catch (e) {} }

  /* 4) Counts visits (one per tab) and taps on call, email, Instagram and map, by channel. No names, no numbers, no cookies. */
  function toque(kind) {
    var p = new URLSearchParams({ "form-name": "toque", kind: kind, page: location.pathname, channel: (a && a.channel) || "Directo", referrer: (a && a.tema) || "" });
    try { if (!navigator.sendBeacon || !navigator.sendBeacon("/", p)) fetch("/", { method: "POST", body: p, keepalive: true }); } catch (e) {}
  }
  try { if (!sessionStorage.getItem("rd_v")) { sessionStorage.setItem("rd_v", "1"); toque("Visita"); } } catch (e) {}
  document.addEventListener("click", function (e) {
    var l = e.target.closest && e.target.closest("a[href]"); if (!l) return;
    var h = l.getAttribute("href");
    var k = /^tel:/.test(h) ? "Llamada" : /^mailto:/.test(h) ? "Correo" : /instagram\.com|ig\.me/.test(h) ? "Instagram" : /google\.com\/maps/.test(h) ? "Mapa" : "";
    if (k) toque(k);
  }, true);

  var y = document.querySelector("[data-year]");
  if (y) y.textContent = String(new Date().getFullYear());

  var f = document.querySelector("form[data-care]");
  if (!f || !window.fetch) return;
  var st = f.querySelector(".ar-status");
  f.addEventListener("submit", function (ev) {
    ev.preventDefault();
    var phone = (f.phone.value || "").replace(/\D/g, "");
    var mail = (f.email.value || "").trim();
    if (phone.length < 7 && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(mail)) {
      st.className = "ar-status err"; st.textContent = "Add a phone number or an email."; return;
    }
    var p = new URLSearchParams(new FormData(f));
    p.set("message", "Roof age: " + p.get("message"));
    p.set("page", location.pathname);
    p.set("rid", "c" + Date.now().toString(36) + Math.random().toString(36).slice(2, 8));
    if (a) { p.set("channel", a.channel || ""); if (a.ref_code) p.set("ref_code", a.ref_code); if (a.tema) p.set("referrer", "post: " + a.tema); }
    var b = f.querySelector("button"); b.disabled = true;
    st.className = "ar-status"; st.textContent = "Sending...";
    fetch("/", { method: "POST", headers: { "Content-Type": "application/x-www-form-urlencoded" }, body: p.toString() })
      .then(function (r) {
        if (!r.ok) throw new Error(r.status);
        f.reset(); st.className = "ar-status ok";
        st.textContent = "Thank you. You are on the list for spring and fall reminders.";
      })
      .catch(function () {
        st.className = "ar-status err";
        st.textContent = "That did not go through. Please call (708) 258-9553 to sign up.";
      })
      .then(function () { b.disabled = false; });
  });
})();
