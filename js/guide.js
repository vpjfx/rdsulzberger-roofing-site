/* Roof guide tools. Made by build/guide.py */
/* ------------------------------------------------------------------
   Service scenes: small 2.5D models that build themselves.
   Roofing: shingles go on course by course. Repairs: worn shingles come
   off and new ones go in. Gutters: sections hang, then the downspout.
   Tap a scene or a color dot to see it again in another color.
   Drawn with plain SVG, no libraries, no video.
------------------------------------------------------------------- */
(function () {
  const h2r = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16));
  const r2h = a => "#" + a.map(v => Math.max(0, Math.min(255, Math.round(v))).toString(16).padStart(2, "0")).join("");
  const shade = (h, k) => r2h(h2r(h).map(v => k < 1 ? v * k : v + (255 - v) * (k - 1)));
  const mixc = (a, b, t) => { const x = h2r(a), y = h2r(b); return r2h(x.map((v, i) => v + (y[i] - v) * t)); };
  const rng = s => () => { s |= 0; s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
  const f1 = n => n.toFixed(1);
  const pt = a => a.map(p => f1(p[0]) + "," + f1(p[1])).join(" ");
  const pg = (a, f, x) => '<polygon points="' + pt(a) + '" fill="' + f + '"' + (x || "") + "/>";
  const ln = (a, s, w, x) => '<polyline points="' + pt(a) + '" fill="none" stroke="' + s + '" stroke-width="' + w + '"' + (x || "") + "/>";
  const dl = (d, x) => ' style="--d:' + d.toFixed(2) + "s" + (x || "") + '"';

  /* ---------- Roofing and repairs ---------- */
  function roof(base, repair, gr) {
    const k = repair ? "q" : "r";
    const r = rng(parseInt(base.slice(1), 16) % 9973 + 11), sr = rng(parseInt(base.slice(1), 16) % 7919 + 5);
    const O = [24, 134], U = [.92, .27], V = [.4, -.8], W = 250, L = 126, N = 9, TW = 25, T = 3.4, EX = L / N;
    const P = (u, v, h) => [O[0] + u * U[0] + v * V[0], O[1] + u * U[1] + v * V[1] - (h || 0)];
    const dn = (a, t) => a.map(p => [p[0], p[1] + t]);
    let s = '<defs><filter id="' + k + 'f" x="-20%" y="-30%" width="140%" height="160%"><feGaussianBlur stdDeviation="6"/></filter>'
      + '<linearGradient id="' + k + 's" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#000" stop-opacity=".36"/><stop offset="1" stop-color="#000" stop-opacity="0"/></linearGradient>'
      + '<linearGradient id="' + k + 'l" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".13"/><stop offset="1" stop-color="#000" stop-opacity=".18"/></linearGradient></defs>';

    s += '<g filter="url(#' + k + 'f)" opacity=".3">' + pg([P(14, -8, -20), P(W + 4, -8, -20), P(W + 26, L * .5, -20), P(36, L * .58, -20)], "#0B1F3A") + "</g>";
    s += pg([P(W, 0), P(W, L), P(W, L, -12), P(W, 0, -12)], "#9FB0C2");
    s += pg([P(0, 0), P(W, 0), P(W, 0, -12), P(0, 0, -12)], "#E4EBF2");
    s += pg([P(0, 0, -10), P(W, 0, -10), P(W, 0, -12), P(0, 0, -12)], "#C5D0DC");
    const plane = [P(0, 0), P(W, 0), P(W, L), P(0, L)];
    s += pg(plane, "#C9AA78");

    /* Courses of tabs */
    const tabs = [];
    const inPatch = (i, c) => repair && i >= 3 && i <= 5 && c > W * .30 && c < W * .64;
    for (let i = 0; i < N; i++) {
      const v0 = i * EX, len = Math.min(EX * 1.6, L - v0), off = (i % 2) * TW / 2 + (i % 3 === 1 ? TW * .18 : 0);
      for (let u = -off, j = 0; u < W; u += TW, j++) {
        const a = Math.max(0, u), b = Math.min(W, u + TW);
        if (b - a < 3) continue;
        tabs.push({ i, j, a, b, v0, len, old: inPatch(i, (a + b) / 2) });
      }
    }
    const olds = tabs.filter(t => t.old);
    if (repair) {
      const pa = Math.min.apply(null, olds.map(t => t.a)), pb = Math.max.apply(null, olds.map(t => t.b));
      s += pg([P(0, 0), P(W, 0), P(W, L), P(0, L)], "#58636F");
      s += pg([P(pa, 3 * EX), P(pb, 3 * EX), P(pb, 6.6 * EX), P(pa, 6.6 * EX)], "#4A5560");
    } else {
      for (let b = 0; b < 3; b++) {
        const v0 = b * L / 3, v1 = (b + 1) * L / 3 + .4;
        s += pg([P(0, v0), P(W, v0), P(W, v1), P(0, v1)], "#58636F", ' class="an"' + dl(.05 + b * .12));
      }
    }

    const tab = (t, col, cls, sty, opt) => {
      const g = .5, a = t.a + g, b = t.b - g, v0 = t.v0, v1 = v0 + t.len, lift = (opt && opt.lift) || 0;
      const top = [P(a, v0, lift), P(b, v0, lift), P(b, v1, lift), P(a, v1, lift)];
      let o = '<g class="' + cls + '"' + sty + ">";
      if (t.i > 0) o += pg([P(a, v0, -T + lift), P(b, v0, -T + lift), P(b, v0 - 6, lift ? -2 : 0), P(a, v0 - 6, lift ? -2 : 0)], "url(#" + k + "s)");
      o += pg(dn(top, T), shade(col, .55));
      o += pg(top, col, ' stroke="rgba(0,0,0,.28)" stroke-width=".5"');
      o += ln([P(a, v0, lift), P(b, v0, lift)], shade(col, 1.32), .8, ' stroke-opacity=".5"');
      if (gr && cls !== "old") {
        for (let q = 0; q < 6; q++) {
          const c = P(a + 1.5 + sr() * (b - a - 3), v0 + 1 + sr() * (t.len - 2), lift);
          o += '<circle cx="' + f1(c[0]) + '" cy="' + f1(c[1]) + '" r="' + f1(.5 + sr() * .5) + '" fill="' + gr[q % gr.length] + '" fill-opacity=".8"/>';
        }
      }
      if (opt && opt.crack) o += ln([P(a + (b - a) * .25, v0 + t.len * .75, lift), P(a + (b - a) * .6, v0 + 1, lift)], "rgba(0,0,0,.5)", .9);
      return o + "</g>";
    };

    for (let i = 0; i < N; i++) {
      tabs.filter(t => t.i === i).forEach((t, n) => {
        const col = shade(base, 1 + (r() - .5) * .26);
        if (!t.old) {
          s += repair ? tab(t, col, "st", "") : tab(t, col, "sh", dl(.5 + i * .15 + (n / 12) * .12));
          return;
        }
        const idx = olds.indexOf(t), hole = idx === 4, wn = mixc(base, "#9A9184", .5);
        if (hole) {
          s += '<g fill="#EDF2F7" fill-opacity=".85">' + [0, 1].map(q => {
            const c = P(t.a + 6 + q * (t.b - t.a - 12), t.v0 + 4); return '<circle cx="' + f1(c[0]) + '" cy="' + f1(c[1]) + '" r="1"/>';
          }).join("") + "</g>";
        } else {
          s += tab(t, shade(wn, 1 + (r() - .5) * .2), "old", dl((i - 3) * .07 + n * .05), { lift: idx === 0 ? 2.5 : 0, crack: idx % 2 === 1 });
        }
        s += tab(t, col, "sh", dl(.85 + (i - 3) * .13 + n * .05));
      });
    }

    s += pg(plane, "url(#" + k + "l)", ' pointer-events="none"');

    /* Ridge cap */
    const capCol = shade(base, 1.1);
    for (let u = 0, n = 0; u < W; u += 22, n++) {
      const a = u + .5, b = Math.min(W, u + 22);
      const q = [P(a, L - 9), P(b, L - 9), P(b, L + 1, 3), P(a, L + 1, 3)];
      s += '<g class="' + (repair ? "st" : "sh") + '"' + (repair ? "" : dl(1.95 + n * .05)) + ">"
        + pg(dn(q, T + 1), shade(capCol, .55)) + pg(q, capCol, ' stroke="rgba(0,0,0,.3)" stroke-width=".5"')
        + ln([P(a, L - 9), P(b, L - 9)], shade(capCol, 1.3), .8, ' stroke-opacity=".5"') + "</g>";
    }

    if (repair) {
      const pa = Math.min.apply(null, olds.map(t => t.a)) - 3, pb = Math.max.apply(null, olds.map(t => t.b)) + 3;
      s += '<polygon class="ring" points="' + pt([P(pa, 2.7 * EX), P(pb, 2.7 * EX), P(pb, 6.7 * EX), P(pa, 6.7 * EX)]) + '" fill="none" stroke="#fff" stroke-width="1.6" stroke-dasharray="5 4" stroke-linejoin="round"/>';
    }
    return s;
  }

  /* ---------- Gutters ---------- */
  function gutter(c) {
    const O = [40, 66], U = [.92, .26], V = [.42, -.3], W = 266, D = 24, HW = 58, FH = 17, FB = -FH - HW;
    const GD = 15, GH = 19;           /* gutter depth (out from the fascia) and height */
    const P = (u, v, h) => [O[0] + u * U[0] + v * V[0], O[1] + u * U[1] + v * V[1] - (h || 0)];
    let s = '<defs><filter id="gf" x="-20%" y="-30%" width="140%" height="160%"><feGaussianBlur stdDeviation="5"/></filter></defs>';
    s += '<g filter="url(#gf)" opacity=".25">' + pg([P(-10, -30, FB - 8), P(W + 20, -30, FB - 8), P(W + 30, D + 8, FB - 8), P(-4, D + 8, FB - 8)], "#0B1F3A") + "</g>";
    s += pg([P(W + 14, -36, FB), P(W + 14, D + 4, FB), P(W + 14, D + 4, FB - 5), P(W + 14, -36, FB - 5)], "#8798AB");
    s += pg([P(-14, -36, FB), P(W + 14, -36, FB), P(W + 14, -36, FB - 5), P(-14, -36, FB - 5)], "#9DACBD");
    s += pg([P(-14, -36, FB), P(W + 14, -36, FB), P(W + 14, D + 4, FB), P(-14, D + 4, FB)], "#C3CFDB");

    /* Brick house corner */
    s += pg([P(0, 0, -FH), P(W, 0, -FH), P(W, 0, FB), P(0, 0, FB)], "#A9604F");
    let d = "";
    for (let h = -FH - 6; h > FB; h -= 6) { const a = P(0, 0, h), b = P(W, 0, h); d += "M" + f1(a[0]) + " " + f1(a[1]) + "L" + f1(b[0]) + " " + f1(b[1]); }
    for (let row = 0; row * 6 < HW; row++) {
      const h0 = -FH - row * 6;
      for (let u = (row % 2) * 7 + 7; u < W; u += 14) { const a = P(u, 0, h0), b = P(u, 0, h0 - 6); d += "M" + f1(a[0]) + " " + f1(a[1]) + "L" + f1(b[0]) + " " + f1(b[1]); }
    }
    s += '<path d="' + d + '" stroke="#fff" stroke-opacity=".2" stroke-width=".7" fill="none"/>';
    s += pg([P(W, 0, -FH), P(W, D, -FH), P(W, D, FB), P(W, 0, FB)], "#8A4A3C");
    s += pg([P(22, 0, -30), P(76, 0, -30), P(76, 0, -68), P(22, 0, -68)], "#F2F5F9");
    s += pg([P(26, 0, -34), P(72, 0, -34), P(72, 0, -64), P(26, 0, -64)], "#24415F");
    s += ln([P(49, 0, -34), P(49, 0, -64)], "#F2F5F9", 1.6) + ln([P(26, 0, -49), P(72, 0, -49)], "#F2F5F9", 1.6);
    s += pg([P(32, 0, -37), P(40, 0, -37), P(33, 0, -60), P(28, 0, -60)], "#fff", ' fill-opacity=".1"');

    /* Fascia and roof edge */
    const R = .55 * (D + 5);
    s += pg([P(W, -2, 1), P(W, 0, 1), P(W, 0, -FH), P(W, -2, -FH)], "#B9AE9A");
    s += pg([P(-1, -2, 1), P(W, -2, 1), P(W, -2, -FH), P(-1, -2, -FH)], "#D9CFBC");
    s += pg([P(W + 3, -3, 5), P(W + 3, D + 2, 5 + R), P(W + 3, D + 2, 1 + R), P(W + 3, -3, 1)], "#262B33");
    s += pg([P(-3, -3, 5), P(W + 3, -3, 5), P(W + 3, -3, 1), P(-3, -3, 1)], "#2B3039");
    s += pg([P(-3, -3, 5), P(W + 3, -3, 5), P(W + 3, D + 2, 5 + R), P(-3, D + 2, 5 + R)], "#3C424B");
    for (let i = 1; i < 4; i++) { const v = -3 + (D + 5) * i / 4, h = 5 + .55 * (v + 3); s += ln([P(-3, v, h), P(W + 3, v, h)], "#000", .8, ' stroke-opacity=".3"'); }

    /* Gutter sections */
    const S = W / 4, g1 = 4.2, g2 = 4.2 + (GH - 4.2) * .45;
    for (let n = 0; n < 4; n++) {
      const a = n * S + .6, b = (n + 1) * S - .6;
      s += '<g class="sh"' + dl(.1 + n * .22, ";--tx:30px;--ty:-28px") + ">";
      s += pg([P(a, -2, -GH + 1), P(b, -2, -GH + 1), P(b, 0, -GH - 12), P(a, 0, -GH - 12)], "#000", ' fill-opacity=".22"');
      s += pg([P(a, -GD, -1), P(b, -GD, -1), P(b, -2, -1), P(a, -2, -1)], shade(c, .42));
      s += pg([P(a, -GD, -1), P(b, -GD, -1), P(b, -GD, -g1), P(a, -GD, -g1)], shade(c, 1.15));
      s += pg([P(a, -GD, -g1), P(b, -GD, -g1), P(b, -GD, -g2), P(a, -GD, -g2)], c);
      s += pg([P(a, -GD, -g2), P(b, -GD, -g2), P(b, -GD, -GH), P(a, -GD, -GH)], shade(c, .8));
      s += ln([P(a, -GD, -1), P(b, -GD, -1)], shade(c, 1.4), 1, ' stroke-opacity=".7"');
      if (n === 3) s += pg([P(W, -GD, -1), P(W, -2, -1), P(W, -2, -GH + 3), P(W, -GD + 5, -GH), P(W, -GD, -GH + 4)], shade(c, .7));
      s += "</g>";
    }

    /* Hangers */
    [22, 92, 160, 232].forEach((u, n) => {
      s += '<g class="sh"' + dl(.98 + n * .06, ";--ty:-9px") + ">"
        + pg([P(u, -GD, -1.1), P(u + 3.2, -GD, -1.1), P(u + 3.2, -2, -1.1), P(u, -2, -1.1)], "#AEB8C3")
        + pg([P(u, -GD, -1), P(u + 3.2, -GD, -1), P(u + 3.2, -GD, -4.4), P(u, -GD, -4.4)], "#8E99A6") + "</g>";
    });

    /* Downspout */
    const u0 = W - 36, u1 = W - 21, hb = FB + 3, vs = -9;
    s += '<g class="grow"' + dl(1.05) + ">"
      + pg([P(u1, vs, -GH), P(u1, -1, -GH), P(u1, -1, hb), P(u1, vs, hb)], shade(c, .7))
      + pg([P(u0, vs, -GH), P(u1, vs, -GH), P(u1, vs, hb), P(u0, vs, hb)], c)
      + pg([P(u0, vs, -GH), P(u0 + 3.4, vs, -GH), P(u0 + 3.4, vs, hb), P(u0, vs, hb)], shade(c, 1.15))
      + [-34, -52].map(h => pg([P(u0 - .8, vs - .5, h), P(u1 + .8, vs - .5, h), P(u1 + .8, vs - .5, h - 3), P(u0 - .8, vs - .5, h - 3)], shade(c, .6))).join("")
      + "</g>";
    s += '<g class="sh"' + dl(1.6, ";--ty:-10px") + ">"
      + pg([P(u0, vs, hb), P(u1, vs, hb), P(u1, vs - 13, hb - 3), P(u0, vs - 13, hb - 3)], shade(c, .92)) + "</g>";

    /* Water running through */
    s += '<polyline class="flow" pathLength="1" points="' + pt([P(16, -8, -1.6), P(W - 28.5, -8, -1.6), P(W - 28.5, vs, -GH), P(W - 28.5, vs, hb + 2)]) + '" fill="none" stroke="#59B4FF" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"' + dl(1.8) + "/>";
    return s;
  }

  /* ---------- Storm damage: hail, wind, tornado ---------- */
  function storm(type) {
    const base = "#7C6C5B";
    const r = rng(type === "hail" ? 31 : type === "wind" ? 57 : 83);
    const O = [24, 142], U = [.92, .27], V = [.4, -.8], W = 250, L = 126, N = 9, TW = 25, T = 3.4, EX = L / N;
    const P = (u, v, h) => [O[0] + u * U[0] + v * V[0], O[1] + u * U[1] + v * V[1] - (h || 0)];
    const dn = (a, t) => a.map(p => [p[0], p[1] + t]);
    let s = '<defs><filter id="zf" x="-20%" y="-30%" width="140%" height="160%"><feGaussianBlur stdDeviation="6"/></filter>'
      + '<linearGradient id="zs" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#000" stop-opacity=".36"/><stop offset="1" stop-color="#000" stop-opacity="0"/></linearGradient>'
      + '<linearGradient id="zl" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".12"/><stop offset="1" stop-color="#000" stop-opacity=".2"/></linearGradient>'
      + '<linearGradient id="zn" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#2B3442"/><stop offset=".5" stop-color="#7A8899"/><stop offset="1" stop-color="#2B3442"/></linearGradient></defs>';

    /* Storm cloud along the top */
    const puffs = [[8, 4, 24], [38, 0, 28], [74, 6, 26], [112, 0, 30], [152, 6, 27], [192, 0, 30], [232, 6, 28], [272, 0, 30], [314, 6, 28], [344, 2, 26]];
    s += '<g fill="#3B4555">' + puffs.map(c => '<circle cx="' + c[0] + '" cy="' + c[1] + '" r="' + c[2] * .72 + '"/>').join("") + "</g>";
    s += '<g fill="#566277" fill-opacity=".55">' + puffs.map(c => '<circle cx="' + (c[0] + 9) + '" cy="' + (c[1] - 5) + '" r="' + c[2] * .5 + '"/>').join("") + "</g>";

    s += '<g filter="url(#zf)" opacity=".3">' + pg([P(14, -8, -20), P(W + 4, -8, -20), P(W + 26, L * .5, -20), P(36, L * .58, -20)], "#0B1F3A") + "</g>";
    s += pg([P(W, 0), P(W, L), P(W, L, -12), P(W, 0, -12)], "#9FB0C2");
    s += pg([P(0, 0), P(W, 0), P(W, 0, -12), P(0, 0, -12)], "#E4EBF2");
    s += pg([P(0, 0, -10), P(W, 0, -10), P(W, 0, -12), P(0, 0, -12)], "#C5D0DC");
    s += pg([P(0, 0), P(W, 0), P(W, L), P(0, L)], "#C9AA78");
    s += pg([P(0, 0), P(W, 0), P(W, L), P(0, L)], "#58636F");

    const tabs = [];
    for (let i = 0; i < N; i++) {
      const v0 = i * EX, len = Math.min(EX * 1.6, L - v0), off = (i % 2) * TW / 2 + (i % 3 === 1 ? TW * .18 : 0);
      for (let u = -off, j = 0; u < W; u += TW, j++) {
        const a = Math.max(0, u), b = Math.min(W, u + TW);
        if (b - a < 3) continue;
        tabs.push({ i, j, a, b, v0, len });
      }
    }
    const ctr = t => (t.a + t.b) / 2;
    const gone = t => (type === "wind" && t.i >= 5 && ctr(t) > W * .52) || (type === "tornado" && t.v0 >= 4 * EX && ctr(t) > 150);
    const gust = t => type === "wind" && t.i <= 3 && t.i >= 1 && ctr(t) < W * .42 && ((t.i * 7 + t.j * 3) % 4 === 0);

    if (type === "tornado") {
      const ua = Math.min.apply(null, tabs.filter(gone).map(t => t.a)), vb = 4 * EX;
      s += '<g class="reveal">' + pg([P(ua, vb, -5), P(W, vb, -5), P(W, L, -5), P(ua, L, -5)], "#242932");
      for (let x = ua + 10, n = 0; x < W - 6; x += 26, n++) {
        const ve = n === 2 ? L - 30 : L;
        s += pg([P(x + 5, vb, -2), P(x + 5, ve, -2), P(x + 5, ve, -9), P(x + 5, vb, -9)], "#7A5E3D")
          + pg([P(x, vb, -2), P(x + 5, vb, -2), P(x + 5, ve, -2), P(x, ve, -2)], "#A8845A");
      }
      s += "</g>";
    }

    const tab = (t, col, cls, sty, crack) => {
      const g = .5, a = t.a + g, b = t.b - g, v0 = t.v0, v1 = v0 + t.len;
      const top = [P(a, v0), P(b, v0), P(b, v1), P(a, v1)];
      let o = '<g class="' + cls + '"' + sty + ">";
      if (t.i > 0) o += pg([P(a, v0, -T), P(b, v0, -T), P(b, v0 - 6), P(a, v0 - 6)], "url(#zs)");
      o += pg(dn(top, T), shade(col, .55));
      o += pg(top, col, ' stroke="rgba(0,0,0,.28)" stroke-width=".5"');
      o += ln([P(a, v0), P(b, v0)], shade(col, 1.32), .8, ' stroke-opacity=".5"');
      if (crack) o += ln([P(a + (b - a) * .2, v0 + t.len * .7), P(a + (b - a) * .5, v0 + t.len * .4), P(a + (b - a) * .45, v0 + 2), P(a + (b - a) * .8, v0 + 1)], "rgba(0,0,0,.55)", .9);
      return o + "</g>";
    };

    for (let i = 0; i < N; i++) {
      tabs.filter(t => t.i === i).forEach(t => {
        const col = shade(base, 1 + (r() - .5) * .24);
        if (gone(t)) {
          const d = type === "wind" ? .3 + ctr(t) / W * .7 + r() * .25 : .55 + r() * .55;
          s += tab(t, col, "fly", dl(d, ";--fx:" + (70 + r() * 120).toFixed(0) + "px;--fy:" + (-(30 + r() * 90)).toFixed(0) + "px;--fr:" + ((r() - .5) * 420).toFixed(0) + "deg"));
        } else if (gust(t)) {
          s += tab(t, col, "lift", dl(.55 + r() * .5), true);
        } else s += tab(t, col, "st", "", false);
      });
    }

    s += pg([P(0, 0), P(W, 0), P(W, L), P(0, L)], "url(#zl)", ' pointer-events="none"');

    /* Ridge cap */
    const capCol = shade(base, 1.1);
    for (let u = 0, n = 0; u < W; u += 22, n++) {
      const a = u + .5, b = Math.min(W, u + 22);
      const q = [P(a, L - 9), P(b, L - 9), P(b, L + 1, 3), P(a, L + 1, 3)];
      const away = (type === "wind" && a > W * .6) || (type === "tornado" && a > 150);
      s += '<g class="' + (away ? "fly" : "st") + '"' + (away ? dl(.4 + (a / W) * .6 + r() * .2, ";--fx:" + (60 + r() * 100).toFixed(0) + "px;--fy:" + (-(40 + r() * 60)).toFixed(0) + "px;--fr:" + ((r() - .5) * 360).toFixed(0) + "deg") : "") + ">"
        + pg(dn(q, T + 1), shade(capCol, .55)) + pg(q, capCol, ' stroke="rgba(0,0,0,.3)" stroke-width=".5"')
        + ln([P(a, L - 9), P(b, L - 9)], shade(capCol, 1.3), .8, ' stroke-opacity=".5"') + "</g>";
    }

    /* Roof vent: soft metal shows dents */
    const vu = 62, vv = 70;
    s += pg([P(vu, vv, 0), P(vu + 18, vv, 0), P(vu + 18, vv, 9), P(vu, vv, 9)], "#8693A1")
      + pg([P(vu + 18, vv, 0), P(vu + 18, vv + 12, 0), P(vu + 18, vv + 12, 9), P(vu + 18, vv, 9)], "#6F7C8B")
      + pg([P(vu, vv, 9), P(vu + 18, vv, 9), P(vu + 18, vv + 12, 9), P(vu, vv + 12, 9)], "#AAB4BF")
      + [3, 5.5, 8].map(h => ln([P(vu + 1.5, vv, h), P(vu + 16.5, vv, h)], "#5E6B7A", .8)).join("");

    if (type === "hail") {
      const hits = [];
      for (let q = 0; q < 20; q++) hits.push([14 + r() * (W - 30), 10 + r() * (L - 22)]);
      hits.forEach((h, q) => {
        const c = P(h[0], h[1]), d = .25 + q * .085;
        s += '<g class="hit"' + dl(d + .32) + '><ellipse cx="' + f1(c[0]) + '" cy="' + f1(c[1]) + '" rx="4.4" ry="2.5" fill="#1D1A17" fill-opacity=".82"/>'
          + '<ellipse cx="' + f1(c[0]) + '" cy="' + f1(c[1]) + '" rx="2.6" ry="1.3" fill="#fff" fill-opacity=".14"/>'
          + (q % 5 === 0 ? ln([[c[0] - 5, c[1] - 3], [c[0] - 1, c[1] + 1], [c[0] + 2, c[1] - 2], [c[0] + 6, c[1] + 2]], "rgba(0,0,0,.6)", .9) : "") + "</g>";
      });
      [[5, 3], [11, 7], [14, 3]].forEach((p, q) => {
        const c = P(vu + p[0], vv + p[1], 9);
        s += '<ellipse class="hit"' + dl(1.3 + q * .15) + ' cx="' + f1(c[0]) + '" cy="' + f1(c[1]) + '" rx="2.6" ry="1.5" fill="#6F7C8B"/>';
      });
      hits.forEach((h, q) => {
        const c = P(h[0], h[1]), d = .25 + q * .085;
        s += '<g class="stone"' + dl(d, ";--hx:-34px;--hy:-120px") + '><circle cx="' + f1(c[0]) + '" cy="' + f1(c[1]) + '" r="3.3" fill="#EAF3FF" stroke="#AFC6DD" stroke-width=".8"/>'
          + '<circle cx="' + f1(c[0] - 1) + '" cy="' + f1(c[1] - 1) + '" r="1" fill="#fff"/></g>';
      });
    }

    if (type === "wind") {
      [52, 84, 118, 152, 186].forEach((y, n) => {
        s += '<path class="gust" pathLength="1" d="M-14 ' + y + " C 90 " + (y - 26) + " 170 " + (y + 22) + " 240 " + (y - 6) + " S 320 " + (y - 20) + " 360 " + (y + 4) + '" fill="none" stroke="#fff" stroke-width="1.8" stroke-linecap="round"' + dl(n * .16) + "/>";
      });
    }

    if (type === "tornado") {
      const cx = 268;
      let f = '<g class="tw"' + dl(.1) + '><g class="sway">';
      for (let i = 8; i >= 0; i--) f += '<ellipse cx="' + cx + '" cy="' + (18 + i * 14) + '" rx="' + (50 - i * 5) + '" ry="' + (8 - i * .45).toFixed(1) + '" fill="url(#zn)" fill-opacity=".93" stroke="#9AA9BC" stroke-opacity=".22"/>';
      for (let q = 0; q < 11; q++) {
        const yy = 32 + q * 10, rx = 50 - ((yy - 18) / 14) * 5, fill = q % 3 === 0 ? "#2A2622" : shade(base, .8 + (q % 2) * .3);
        f += '<g class="ox" style="--ra:' + Math.max(7, rx * .95).toFixed(0) + "px;--od:" + (-q * .13).toFixed(2) + 's"><g class="oy" style="--od:' + (-q * .13 + .15).toFixed(2) + 's"><g class="spin">'
          + '<rect x="' + (cx - 4) + '" y="' + (yy - 1.8) + '" width="8" height="3.6" fill="' + fill + '"/></g></g></g>';
      }
      s += f + "</g></g>";
    }
    return s;
  }

  /* ---------- Process: how a roof goes on ---------- */
  const PSTEPS = {
    reroof: [
      { k: "tear", t: "Tear-off", d: "The old shingles and underlayment come off, down to the wood deck.", ms: 3000 },
      { k: "sweep", t: "Nail sweep and deck check", d: "A magnet sweep picks up loose nails. Soft or damaged wood is replaced, so the new roof has a solid base.", ms: 3900 },
      { k: "drip", t: "Drip edge", d: "A metal edge along the eaves sends water off the roof and protects the edge of the deck. Many codes call for it.", ms: 2300 },
      { k: "iw", t: "Ice and water barrier", d: "A self-sealing membrane goes along the eaves, where ice dams and backed-up water cause leaks. Valleys, vents and chimneys get it too.", ms: 2900 },
      { k: "synth", t: "Synthetic underlayment", d: "Rolled out over the rest of the deck, overlapped and fastened. A second layer of protection under the shingles.", ms: 3000 },
      { k: "start", t: "Starter strip", d: "A row of starter shingles along the eaves seals the first course and the edge.", ms: 2600 },
      { k: "shing", t: "Shingles, nailed course by course", d: "Each course is nailed in the shingle's nailing area, with the number of nails the maker's instructions call for.", ms: 3900 },
      { k: "ridge", t: "Ridge cap", d: "Cap shingles finish the ridge and cover the top row of nails.", ms: 2800 }
    ],
    newroof: [
      { k: "deck", t: "Roof deck", d: "Wood panels are nailed across the rafters. Everything else goes on top of this.", ms: 3000 },
      { k: "drip", t: "Drip edge", d: "A metal edge along the eaves sends water off the roof and protects the edge of the deck. Many codes call for it.", ms: 2300 },
      { k: "iw", t: "Ice and water barrier", d: "A self-sealing membrane goes along the eaves, where ice dams and backed-up water cause leaks. Valleys, vents and chimneys get it too.", ms: 2900 },
      { k: "synth", t: "Synthetic underlayment", d: "Rolled out over the rest of the deck, overlapped and fastened. A second layer of protection under the shingles.", ms: 3000 },
      { k: "start", t: "Starter strip", d: "A row of starter shingles along the eaves seals the first course and the edge.", ms: 2600 },
      { k: "shing", t: "Shingles, nailed course by course", d: "Each course is nailed in the shingle's nailing area, with the number of nails the maker's instructions call for.", ms: 3900 },
      { k: "ridge", t: "Ridge cap", d: "Cap shingles finish the ridge and cover the top row of nails.", ms: 2800 }
    ]
  };

  function proc(path, step, base, gr) {
    const steps = PSTEPS[path], cur = steps[step].k;
    const has = k => steps.some((x, i) => x.k === k && i <= step);
    const now = k => cur === k;
    const r = rng(parseInt(base.slice(1), 16) % 9973 + 11), sr = rng(parseInt(base.slice(1), 16) % 7919 + 5), wr = rng(23);
    const O = [24, 134], U = [.92, .27], V = [.4, -.8], W = 250, L = 126, N = 9, EX = L / N, TW = 25, T = 3.4;
    const P = (u, v, h) => [O[0] + u * U[0] + v * V[0], O[1] + u * U[1] + v * V[1] - (h || 0)];
    const dn = (a, t) => a.map(p => [p[0], p[1] + t]);
    const grp = (anim, c, d, x, inner) => anim ? '<g class="' + c + '"' + dl(d, x || "") + ">" + inner + "</g>" : inner;

    let s = '<defs><filter id="pf" x="-20%" y="-30%" width="140%" height="160%"><feGaussianBlur stdDeviation="6"/></filter>'
      + '<linearGradient id="pn" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#000" stop-opacity=".36"/><stop offset="1" stop-color="#000" stop-opacity="0"/></linearGradient>'
      + '<linearGradient id="pk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".13"/><stop offset="1" stop-color="#000" stop-opacity=".18"/></linearGradient></defs>';
    s += '<g filter="url(#pf)" opacity=".3">' + pg([P(14, -8, -20), P(W + 4, -8, -20), P(W + 26, L * .5, -20), P(36, L * .58, -20)], "#0B1F3A") + "</g>";
    s += pg([P(W, 0), P(W, L), P(W, L, -12), P(W, 0, -12)], "#9FB0C2");
    s += pg([P(0, 0), P(W, 0), P(W, 0, -12), P(0, 0, -12)], "#E4EBF2");
    s += pg([P(0, 0, -10), P(W, 0, -10), P(W, 0, -12), P(0, 0, -12)], "#C5D0DC");
    const plane = [P(0, 0), P(W, 0), P(W, L), P(0, L)];

    /* Roof deck */
    const panels = anim => {
      let o = "";
      for (let rr = 0; rr < 2; rr++) for (let c = 0; c < 4; c++) {
        const q = rr * 4 + c, col = shade("#C9AA78", 1 + (wr() - .5) * .1);
        const poly = [P(c * 62.5, rr * 63), P((c + 1) * 62.5, rr * 63), P((c + 1) * 62.5, (rr + 1) * 63), P(c * 62.5, (rr + 1) * 63)];
        const g = pg(poly, col, ' stroke="rgba(0,0,0,.3)" stroke-width=".7"')
          + ln([P(c * 62.5 + 6, rr * 63 + 20), P((c + 1) * 62.5 - 8, rr * 63 + 24)], "rgba(120,86,40,.28)", .7)
          + ln([P(c * 62.5 + 10, rr * 63 + 44), P((c + 1) * 62.5 - 6, rr * 63 + 40)], "rgba(120,86,40,.22)", .7);
        o += grp(anim, "sh", .3 + q * .22, ";--ty:-34px", g);
      }
      return o;
    };
    if (path === "newroof" && step === 0) {
      s += pg(plane, "#5E4A33");
      for (let u = 6; u < W; u += 31) s += ln([P(u, 0), P(u, L)], "#8A6B43", 3);
      s += panels(true);
    } else s += panels(false);

    /* Re-roof: tear-off and sweep */
    const patch = [P(64, 48), P(110, 48), P(110, 82), P(64, 82)];
    const stub = (u, v) => { const p = P(u, v); return '<line x1="' + f1(p[0]) + '" y1="' + f1(p[1]) + '" x2="' + f1(p[0]) + '" y2="' + f1(p[1] - 4.2) + '" stroke="#59636D" stroke-width="1.1"/><circle cx="' + f1(p[0]) + '" cy="' + f1(p[1] - 4.4) + '" r="1.5" fill="#6B7783"/>'; };
    const nails = [];
    if (path === "reroof" && step <= 1) {
      for (let q = 0; q < 44; q++) nails.push([6 + wr() * (W - 12), 4 + wr() * (L - 8)]);
      const dmg = pg(patch, "#8A7150", ' stroke="rgba(0,0,0,.35)" stroke-width=".8"') + ln([P(72, 58), P(90, 70), P(84, 78)], "rgba(0,0,0,.45)", .9) + ln([P(98, 54), P(92, 66)], "rgba(0,0,0,.4)", .8);
      if (step === 0) {
        s += dmg + nails.map(n => stub(n[0], n[1])).join("");
      } else {
        s += '<g class="vanish"' + dl(2.1) + ">" + dmg + "</g>";
        nails.forEach(n => { s += '<g class="vanish"' + dl(.35 + (n[0] / W) * 1.6) + ">" + stub(n[0], n[1]) + "</g>"; });
        s += '<g class="an"' + dl(2.3) + ">" + pg(patch, "#DCC291", ' stroke="rgba(0,0,0,.32)" stroke-width=".8"') + [[68, 52], [106, 52], [68, 78], [106, 78]].map(c => { const p = P(c[0], c[1]); return '<circle cx="' + f1(p[0]) + '" cy="' + f1(p[1]) + '" r=".9" fill="#59636D"/>'; }).join("") + "</g>";
        const m0 = P(-4, -4, 5), m1 = P(-4, L + 4, 5);
        s += '<g class="mag" style="--mx:' + f1(W * U[0] + 8) + "px;--my:" + f1(W * U[1] + 2) + 'px">' + ln([m0, m1], "#5C6874", 5.4, ' stroke-linecap="round"')
          + ln([m0, [m0[0] + (m1[0] - m0[0]) * .1, m0[1] + (m1[1] - m0[1]) * .1]], "#D64545", 5.6, ' stroke-linecap="round"') + ln([m1, [m1[0] - (m1[0] - m0[0]) * .1, m1[1] - (m1[1] - m0[1]) * .1]], "#D64545", 5.6, ' stroke-linecap="round"') + "</g>";
      }
    } else if (path === "reroof") {
      s += pg(patch, "#DCC291", ' stroke="rgba(0,0,0,.32)" stroke-width=".8"') + [[68, 52], [106, 52], [68, 78], [106, 78]].map(c => { const p = P(c[0], c[1]); return '<circle cx="' + f1(p[0]) + '" cy="' + f1(p[1]) + '" r=".9" fill="#59636D"/>'; }).join("");
    }

    /* Tab geometry shared by the old and new roof */
    const course = i => {
      const v0 = i * EX, len = Math.min(EX * 1.6, L - v0), off = (i % 2) * TW / 2 + (i % 3 === 1 ? TW * .18 : 0), out = [];
      for (let u = -off, j = 0; u < W; u += TW, j++) {
        const a = Math.max(0, u), b = Math.min(W, u + TW);
        if (b - a < 3) continue;
        out.push({ i, j, a, b, v0, len });
      }
      return out;
    };
    const tab = (t, col, cls, sty, speck) => {
      const g = .5, a = t.a + g, b = t.b - g, v0 = t.v0, v1 = v0 + t.len, top = [P(a, v0), P(b, v0), P(b, v1), P(a, v1)];
      let o = '<g class="' + cls + '"' + sty + ">";
      if (t.i > 0) o += pg([P(a, v0, -T), P(b, v0, -T), P(b, v0 - 6), P(a, v0 - 6)], "url(#pn)");
      o += pg(dn(top, T), shade(col, .55)) + pg(top, col, ' stroke="rgba(0,0,0,.28)" stroke-width=".5"')
        + ln([P(a, v0), P(b, v0)], shade(col, 1.32), .8, ' stroke-opacity=".5"');
      if (speck && gr) for (let q = 0; q < 5; q++) {
        const c = P(a + 1.5 + sr() * (b - a - 3), v0 + 1 + sr() * Math.min(EX - 2, t.len - 2));
        o += '<circle cx="' + f1(c[0]) + '" cy="' + f1(c[1]) + '" r="' + f1(.5 + sr() * .5) + '" fill="' + gr[q % gr.length] + '" fill-opacity=".8"/>';
      }
      return o + "</g>";
    };
    if (path === "reroof" && step === 0) {
      for (let i = 0; i < N; i++) course(i).forEach((t, n) => { s += tab(t, shade("#7B756C", 1 + (r() - .5) * .24), "old", dl((N - 1 - i) * .11 + (n % 5) * .02), false); });
    }

    /* Drip edge */
    if (has("drip")) {
      const d = pg([P(0, -.8), P(W, -.8), P(W, 4.5), P(0, 4.5)], "#DDE4EC", ' stroke="rgba(0,0,0,.2)" stroke-width=".5"')
        + pg([P(0, -.8, 0), P(W, -.8, 0), P(W, -.8, -5.5), P(0, -.8, -5.5)], "#B7C2CE");
      s += grp(now("drip"), "an", .3, ";--ty:-10px", d);
    }
    /* Ice and water barrier */
    if (has("iw")) {
      if (now("iw")) {
        for (let q = 0; q < 3; q++) s += '<g class="sh"' + dl(.3 + q * .38, ";--tx:-26px;--ty:-6px") + ">" + pg([P(q * 83.4, 3.5), P((q + 1) * 83.4 + .4, 3.5), P((q + 1) * 83.4 + .4, 30), P(q * 83.4, 30)], "#2E353D", ' stroke="rgba(255,255,255,.12)" stroke-width=".6"') + "</g>";
      } else s += pg([P(0, 3.5), P(W, 3.5), P(W, 30), P(0, 30)], "#2E353D");
    }
    /* Synthetic underlayment */
    if (has("synth")) {
      for (let c = 0; c < 3; c++) {
        const v0 = 24 + c * 34, v1 = Math.min(L, v0 + 38), col = c % 2 ? "#929DA9" : "#88939F";
        let g = pg([P(0, v0), P(W, v0), P(W, v1), P(0, v1)], col, ' stroke="rgba(0,0,0,.2)" stroke-width=".6"')
          + ln([P(0, v0 + 9), P(W, v0 + 9)], "rgba(255,255,255,.4)", .6, ' stroke-dasharray="5 4"');
        for (let u = 16; u < W; u += 36) for (let k = 0; k < 2; k++) { const p = P(u + k * 18, v0 + 20 + k * 3); g += '<circle cx="' + f1(p[0]) + '" cy="' + f1(p[1]) + '" r=".95" fill="#F2F6FA"/>'; }
        s += grp(now("synth"), "sh", .25 + c * .5, ";--tx:-40px;--ty:-8px", g);
      }
    }
    /* Starter strip */
    if (has("start")) {
      for (let q = 0, u = 0; u < W; u += 41, q++) {
        const b = Math.min(W, u + 40.2), g = pg([P(u, 0), P(b, 0), P(b, 9), P(u, 9)], shade(base, .72), ' stroke="rgba(0,0,0,.3)" stroke-width=".5"') + ln([P(u, 6.8), P(b, 6.8)], "rgba(255,255,255,.35)", .7);
        s += grp(now("start"), "sh", .25 + q * .17, ";--ty:-12px", g);
      }
    }
    /* Shingles, with a flash of nails on each course */
    if (has("shing")) {
      for (let i = 0; i < N; i++) {
        course(i).forEach((t, n) => {
          const col = shade(base, 1 + (r() - .5) * .26);
          s += now("shing") ? tab(t, col, "sh", dl(.3 + i * .22 + n * .01), true) : tab(t, col, "st", "", true);
        });
        if (now("shing")) {
          const vn = i === N - 1 ? 118.5 : i * EX + EX * 1.28;
          let g = "";
          for (let u = 8 + (i % 2) * 9; u < W - 4; u += 19.5) { const p = P(u, vn); g += '<circle cx="' + f1(p[0]) + '" cy="' + f1(p[1]) + '" r="1.15" fill="#F2F6FA" stroke="#55606B" stroke-width=".45"/>'; }
          s += '<g class="nl"' + dl(.55 + i * .22) + ">" + g + "</g>";
        }
      }
      s += pg(plane, "url(#pk)", ' pointer-events="none"');
    }
    /* Ridge cap */
    if (has("ridge")) {
      const capCol = shade(base, 1.1);
      for (let u = 0, n = 0; u < W; u += 22, n++) {
        const a = u + .5, b = Math.min(W, u + 22), q = [P(a, L - 9), P(b, L - 9), P(b, L + 1, 3), P(a, L + 1, 3)];
        const g = pg(dn(q, T + 1), shade(capCol, .55)) + pg(q, capCol, ' stroke="rgba(0,0,0,.3)" stroke-width=".5"') + ln([P(a, L - 9), P(b, L - 9)], shade(capCol, 1.3), .8, ' stroke-opacity=".5"');
        s += grp(now("ridge"), "sh", .25 + n * .1, ";--ty:-20px", g);
      }
    }
    return s;
  }

  const OCC = [
        { n: "Onyx Black", c: "#2A2C31", g: ["#4D5058", "#131417", "#383B41"] },
        { n: "Estate Gray", c: "#666B66", g: ["#2E3030", "#8E958D", "#7C8C80"] },
        { n: "Sierra Gray", c: "#959A9F", g: ["#D8DBDE", "#FFFFFF", "#2B2D30"] },
        { n: "Driftwood", c: "#75684F", g: ["#4B3D2F", "#8D9C7E", "#B89B64"] },
        { n: "Teak", c: "#6A5236", g: ["#B48E52", "#7B5331", "#7C7971"] },
        { n: "Brownwood", c: "#4B3629", g: ["#241812", "#8B6544", "#C19B5F"] }
  ];

  const SCENES = {
    roof: {
      aria: "Roofing animation. Activate to see new shingles go on in another color.", group: "Shingle color",
      colors: OCC,
      build: (c, o) => roof(c, false, o.g), name: n => n + " shingles"
    },
    repair: {
      aria: "Roof repair animation. Activate to see worn shingles replaced to match another color.", group: "Roof color to match",
      colors: OCC,
      build: (c, o) => roof(c, true, o.g), name: n => "Matched to " + n
    },
    gutter: {
      aria: "Gutter animation. Activate to see gutters installed in another color.", group: "Gutter color",
      colors: [{ n: "White", c: "#F1F4F8" }, { n: "Brown", c: "#6A4A34" }, { n: "Black", c: "#2A2D33" }, { n: "Gray", c: "#8C949E" }],
      build: gutter, name: n => n + " gutters"
    }
  };

  const els = Array.prototype.slice.call(document.querySelectorAll('.scene[data-scene]:not([data-scene="storm"]):not([data-scene="proc"])'));
  const io = "IntersectionObserver" in window ? new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting) { const el = e.target; io.unobserve(el); setTimeout(() => el.classList.add("go"), el._delay || 0); }
  }), { threshold: .4 }) : null;

  els.forEach((el, idx) => {
    const cfg = SCENES[el.dataset.scene];
    let ci = 0;
    el.innerHTML = '<button type="button" class="scene__stage">'
      + '<svg viewBox="' + (cfg.vb || "0 0 340 240") + '" aria-hidden="true" focusable="false"></svg><span class="sr">' + cfg.aria + ' </span>'
      + '<span class="scene__hint"><span class="t-touch">Tap to change color</span><span class="t-hover">Click to change color</span></span></button>'
      + '<div class="scene__colors" role="group" aria-label="' + cfg.group + '">'
      + cfg.colors.map(c => '<button type="button" class="chip" style="--c:' + c.c + '" aria-pressed="false" aria-label="' + c.n + '"></button>').join("")
      + '<span class="scene__name" aria-live="polite"></span></div>';
    const svg = el.querySelector("svg"), chips = Array.prototype.slice.call(el.querySelectorAll(".chip")), nameEl = el.querySelector(".scene__name");
    function draw(go) {
      el.classList.remove("go");
      svg.innerHTML = cfg.build(cfg.colors[ci].c, cfg.colors[ci]);
      chips.forEach((b, i) => b.setAttribute("aria-pressed", i === ci ? "true" : "false"));
      nameEl.textContent = cfg.name(cfg.colors[ci].n);
      if (go) { void svg.getBoundingClientRect(); requestAnimationFrame(() => requestAnimationFrame(() => el.classList.add("go"))); }
    }
    const touch = () => { el.classList.add("touched"); if (io) io.unobserve(el); };
    el.querySelector(".scene__stage").addEventListener("click", () => { ci = (ci + 1) % cfg.colors.length; touch(); draw(true); });
    chips.forEach((b, i) => b.addEventListener("click", () => { ci = i; touch(); draw(true); }));
    draw(false);
    el._delay = idx * 140;
    if (io) io.observe(el); else el.classList.add("go");
  });

  /* ---------- Storm section: tabs, scene and notes ---------- */
  const STORMS = [
    {
      key: "hail", tab: "Hail", title: "Hail damage",
      lead: "Hail bruises and cracks shingles. Some of it is easy to spot from the ground, and some is not.",
      see: [
        "Dark, round spots or dents on the shingles, sometimes soft to the touch like a bruise",
        "Granules knocked off at the hit, leaving a dark or shiny patch",
        "Cracks or splits in shingles",
        "Dents in gutters, downspouts, vents and flashing",
        "A pile of granules where a downspout ends (a small amount is normal, especially on a newer roof)"
      ],
      first: [
        "Stay off the roof. Look from the ground, with binoculars if you have them.",
        "Take dated photos of the roof, gutters, vents and anything else that is dented.",
        "Have a roofer inspect it. Hail damage can be hard to see, and worn shingles can look like hail damage when they are not.",
        "Ask your insurance company how and when to report a claim, and check your policy for deadlines."
      ],
      repair: { pro: ["Costs less and is quicker when only a few shingles are damaged", "Leaves the rest of a sound roof as it is"], con: ["Patching does not fix a roof that was hit all over", "New shingles may not match the color of weathered ones"] },
      replace: { pro: ["Fixes widespread and hidden damage in one job", "One even roof, with new materials and their own warranty"], con: ["Costs more and takes more time", "More than you need if the damage is limited"] }
    },
    {
      key: "wind", tab: "Wind", title: "Wind damage",
      lead: "Wind usually starts at the edges, corners and ridge. Shingles that lift or crease can fail later, even if they stay on.",
      see: [
        "Missing shingles, sometimes lying in the yard",
        "Lifted, curled or creased shingles, most often at the edges, corners, ridge and around the chimney",
        "Exposed underlayment or bare roof deck",
        "Flashing that is torn or lifted",
        "Damaged gutters, fascia or soffit",
        "Stains on a ceiling, or daylight in the attic"
      ],
      first: [
        "Wait until the wind and lightning have passed. Never go on the roof during or right after a storm.",
        "Look from the ground and take dated photos.",
        "If rain is coming, have a roofer cover bare areas with a tarp. Do not climb up yourself.",
        "Check the attic and ceilings for leaks. Move belongings and catch drips.",
        "Call your insurance company and have the roof inspected."
      ],
      repair: { pro: ["Fast and low cost for a few missing or creased shingles", "Stops a leak quickly"], con: ["Brittle older shingles next to the patch can be the next to fail", "Every creased or unsealed shingle has to be found, not only the missing ones"] },
      replace: { pro: ["Fixes weakened shingles across the whole roof", "One even roof, with new materials"], con: ["Costs more", "More than you need if only one area was hit"] }
    },
    {
      key: "tornado", tab: "Tornado", title: "Tornado damage",
      lead: "Tornado damage can be severe and can affect the structure. Safety comes before the roof.",
      see: [
        "Large sections of roof missing, with the deck torn away or rafters showing",
        "Sagging, shifted or cracked framing",
        "Debris on and around the house, some of it from other buildings",
        "Broken windows, and damage to the chimney, gutters and soffit"
      ],
      first: [
        "Do not go back inside until local officials say it is safe. Watch for gas leaks, downed power lines, broken glass and unstable walls or roofs.",
        "Call 911 for injuries or an emergency.",
        "Take photos and video before any cleanup, then call your insurance company.",
        "Cover openings with a tarp or boards to keep rain out. Ask your insurer what it expects, and save receipts.",
        "Have the structure checked before anyone works on the roof. Your town may require permits for repairs."
      ],
      repair: { pro: ["Can work when the damage is small and the structure is sound"], con: ["Hidden damage from wind and flying debris is easy to miss", "Not an option if the framing or deck is damaged"] },
      replace: { pro: ["Deals with hidden and structural damage", "Gives you a sound, even roof"], con: ["Costs more and takes longer, and may need permits and inspections", "Framing repairs usually have to come first"] }
    }
  ];

  const stormEl = document.querySelector('.scene[data-scene="storm"]');
  if (stormEl) {
    stormEl.innerHTML = '<button type="button" class="scene__stage">'
      + '<svg viewBox="0 0 340 240" aria-hidden="true" focusable="false"></svg><span class="sr">Storm damage animation. Activate to play it again. </span>'
      + '<span class="scene__hint"><span class="t-touch">Tap to replay</span><span class="t-hover">Click to replay</span></span></button>';
    const sSvg = stormEl.querySelector("svg"), tabsEl = document.getElementById("storm-tabs"), infoEl = document.getElementById("storm-info");
    const li = a => a.map(x => "<li>" + x + "</li>").join("");
    const pc = o => '<ul class="pc">' + o.pro.map(x => '<li class="pro"><span class="tag">Pro</span><span>' + x + "</span></li>").join("")
      + o.con.map(x => '<li class="con"><span class="tag">Con</span><span>' + x + "</span></li>").join("") + "</ul>";
    let si = 0;
    const sopen = [true, false, false];
    tabsEl.innerHTML = STORMS.map((t, i) => '<button type="button" role="tab" class="storm-tab" id="storm-tab-' + i + '" aria-controls="storm-info" aria-selected="false" tabindex="-1">' + t.tab + "</button>").join("");
    const tabBtns = Array.prototype.slice.call(tabsEl.children);
    function showStorm(i, go) {
      si = i;
      const t = STORMS[i];
      stormEl.classList.remove("go");
      sSvg.innerHTML = storm(t.key);
      tabBtns.forEach((b, j) => { b.setAttribute("aria-selected", j === i ? "true" : "false"); b.tabIndex = j === i ? 0 : -1; });
      infoEl.setAttribute("aria-labelledby", "storm-tab-" + i);
      const o = n => sopen[n] ? " open" : "";
      infoEl.innerHTML = "<h3>" + t.title + '</h3><p class="lead">' + t.lead + "</p>"
        + '<details class="acc" data-i="0"' + o(0) + "><summary>What you may see</summary><ul>" + li(t.see) + "</ul></details>"
        + '<details class="acc" data-i="1"' + o(1) + "><summary>What to do first</summary><ol>" + li(t.first) + "</ol></details>"
        + '<details class="acc" data-i="2"' + o(2) + '><summary>Repair or replace?</summary><div class="rr__grid"><div><h5>Repair</h5>' + pc(t.repair) + "</div><div><h5>Replace</h5>" + pc(t.replace) + "</div></div></details>";
      Array.prototype.forEach.call(infoEl.querySelectorAll("details"), d => d.addEventListener("toggle", () => { sopen[+d.dataset.i] = d.open; }));
      if (go) { void sSvg.getBoundingClientRect(); requestAnimationFrame(() => requestAnimationFrame(() => stormEl.classList.add("go"))); }
    }
    const stormTouch = () => { stormEl.classList.add("touched"); if (io) io.unobserve(stormEl); };
    tabBtns.forEach((b, i) => {
      b.addEventListener("click", () => { stormTouch(); showStorm(i, true); });
      b.addEventListener("keydown", e => {
        const k = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
        if (!k) return;
        e.preventDefault(); stormTouch();
        const j = (si + k + STORMS.length) % STORMS.length;
        showStorm(j, true); tabBtns[j].focus();
      });
    });
    stormEl.querySelector(".scene__stage").addEventListener("click", () => { stormTouch(); showStorm(si, true); });
    showStorm(0, false);
    stormEl._delay = 0;
    if (io) io.observe(stormEl); else stormEl.classList.add("go");
  }

  /* ---------- Process section ---------- */
  const procEl = document.querySelector('.scene[data-scene="proc"]');
  if (procEl) {
    procEl.innerHTML = '<button type="button" class="scene__stage">'
      + '<svg viewBox="0 0 340 240" aria-hidden="true" focusable="false"></svg><span class="sr">Roof installation animation. Activate to replay this step. </span>'
      + '<span class="scene__hint"><span class="t-touch">Tap to replay this step</span><span class="t-hover">Click to replay this step</span></span></button>'
      + '<div class="scene__colors" role="group" aria-label="Shingle color">'
      + OCC.map(c => '<button type="button" class="chip" style="--c:' + c.c + '" aria-pressed="false" aria-label="' + c.n + '"></button>').join("")
      + '<span class="scene__name" aria-live="polite"></span></div>';
    const pSvg = procEl.querySelector("svg"), pChips = Array.prototype.slice.call(procEl.querySelectorAll(".chip")), pName = procEl.querySelector(".scene__name");
    const pTabs = document.getElementById("proc-tabs"), pList = document.getElementById("proc-steps");
    const reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const PATHS = [["reroof", "Re-roof"], ["newroof", "New roof"]];
    let ppath = "reroof", psi = 0, pci = 1, ptimer = 0, pbtns = [];

    pTabs.innerHTML = PATHS.map(p => '<button type="button" class="work-tab" data-p="' + p[0] + '" aria-pressed="false">' + p[1] + "</button>").join("")
      + '<button type="button" class="work-tab proc-play">Play all</button>';
    const pTabBtns = Array.prototype.slice.call(pTabs.querySelectorAll("[data-p]"));

    function buildList() {
      pList.innerHTML = PSTEPS[ppath].map((st, i) => '<li><button type="button" class="step"><span class="step__n">' + (i + 1) + '</span><span class="step__b"><b>' + st.t + "</b><span>" + st.d + "</span></span></button></li>").join("");
      pbtns = Array.prototype.slice.call(pList.querySelectorAll(".step"));
      pbtns.forEach((b, i) => b.addEventListener("click", () => { pstop(); psi = i; pdraw(true); const r = procEl.getBoundingClientRect(); if (r.top < 70 || r.bottom > window.innerHeight) procEl.scrollIntoView({ block: "center", behavior: reduce ? "auto" : "smooth" }); }));
    }
    function pdraw(go) {
      procEl.classList.remove("go");
      const n = PSTEPS[ppath].length, c = OCC[pci];
      pSvg.innerHTML = proc(ppath, psi, c.c, c.g);
      pbtns.forEach((b, i) => { if (i === psi) b.setAttribute("aria-current", "step"); else b.removeAttribute("aria-current"); });
      pChips.forEach((b, i) => b.setAttribute("aria-pressed", i === pci ? "true" : "false"));
      pTabBtns.forEach(b => b.setAttribute("aria-pressed", b.dataset.p === ppath ? "true" : "false"));
      pName.textContent = "Step " + (psi + 1) + " of " + n + ": " + PSTEPS[ppath][psi].t;
      if (go) { void pSvg.getBoundingClientRect(); requestAnimationFrame(() => requestAnimationFrame(() => procEl.classList.add("go"))); }
    }
    function pstop() { clearTimeout(ptimer); procEl.classList.add("touched"); if (pio) pio.unobserve(procEl); }
    function pplay() {
      pstop();
      if (reduce) { psi = PSTEPS[ppath].length - 1; pdraw(true); return; }
      psi = 0; pdraw(true);
      const tick = () => { ptimer = setTimeout(() => { if (psi < PSTEPS[ppath].length - 1) { psi++; pdraw(true); tick(); } }, PSTEPS[ppath][psi].ms); };
      tick();
    }
    const pio = "IntersectionObserver" in window ? new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { pio.unobserve(procEl); pplay(); } }), { threshold: .45 }) : null;

    pTabBtns.forEach(b => b.addEventListener("click", () => { ppath = b.dataset.p; buildList(); pplay(); }));
    pTabs.querySelector(".proc-play").addEventListener("click", () => pplay());
    pChips.forEach((b, i) => b.addEventListener("click", () => { pstop(); pci = i; pdraw(true); }));
    procEl.querySelector(".scene__stage").addEventListener("click", () => { pstop(); pdraw(true); });

    buildList();
    psi = reduce ? PSTEPS[ppath].length - 1 : 0;
    pdraw(reduce);
    if (pio && !reduce) pio.observe(procEl);
  }

  const lic = document.getElementById("license");
  if (lic) {
    if (SITE.license) lic.textContent = SITE.license;
    else if (/(^|\.)rdsulzberger(inc|roofing)\.com$/i.test(location.hostname)) lic.parentElement.hidden = true;
    else { const t = document.createElement("span"); t.className = "todo"; t.textContent = "[Agregar número de licencia de techos de Illinois]"; lic.appendChild(t); }
  }
})();

