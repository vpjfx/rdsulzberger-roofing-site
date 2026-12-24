/* Used by privacy.html and terms.html (after js/site.js). Fills phone and email from SITE, so they never go out of date here. */
(function () {
  var S = typeof SITE !== "undefined" ? SITE : {};
  var all = function (sel, fn) { Array.prototype.forEach.call(document.querySelectorAll(sel), fn); };
  all("[data-phone]", function (a) { if (S.phone) { a.href = "tel:" + String(S.phone).replace(/[^\d+]/g, ""); a.textContent = S.phone; } });
  all("[data-email]", function (a) { if (S.email) { a.href = "mailto:" + S.email; a.textContent = S.email; } });
  all("[data-year]", function (n) { n.textContent = new Date().getFullYear(); });
})();