/* ------------------------------------------------------------------
   Roof color tool. The photo is drawn on a canvas in the visitor's own
   browser and never uploaded. The visitor traces the roof, and the
   traced area is recolored while keeping the photo's own shadows and
   shingle lines. Colors are approximate.
------------------------------------------------------------------- */
(function () {
  const OCA = [
    { n: "Onyx Black", c: "#2A2C31", g: ["#4D5058", "#131417", "#383B41"], l: "Duration, Oakridge, Supreme", d: "Black, from a mix of dark gray and black granules." },
    { n: "Estate Gray", c: "#666B66", g: ["#2E3030", "#8E958D", "#7C8C80"], l: "Duration, Oakridge, Supreme", d: "Medium gray, from light, medium and dark greenish-gray granules." },
    { n: "Williamsburg Gray", c: "#5A5E62", g: ["#3A3D40", "#7F8488", "#6A6F72"], l: "Duration", d: "Medium-dark gray." },
    { n: "Sierra Gray", c: "#959A9F", g: ["#D8DBDE", "#FFFFFF", "#2B2D30"], l: "Duration", d: "Light gray, from light gray, white and black granules." },
    { n: "Midnight Plum", c: "#4E4858", g: ["#6C5B82", "#9EA2AE", "#2C2A33"], l: "Duration", d: "Deep gray with violet tones and touches of silver." },
    { n: "Chateau Green", c: "#46574A", g: ["#5E7A5F", "#2F3A33", "#1A1D1B"], l: "Duration", d: "Green, from green, dark gray and black granules." },
    { n: "Driftwood", c: "#75684F", g: ["#4B3D2F", "#8D9C7E", "#B89B64"], l: "Duration, Oakridge, Supreme", d: "Medium brown, from green, gray and brown granules." },
    { n: "Desert Tan", c: "#A38C62", g: ["#C8B183", "#8A6B3F", "#B59B6A"], l: "Oakridge, Supreme", d: "Golden tan, from golden brown and tan granules." },
    { n: "Summer Harvest", c: "#8A7448", g: ["#B79A5B", "#6B5033", "#9A4B34", "#4A5A78"], l: "Duration Designer", d: "Golden tan and brown, from tan, brown, red, blue and black granules." },
    { n: "Teak", c: "#6A5236", g: ["#B48E52", "#7B5331", "#7C7971"], l: "Duration, Oakridge, Supreme", d: "Dark brown, from golden tan, warm brown and gray granules." },
    { n: "Bourbon", c: "#5A4636", g: ["#7A5F48", "#24201D", "#7D7A76"], l: "Duration Designer", d: "Brown, from brown, black and gray granules." },
    { n: "Brownwood", c: "#4B3629", g: ["#241812", "#8B6544", "#C19B5F"], l: "Duration, Oakridge", d: "Dark warm brown, with black, brown and orange granules." },
    { n: "Aged Copper", c: "#594532", g: ["#7E8B6C", "#3F5443", "#B4672F"], l: "Duration Designer", d: "Dark warm brown, with brown, sage green, deep green and orange granules." },
    { n: "Autumn Brown", c: "#70452F", g: ["#B48B4E", "#A5432F", "#523126"], l: "Supreme", d: "Warm reddish brown, from golden tan, red and brown granules." },
    { n: "Terra Cotta", c: "#9C4E33", g: ["#C26A32", "#A23430", "#5F3526"], l: "Duration", d: "Bright red-orange, from orange, red and brown granules." }
  ];
  /* One house only. The real job photo shows when its story may be shown (always in previews, only if approved on the live site). */
  const REAL = { slug: "brick-bungalow-hip-roof-2026", src: "images/work/brick-bungalow-hip-roof-2026/after-1.jpg",
    poly: [[.0586, .4514], [.1071, .4457], [.1429, .4419], [.1786, .4352], [.2143, .4286], [.25, .4229], [.2857, .4181], [.3214, .4143], [.3571, .4086], [.3929, .4029], [.4286, .3981], [.4643, .3933], [.5, .3886], [.5157, .3838], [.5357, .3876], [.5714, .3914], [.6071, .3962], [.6429, .4], [.6786, .4038], [.7143, .4076], [.75, .4114], [.7857, .4162], [.8214, .419], [.8571, .4257], [.8929, .4305], [.9286, .4343], [.9543, .4362], [.9543, .4381], [.9286, .439], [.7857, .439], [.6429, .441], [.5, .4448], [.2857, .4476], [.1071, .4505], [.0586, .4533]] };
  const liveHost = /(^|\.)rdsulzberger(inc|roofing)\.com$/i.test(location.hostname);
  const job = ((typeof SITE !== "undefined" && SITE.stories) || []).filter(x => x.slug === REAL.slug)[0];
  const useReal = !!job && (job.approved || !liveHost);
  const SAMPLE = useReal
    ? { src: REAL.src, color: "", poly: REAL.poly,
        label: "Photo of a brick house with a new brown shingle roof. Pick a color to see a different one.",
        cap: "Finished job" + (job.place ? " in " + job.place : "") + (job.when ? ", " + job.when : "") + ". The colors you try are a preview." }
    : { src: "images/house-3d.jpg", color: "Teak",
        poly: [[.1425, .4467], [.395, .3111], [.5581, .26], [.62, .2911], [.82, .4489], [.8175, .46], [.3075, .6722], [.305, .6667]],
        label: "3D drawing of a brick house. Pick a color.",
        cap: "A 3D drawing of a typical house, not an actual job. The colors you try are a preview." };
  const SAMPLES = [SAMPLE];

  const $ = id => document.getElementById(id);
  const root = $("viz"); if (!root) return;
  const cv = $("viz-canvas"), wrap = $("viz-cvwrap"), ctx = cv.getContext("2d");
  const base = document.createElement("canvas"), bctx = base.getContext("2d", { willReadFrequently: true });
  const out = document.createElement("canvas"), octx = out.getContext("2d");
  const status = $("viz-status"), info = $("viz-info"), sw = $("viz-swatches"), cap = $("viz-cap");
  const cc = $("viz-close"), cctx = cc.getContext("2d");
  const h2r = x => [1, 3, 5].map(i => parseInt(x.slice(i, i + 2), 16));
  window.RC = { OCA: OCA, h2r: h2r, hash: null };
  const hash = (x, y) => { let k = (Math.imul(x, 374761393) + Math.imul(y, 668265263)) | 0; k = Math.imul(k ^ (k >>> 13), 1274126177); return ((k ^ (k >>> 16)) >>> 0) / 4294967296; };

  window.RC.hash = hash;
  let W = 0, H = 0, polys = [], mode = "idle", drag = null, color = null, after = true, hasOut = false, dirty = false, loaded = false, blocked = false;

  /* swatches */
  sw.innerHTML = OCA.map((c, i) => '<button type="button" class="sw" data-i="' + i + '" aria-pressed="false" style="--c:' + c.c + ";--g1:" + c.g[0] + ";--g2:" + c.g[1] + ";--g3:" + c.g[2] + '"><span class="sw__chip"></span><span class="sw__n">' + c.n + "</span></button>").join("");
  const swBtns = Array.prototype.slice.call(sw.querySelectorAll(".sw"));

  function load(src, preset, label, revoke) {
    const img = new Image();
    img.onload = () => {
      const sc = Math.min(1, 1400 / Math.max(img.naturalWidth, img.naturalHeight));
      W = Math.round(img.naturalWidth * sc); H = Math.round(img.naturalHeight * sc);
      base.width = W; base.height = H; bctx.drawImage(img, 0, 0, W, H);
      cv.width = W; cv.height = H;
      wrap.style.maxWidth = Math.round(Math.min(1180, 800 * W / H)) + "px";
      if (preset) { polys = [{ pts: preset.poly.map(q => [q[0] * W, q[1] * H]), closed: true }]; color = OCA.filter(c => c.n === preset.color)[0]; mode = "idle"; }
      else { polys = []; mode = "draw"; }
      after = true; loaded = true; dirty = true;
      cv.setAttribute("aria-label", label);
      cap.textContent = preset ? (preset.cap || "") : "Your own photo. It stays on your device and is never uploaded.";
      if (revoke) URL.revokeObjectURL(src);
      render(); ui();
    };
    img.onerror = () => { status.textContent = "That photo did not open. Try a JPG or PNG."; };
    img.src = src;
  }

  /* recolor the traced area, keeping the photo's own light and shingle lines */
  function recolor() {
    const closed = polys.filter(q => q.closed && q.pts.length >= 3);
    if (!color || !closed.length) { hasOut = false; return; }
    const m = document.createElement("canvas"); m.width = W; m.height = H;
    const mc = m.getContext("2d"); mc.fillStyle = "#fff";
    closed.forEach(q => { mc.beginPath(); q.pts.forEach((t, i) => { if (i) mc.lineTo(t[0], t[1]); else mc.moveTo(t[0], t[1]); }); mc.closePath(); mc.fill(); });
    let md, sd;
    try { md = mc.getImageData(0, 0, W, H).data; sd = bctx.getImageData(0, 0, W, H).data; }
    catch (x) { blocked = true; hasOut = false; return; }
    blocked = false;
    const o = new Uint8ClampedArray(sd);
    let sum = 0, cnt = 0, i;
    for (i = 0; i < md.length; i += 4) if (md[i + 3] > 127) { sum += .299 * sd[i] + .587 * sd[i + 1] + .114 * sd[i + 2]; cnt++; }
    const mean = cnt ? sum / cnt : 128, rgb = h2r(color.c), acc = color.g.map(h2r);
    for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
      i = (y * W + x) * 4;
      const a = md[i + 3]; if (!a) continue;
      let rel = (.299 * sd[i] + .587 * sd[i + 1] + .114 * sd[i + 2]) / mean;
      rel = rel < .3 ? .3 : rel > 1.9 ? 1.9 : rel; rel = 1 + (rel - 1) * (rel > 1 ? .6 : .9);
      let r = rgb[0], g = rgb[1], b = rgb[2];
      const n = hash(x >> 1, y >> 1);
      if (n < .14) { const t = acc[Math.floor(n / .14 * acc.length)]; r += (t[0] - r) * .6; g += (t[1] - g) * .6; b += (t[2] - b) * .6; }
      const lt = .299 * r + .587 * g + .114 * b; r += (lt - r) * .14; g += (lt - g) * .14; b += (lt - b) * .14;
      const k = rel * (.93 + .14 * hash(x + 977, y + 131)), f = a / 255;
      o[i] = sd[i] + (r * k - sd[i]) * f; o[i + 1] = sd[i + 1] + (g * k - sd[i + 1]) * f; o[i + 2] = sd[i + 2] + (b * k - sd[i + 2]) * f;
    }
    out.width = W; out.height = H; octx.putImageData(new ImageData(o, W, H), 0, 0); hasOut = true;
  }

  const px = () => W / (cv.getBoundingClientRect().width || W);
  function outline(fillAll) {
    const s = px();
    polys.forEach(q => {
      if (!q.pts.length) return;
      ctx.beginPath(); q.pts.forEach((t, i) => { if (i) ctx.lineTo(t[0], t[1]); else ctx.moveTo(t[0], t[1]); });
      if (q.closed) { ctx.closePath(); if (fillAll) { ctx.fillStyle = "rgba(77,166,255,.22)"; ctx.fill(); } }
      ctx.lineJoin = "round"; ctx.strokeStyle = "#fff"; ctx.lineWidth = 3.4 * s; ctx.stroke();
      ctx.strokeStyle = "#0B5FB0"; ctx.lineWidth = 1.6 * s; ctx.stroke();
      q.pts.forEach((t, i) => {
        const first = i === 0 && !q.closed && q.pts.length >= 3;
        ctx.beginPath(); ctx.arc(t[0], t[1], (first ? 9 : 6) * s, 0, 6.2832);
        ctx.fillStyle = first ? "#4DA6FF" : "#fff"; ctx.fill(); ctx.lineWidth = 2 * s; ctx.strokeStyle = "#0B5FB0"; ctx.stroke();
      });
    });
  }
  function render(quick) {
    if (!loaded) return;
    if (dirty && !quick) { recolor(); dirty = false; }
    const showOut = after && hasOut && !quick;
    ctx.drawImage(showOut ? out : base, 0, 0);
    if (mode !== "idle") outline(!hasOut || quick);
  }

  function say() {
    const open = polys.filter(q => !q.closed)[0];
    if (!loaded) return "Choose a photo to start.";
    if (blocked) return "Your browser blocked the color preview for this photo. Upload a photo from your device instead.";
    if (mode === "draw") {
      if (!open || !open.pts.length) return "Tap the corners of the roof, one by one.";
      if (open.pts.length < 3) return "Keep tapping the corners of the roof.";
      return "Tap the first point, or press Done, to close the shape.";
    }
    if (mode === "edit") return "Drag the points to fit the roof, then press Done.";
    if (!polys.length) return "Press Add roof section, then tap the corners of the roof.";
    if (!color) return "";
    return after ? "Showing " + color.n + ". Add another roof section if there is more roof." : "Showing your original photo.";
  }
  function ui() {
    const has = polys.length > 0;
    $("viz-add").textContent = mode === "draw" ? "Done" : "Add roof section";
    $("viz-add").disabled = !loaded || mode === "edit";
    $("viz-edit").textContent = mode === "edit" ? "Done editing" : "Edit points";
    $("viz-edit").disabled = !loaded || !has || mode === "draw";
    $("viz-undo").disabled = !has;
    $("viz-clear").disabled = !has;
    $("viz-before").disabled = !hasOut; $("viz-after").disabled = !hasOut;
    $("viz-before").setAttribute("aria-pressed", after ? "false" : "true");
    $("viz-after").setAttribute("aria-pressed", after ? "true" : "false");
    $("viz-save").disabled = !loaded;
    $("viz-ask").disabled = !color;
    cv.classList.toggle("is-active", mode !== "idle");
    swBtns.forEach((b, i) => b.setAttribute("aria-pressed", OCA[i] === color ? "true" : "false"));
    info.innerHTML = color ? "<b>" + color.n + "</b><span>" + color.l + "</span><p>" + color.d + "</p>" : "<p>This is the roof as it is. Pick a color to see a different one.</p>";
    status.textContent = say();
  }

  /* close-up of the shingle: courses, tab slots and granules in the chosen color */
  let ccKey = "";
  function drawClose() {
    const c = color || OCA[1];
    if (ccKey === c.n) return; ccKey = c.n;
    const w = cc.width, h = cc.height, cols = c.g.concat([c.c, c.c]);
    cctx.globalAlpha = 1; cctx.fillStyle = c.c; cctx.fillRect(0, 0, w, h);
    for (let i = 0; i < 6200; i++) {
      const x = hash(i, 7) * w, y = hash(i, 13) * h, r = 1.2 + hash(i, 29) * 2.8;
      cctx.globalAlpha = .5 + hash(i, 53) * .45; cctx.fillStyle = cols[Math.floor(hash(i, 41) * cols.length)];
      cctx.beginPath(); cctx.arc(x, y, r, 0, 6.2832); cctx.fill();
    }
    cctx.globalAlpha = 1;
    const ch = 76, tw = 150, gap = 8;
    for (let row = -1; row * ch < h + ch; row++) {
      const y = row * ch, off = (((row % 2) + 2) % 2) * (tw / 2) - ((((row % 3) + 3) % 3)) * 14;
      cctx.fillStyle = "rgba(8,10,14,.52)";
      for (let x = -tw + off; x < w + tw; x += tw) cctx.fillRect(x + tw - gap / 2, y + ch * .36, gap, ch * .64);
      const g = cctx.createLinearGradient(0, y + ch - 20, 0, y + ch);
      g.addColorStop(0, "rgba(0,0,0,0)"); g.addColorStop(1, "rgba(0,0,0,.5)");
      cctx.fillStyle = g; cctx.fillRect(0, y + ch - 20, w, 20);
      cctx.fillStyle = "rgba(255,255,255,.2)"; cctx.fillRect(0, y + ch, w, 2);
    }
    const lg = cctx.createLinearGradient(0, 0, w, h);
    lg.addColorStop(0, "rgba(255,255,255,.14)"); lg.addColorStop(1, "rgba(0,0,0,.2)");
    cctx.fillStyle = lg; cctx.fillRect(0, 0, w, h);
  }

  function finish() {
    const open = polys.filter(q => !q.closed)[0];
    if (open) { if (open.pts.length >= 3) open.closed = true; else polys.splice(polys.indexOf(open), 1); }
    mode = "idle";
    if (!color && polys.length) color = OCA.filter(c => c.n === "Driftwood")[0];
    after = true; dirty = true; render(); ui();
  }

  /* pointer: add, close and drag points */
  const pos = e => { const r = cv.getBoundingClientRect(); return [(e.clientX - r.left) * W / r.width, (e.clientY - r.top) * H / r.height]; };
  cv.addEventListener("pointerdown", e => {
    if (!loaded || mode === "idle") return;
    e.preventDefault();
    const p = pos(e), R = 16 * px();
    for (let a = 0; a < polys.length; a++) for (let i = 0; i < polys[a].pts.length; i++) {
      const t = polys[a].pts[i];
      if (Math.hypot(t[0] - p[0], t[1] - p[1]) <= R) {
        if (mode === "draw" && !polys[a].closed && i === 0 && polys[a].pts.length >= 3) { finish(); return; }
        drag = { q: polys[a], i: i }; try { cv.setPointerCapture(e.pointerId); } catch (x) {} return;
      }
    }
    if (mode === "draw") {
      let open = polys.filter(q => !q.closed)[0];
      if (!open) { open = { pts: [], closed: false }; polys.push(open); }
      open.pts.push(p); render(); ui();
    }
  });
  cv.addEventListener("pointermove", e => {
    if (!drag) return;
    const p = pos(e); drag.q.pts[drag.i] = [Math.max(0, Math.min(W, p[0])), Math.max(0, Math.min(H, p[1]))];
    render(true);
  });
  const up = () => { if (drag) { drag = null; dirty = true; render(); ui(); } };
  cv.addEventListener("pointerup", up); cv.addEventListener("pointercancel", up);

  /* buttons */
  $("viz-add").addEventListener("click", () => {
    if (mode === "draw") { finish(); return; }
    mode = "draw"; polys.push({ pts: [], closed: false }); render(); ui();
  });
  $("viz-edit").addEventListener("click", () => { if (mode === "edit") { mode = "idle"; dirty = true; render(); ui(); } else { mode = "edit"; render(); ui(); } });
  $("viz-undo").addEventListener("click", () => {
    const last = polys[polys.length - 1]; if (!last) return;
    if (last.closed) { last.closed = false; mode = "draw"; }
    last.pts.pop(); if (!last.pts.length) polys.pop();
    if (!polys.length) mode = "draw";
    dirty = true; render(); ui();
  });
  $("viz-clear").addEventListener("click", () => { polys = []; mode = "draw"; dirty = true; render(); ui(); });
  $("viz-before").addEventListener("click", () => { after = false; render(); ui(); });
  $("viz-after").addEventListener("click", () => { after = true; render(); ui(); });
  swBtns.forEach((b, i) => b.addEventListener("click", () => {
    color = OCA[i]; after = true; dirty = true;
    if (mode === "idle" && !polys.length && loaded) mode = "draw";
    render(); ui();
  }));
  $("viz-upload").addEventListener("click", () => $("viz-file").click());
  const vsBtns = Array.prototype.slice.call(document.querySelectorAll(".vs"));
  const mark = i => vsBtns.forEach((b, j) => b.setAttribute("aria-pressed", j === i ? "true" : "false"));
  vsBtns.forEach((b, i) => b.addEventListener("click", () => { const sm = SAMPLES[i]; mark(i); load(sm.src, sm, sm.label, false); }));
  const openFile = f => {
    if (!f) return;
    if (!/^image\//.test(f.type)) { status.textContent = "That file is not a photo. Try a JPG or PNG."; return; }
    mark(-1); $("viz-own").open = true; load(URL.createObjectURL(f), null, "Your photo. Trace the roof, then pick a color.", true);
  };
  $("viz-file").addEventListener("change", e => { openFile(e.target.files && e.target.files[0]); e.target.value = ""; });
  /* photo dropped on the home page */
  let handed = false;
  try {
    const d = sessionStorage.getItem("rd_photo");
    if (d) {
      sessionStorage.removeItem("rd_photo"); handed = true;
      const bin = atob(d.split(",")[1]), a = new Uint8Array(bin.length); for (let i = 0; i < bin.length; i++) a[i] = bin.charCodeAt(i);
      setTimeout(() => openFile(new File([a], "house.jpg", { type: "image/jpeg" })), 0);
    }
  } catch (e) {}
  [$("viz-upload"), wrap].forEach(z => {
    ["dragenter", "dragover"].forEach(t => z.addEventListener(t, e => { e.preventDefault(); z.classList.add("is-over"); }));
    ["dragleave", "drop"].forEach(t => z.addEventListener(t, e => { e.preventDefault(); z.classList.remove("is-over"); }));
    z.addEventListener("drop", e => openFile(e.dataTransfer && e.dataTransfer.files && e.dataTransfer.files[0]));
  });
  $("viz-save").addEventListener("click", () => {
    if (!loaded) return;
    const c = document.createElement("canvas"); c.width = W; c.height = H;
    c.getContext("2d").drawImage(after && hasOut ? out : base, 0, 0);
    c.toBlob(b => {
      if (!b) return;
      const a = document.createElement("a"); a.href = URL.createObjectURL(b);
      a.download = "my-roof" + (after && hasOut && color ? "-" + color.n.toLowerCase().replace(/\s+/g, "-") : "") + ".jpg";
      document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 4000);
    }, "image/jpeg", .92);
  });
  $("viz-ask").addEventListener("click", () => {
    if (!color) return;
    if (color) location.href = "/?color=" + encodeURIComponent(color.n) + "#estimate";
  });
  let rt = 0; window.addEventListener("resize", () => { clearTimeout(rt); rt = setTimeout(() => render(), 120); });

  ui();
  /* load the sample photo when the section is about to come into view */
  const start = () => { if (!loaded && !handed) load(SAMPLE.src, SAMPLE, SAMPLE.label, false); };
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { io.disconnect(); start(); } }), { rootMargin: "400px 0px" });
    io.observe(root);
  } else start();
})();

/* v43: "Know the parts of your roof": tap a number (or a name) to read about that part. */
(() => {
  const root = document.getElementById("an");
  if (!root) return;
  const $$ = (q, r = root) => Array.from(r.querySelectorAll(q));
  const stages = $$(".an__stage"), tabs = $$(".an__tab"), panels = $$(".an__d");
  const card = document.getElementById("an-card");
  const reduce = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
  let view = "roof";

  function setView(v) {
    view = v;
    stages.forEach(st => { st.hidden = st.dataset.view !== v; });
    tabs.forEach(t => t.setAttribute("aria-pressed", t.dataset.view === v ? "true" : "false"));
  }
  function select(k, fromList) {
    const item = root.querySelector('.an__item[data-k="' + k + '"]');
    if (!item) return;
    if (item.dataset.view !== view) setView(item.dataset.view);
    $$(".an__pin, .an__item").forEach(b => b.setAttribute("aria-pressed", b.dataset.k === k ? "true" : "false"));
    panels.forEach(p => { p.hidden = p.dataset.k !== k; });
    if (fromList) {
      const r = card.getBoundingClientRect();
      if (r.top < 60 || r.bottom > innerHeight) card.scrollIntoView({ block: "center", behavior: reduce ? "auto" : "smooth" });
    }
  }
  root.addEventListener("click", e => {
    const t = e.target.closest("button");
    if (!t || !root.contains(t)) return;
    if (t.classList.contains("an__tab")) {
      setView(t.dataset.view);
      /* keep the card in step with the picture: pick the first part of that picture if the open one is not in it */
      const open = root.querySelector('.an__item[aria-pressed="true"]');
      if (!open || open.dataset.view !== t.dataset.view) {
        const first = root.querySelector('.an__item[data-view="' + t.dataset.view + '"]');
        if (first) select(first.dataset.k, false);
      }
    } else if (t.dataset.k) select(t.dataset.k, t.classList.contains("an__item"));
  });
  select("ridge", false);
})();

/* v43: hero background video. Two clips play one after the other (cross-fade), muted, while the first screen is visible.
   Nothing is downloaded for people who ask for reduced motion or saved data; the still photo stays.
   The round button pauses and resumes it. */
(() => {
  const hero = document.getElementById("top"), btn = document.getElementById("hero-pause");
  const els = [document.getElementById("hero-vid"), document.getElementById("hero-vid-2")];
  if (!hero || !btn || !els[0] || !els[1] || !hero.classList.contains("has-photo")) return;
  if (window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const c = navigator.connection || {};
  if (c.saveData || /(^|-)2g$/.test(c.effectiveType || "")) return;
  const wide = () => hero.clientWidth / Math.max(hero.clientHeight, 1) >= 1;
  const clips = w => (w ? ["video/hero-wide.mp4", "video/hero-wide-2.mp4"] : ["video/hero-tall.mp4", "video/hero-tall-2.mp4"]);
  let paused = false, seen = true, cur = 0, idx = 0, mode = null, switching = false, single = false;
  const load = (e, s) => { if (e.getAttribute("src") !== s) e.setAttribute("src", s); e.muted = true; e.preload = "auto"; };
  const go = e => { const p = e.play(); if (p && p.catch) p.catch(() => {}); return p; };
  function reset(m) {
    mode = m; cur = 0; idx = 0; switching = false; single = false;
    els.forEach(e => { e.pause(); e.classList.remove("is-on"); e.removeAttribute("src"); e.load(); });
  }
  function play() {
    if (paused || !seen || document.hidden) return;
    const m = wide();
    if (mode !== m) reset(m);
    const list = clips(m);
    load(els[cur], list[idx]);
    go(els[cur]);
    if (!switching) load(els[1 - cur], list[(idx + 1) % 2]);   /* warm the next clip */
  }
  function next() {
    if (switching) return;
    if (single) { els[cur].currentTime = 0; go(els[cur]); return; }
    switching = true;
    const from = els[cur], to = els[1 - cur];
    idx = (idx + 1) % 2; cur = 1 - cur;
    to.currentTime = 0; to.muted = true;
    const fin = () => {
      to.classList.add("is-on"); from.classList.remove("is-on");
      setTimeout(() => { from.pause(); try { from.currentTime = 0; } catch (x) {} load(from, clips(mode)[(idx + 1) % 2]); switching = false; }, 1200);
    };
    const p = to.play();
    if (p && p.then) p.then(fin, () => { single = true; idx = (idx + 1) % 2; cur = 1 - cur; switching = false; go(from); });
    else fin();
  }
  els.forEach((e, i) => {
    e.addEventListener("playing", () => { if (i === cur) { e.classList.add("is-on"); btn.hidden = false; } });
    e.addEventListener("timeupdate", () => { if (i === cur && !switching && e.duration && e.duration - e.currentTime < 0.8) next(); });
    e.addEventListener("ended", () => { if (i === cur) next(); });
    e.addEventListener("error", () => { if (i === cur) { e.classList.remove("is-on"); btn.hidden = true; } else single = true; });
  });
  btn.addEventListener("click", () => {
    paused = !paused;
    btn.setAttribute("aria-pressed", paused ? "true" : "false");
    btn.setAttribute("aria-label", paused ? "Play the background video" : "Pause the background video");
    if (paused) els.forEach(e => e.pause()); else play();
  });
  if ("IntersectionObserver" in window) {
    new IntersectionObserver(es => es.forEach(e => { seen = e.isIntersecting; if (seen) play(); else els.forEach(x => x.pause()); }), { threshold: 0.05 }).observe(hero);
  }
  document.addEventListener("visibilitychange", () => { if (document.hidden) els.forEach(e => e.pause()); else play(); });
  let t = 0;
  addEventListener("resize", () => { clearTimeout(t); t = setTimeout(() => { if (mode !== null && wide() !== mode) play(); }, 300); });
  play();
})();

/* ---------- 9) "Know the parts of your roof": tapping a number (or a name in the list) zooms the picture into that part.
   The page's own script picks the part; this only moves the picture. "See the whole roof" zooms back out. ---------- */
(() => {
  "use strict";
  const root = document.getElementById("an");
  if (!root) return;
  /* The numbers carry their place in a style="" attribute. The site's security rules (CSP) block those attributes,
     so on the real site every number sat in the top corner. Copying them through the style object is allowed. */
  Array.prototype.forEach.call(root.querySelectorAll(".an__pin[style]"), p => {
    if (p.style.left) return;
    (p.getAttribute("style") || "").split(";").forEach(d => {
      const m = /^\s*(left|top)\s*:\s*([\d.]+%)\s*$/.exec(d);
      if (m) p.style[m[1]] = m[2];
    });
  });
  const reduce = !!(window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches);
  const stages = Array.prototype.slice.call(root.querySelectorAll(".an__stage"));
  const layers = stages.map(st => st.querySelector(".an__zoom")).filter(Boolean);
  if (!layers.length) return;
  root.classList.add("an--zoomable");
  if (reduce) root.classList.add("an--still");
  const outs = stages.map(st => {
    const b = document.createElement("button");
    b.type = "button"; b.className = "an__out"; b.hidden = true;
    b.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><circle cx="10.5" cy="10.5" r="6.5" fill="none" stroke="currentColor" stroke-width="2.4"/><path d="M7.5 10.5h6M15.5 15.5 21 21" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg><span>See the whole roof</span>';
    b.addEventListener("click", () => { reset(); });
    st.appendChild(b);
    return b;
  });
  const SCALE = () => (innerWidth < 640 ? 2.1 : 2.3);
  function apply(layer, s, x, y) {
    const st = layer.parentNode, W = st.clientWidth, H = st.clientHeight;
    let tx = W / 2 - x * W * s, ty = H / 2 - y * H * s;
    tx = Math.min(0, Math.max(W - W * s, tx)); ty = Math.min(0, Math.max(H - H * s, ty));   /* never show past the picture's edges */
    layer.style.transform = s === 1 ? "" : "translate(" + tx.toFixed(1) + "px," + ty.toFixed(1) + "px) scale(" + s + ")";
    layer.style.setProperty("--inv", (1 / s).toFixed(3));
    st.classList.toggle("is-zoomed", s !== 1);
  }
  function reset() {
    layers.forEach(l => apply(l, 1, 0.5, 0.5));
    outs.forEach(b => { b.hidden = true; });
  }
  function zoomToPressed() {
    const st = stages.filter(s => !s.hidden)[0];
    if (!st) return;
    const pin = st.querySelector('.an__pin[aria-pressed="true"]'), layer = st.querySelector(".an__zoom");
    if (!pin || !layer) { reset(); return; }
    const x = parseFloat(pin.style.left) / 100, y = parseFloat(pin.style.top) / 100;
    if (!(x >= 0 && y >= 0)) return;
    layers.forEach(l => { if (l !== layer) apply(l, 1, 0.5, 0.5); });
    apply(layer, SCALE(), x, y);
    outs.forEach((b, i) => { b.hidden = stages[i] !== st; });
  }
  /* the page's own click handler runs first (its script is earlier on the page), so the part is already picked here */
  root.addEventListener("click", e => {
    const t = e.target.closest("button");
    if (!t || !root.contains(t) || t.classList.contains("an__out")) return;
    if (t.classList.contains("an__tab")) { reset(); return; }
    if (t.classList.contains("an__pin") || t.classList.contains("an__item")) zoomToPressed();
  });
  root.addEventListener("keydown", e => { if (e.key === "Escape" && root.querySelector(".an__stage.is-zoomed")) { reset(); } });
  let rt = 0;
  addEventListener("resize", () => { clearTimeout(rt); rt = setTimeout(() => { if (root.querySelector(".an__stage.is-zoomed")) zoomToPressed(); }, 150); });
})();

/* ---------- 10) "How a roof goes on": one switch between installing a roof and storm damage (hail, wind, tornado).
   Without this script both parts simply show one under the other. Links to #storms open the storm part. ---------- */
(() => {
  "use strict";
  const sec = document.getElementById("process");
  if (!sec) return;
  const btns = Array.prototype.slice.call(sec.querySelectorAll(".pmode__b"));
  const panels = Array.prototype.slice.call(sec.querySelectorAll(".pmode__panel"));
  if (btns.length < 2 || panels.length < 2) return;
  sec.classList.add("pmode--on");
  function show(mode, focusPanel) {
    btns.forEach(b => b.setAttribute("aria-pressed", b.dataset.mode === mode ? "true" : "false"));
    panels.forEach(p => { p.hidden = p.dataset.mode !== mode; });
    try { window.dispatchEvent(new Event("resize")); } catch (e) {}   /* the 3D pictures size themselves on resize */
    if (focusPanel) {
      const h = sec.querySelector('.pmode__panel[data-mode="' + mode + '"]');
      if (h) h.scrollIntoView({ block: "start", behavior: "smooth" });
    }
  }
  btns.forEach(b => b.addEventListener("click", () => show(b.dataset.mode, false)));
  function fromHash() { if (location.hash === "#storms") show("storm", false); }
  document.addEventListener("click", e => {
    const a = e.target.closest && e.target.closest('a[href="#storms"]');
    if (a) show("storm", false);   /* the browser then scrolls to it */
  });
  addEventListener("hashchange", fromHash);
  show(location.hash === "#storms" ? "storm" : "install", false);
})();

/* ---------- 11) The site's security rules (CSP in _headers) block style="" attributes. Some parts of the page set
   colors and positions that way (shingle color dots, swatches, bars). Those are our own markup, so the values are
   copied through the style object, which the rules allow. Runs now and for anything the page adds later. ---------- */
(() => {
  "use strict";
  const DECL = /^\s*(--[\w-]+|[a-z-]+)\s*:\s*([^;]+?)\s*$/i;
  function fix(el) {
    if (!el.getAttribute || el.closest("svg")) return;
    const raw = el.getAttribute("style");
    if (!raw || el.dataset.styleFixed) return;
    raw.split(";").forEach(d => {
      const m = DECL.exec(d);
      if (!m) return;
      const prop = m[1], val = m[2].replace(/\s*!important$/i, "");
      if (/url\(|expression|javascript:/i.test(val)) return;     /* only plain values */
      if (el.style.getPropertyValue(prop) === "") el.style.setProperty(prop, val);
    });
    el.dataset.styleFixed = "1";
  }
  function scan(root) {
    if (root.nodeType !== 1) return;
    if (root.hasAttribute("style")) fix(root);
    Array.prototype.forEach.call(root.querySelectorAll("[style]"), fix);
  }
  scan(document.body);
  if ("MutationObserver" in window) {
    new MutationObserver(list => list.forEach(m => {
      if (m.type === "attributes") fix(m.target);
      else m.addedNodes.forEach(scan);
    })).observe(document.body, { childList: true, subtree: true, attributes: true, attributeFilter: ["style"] });
  }
})();
