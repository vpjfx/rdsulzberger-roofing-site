/* 360 house. 40 rendered angles (images/360/c00..c39.webp) plus a map of the shingles for each one
   (m00..m39.webp: red = shingle, green = tone of that shingle). A small WebGL program paints the chosen color on the roof. */
(function () {
  "use strict";
  var view = document.getElementById("view"); if (!view) return;
  var N = 40, cv = view.querySelector("canvas"), small = innerWidth < 700, dir = "/images/360/" + (small ? "s/" : "");
  var gl = cv.getContext("webgl", { alpha: false, antialias: false }), pics = [], pos = 0, shown = -1, dirty = true, started = false;
  var play = document.getElementById("play"), auto = false, still = matchMedia("(prefers-reduced-motion: reduce)").matches;
  var cols = [].slice.call(document.querySelectorAll(".cols button")), pick = cols[0], name = document.getElementById("col-name");
  var pad = function (n) { return (n < 10 ? "0" : "") + n; };
  if (small) { cv.width = 800; cv.height = 500; }

  var prog, U = {}, tex = [], last = { a: null, b: null };
  if (gl) {
    var sh = function (t, s) { var o = gl.createShader(t); gl.shaderSource(o, s); gl.compileShader(o); return o; };
    prog = gl.createProgram();
    gl.attachShader(prog, sh(gl.VERTEX_SHADER, "attribute vec2 p;varying vec2 v;void main(){v=vec2(p.x*.5+.5,.5-p.y*.5);gl_Position=vec4(p,0.,1.);}"));
    gl.attachShader(prog, sh(gl.FRAGMENT_SHADER, "precision mediump float;varying vec2 v;uniform sampler2D c,m;uniform vec3 d,e,f;" +
      "vec3 L(vec3 x){return pow(x,vec3(2.2));}" +
      "void main(){vec3 k=texture2D(c,v).rgb;vec4 q=texture2D(m,v);float g=dot(L(k),vec3(.2126,.7152,.0722));float t=clamp(q.g/max(q.r,.2),0.,1.);" +
      "vec3 h=t<.5?mix(L(d),L(e),t*2.):mix(L(e),L(f),t*2.-1.);h=mix(vec3(dot(h,vec3(.2126,.7152,.0722))),h,.78);float s=g/(.085+.115*t);h=pow(clamp(h*s*.62,0.,1.),vec3(1./2.2));" +
      "gl_FragColor=vec4(mix(k,h,smoothstep(.25,.75,q.r)),1.);}"));
    gl.linkProgram(prog); gl.useProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) gl = null;
  }
  if (gl) {
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
    var loc = gl.getAttribLocation(prog, "p"); gl.enableVertexAttribArray(loc); gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
    ["c", "m", "d", "e", "f"].forEach(function (n) { U[n] = gl.getUniformLocation(prog, n); });
    gl.uniform1i(U.c, 0); gl.uniform1i(U.m, 1);
    for (var i = 0; i < 2; i++) {
      tex[i] = gl.createTexture(); gl.activeTexture(gl.TEXTURE0 + i); gl.bindTexture(gl.TEXTURE_2D, tex[i]);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    }
  }
  var ctx = gl ? null : cv.getContext("2d");
  function hex(h) { return [1, 3, 5].map(function (i) { return parseInt(h.substr(i, 2), 16) / 255; }); }

  function ready(i) { return pics[i] && pics[i].ok; }
  function near(i) {                                     /* the closest angle already downloaded */
    for (var d = 0; d <= N / 2; d++) { if (ready((i + d) % N)) return (i + d) % N; if (ready((i - d + N) % N)) return (i - d + N) % N; }
    return -1;
  }
  function draw() {
    var i = near(((Math.round(pos) % N) + N) % N); if (i < 0) return;
    if (i === shown && !dirty) return;
    var p = pics[i];
    if (gl) {
      if (i !== shown) [p.c, p.m].forEach(function (im, k) { gl.activeTexture(gl.TEXTURE0 + k); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, im); });
      var c = pick.dataset.c.split(",").map(hex);        /* light, dark, middle */
      gl.uniform3fv(U.d, c[1]); gl.uniform3fv(U.e, c[2]); gl.uniform3fv(U.f, c[0]);
      gl.viewport(0, 0, cv.width, cv.height); gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
    } else if (ctx) ctx.drawImage(p.c, 0, 0, cv.width, cv.height);
    shown = i; dirty = false; view.classList.add("on"); view.dataset.frame = i;
    var deg = Math.round(((pos % N) + N) % N * 360 / N) % 360;
    view.setAttribute("aria-valuenow", deg); view.setAttribute("aria-valuetext", deg + " degrees");
  }
  function get(i, done) {
    var p = pics[i] = { c: new Image(), m: new Image(), ok: false }, n = 0;
    var got = function () { if (++n === 2) { p.ok = true; if (Math.abs(i - ((Math.round(pos) % N) + N) % N) < 4 || shown < 0) shown = shown === i ? -1 : shown; draw(); done(); } };
    p.c.onload = p.m.onload = got; p.c.onerror = p.m.onerror = done;
    p.c.src = dir + "c" + pad(i) + ".webp"; p.m.src = dir + "m" + pad(i) + ".webp";
  }
  function start() {
    if (started) return; started = true;
    var order = [], seen = {};
    [8, 4, 2, 1].forEach(function (s) { for (var i = 0; i < N; i += s) if (!seen[i]) { seen[i] = 1; order.push(i); } });
    var next = function () { if (order.length) get(order.shift(), next); };
    next(); next(); next(); next();
    if (!still) setAuto(true);
  }

  function setAuto(on) { auto = on; play.textContent = on ? "Pause" : "Play"; play.setAttribute("aria-pressed", on ? "true" : "false"); if (on) requestAnimationFrame(tick); }
  var t0 = 0, vis = true;
  function tick(t) { if (!auto) { t0 = 0; return; } if (t0 && vis) { pos += Math.min(t - t0, 60) / 1000 * 2.6; draw(); } t0 = t; requestAnimationFrame(tick); }
  play.onclick = function () { setAuto(!auto); };
  [].forEach.call(document.querySelectorAll("[data-turn]"), function (b) { b.onclick = function () { setAuto(false); pos = Math.round(pos) + +b.dataset.turn * 2; draw(); }; });
  view.addEventListener("keydown", function (e) {
    var d = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0; if (!d) return;
    e.preventDefault(); setAuto(false); pos = Math.round(pos) + d; draw();
  });
  var x0 = null, p0 = 0;
  view.addEventListener("pointerdown", function (e) { if (e.button) return; start(); setAuto(false); x0 = e.clientX; p0 = pos; try { view.setPointerCapture(e.pointerId); } catch (x) {} });
  view.addEventListener("pointermove", function (e) { if (x0 === null) return; pos = p0 - (e.clientX - x0) / view.clientWidth * N * .8; draw(); });
  ["pointerup", "pointercancel"].forEach(function (t) { view.addEventListener(t, function () { x0 = null; }); });
  view.addEventListener("dragstart", function (e) { e.preventDefault(); });

  cols.forEach(function (b) { b.onclick = function () { cols.forEach(function (o) { o.setAttribute("aria-pressed", o === b ? "true" : "false"); }); pick = b; name.textContent = b.dataset.n; dirty = true; start(); draw(); }; });
  document.getElementById("col-ask").onclick = function () {
    var m = document.querySelector("#estimate-form [name=message]"), line = "Shingle color: " + pick.dataset.n;
    m.value = /^Shingle color: .*$/m.test(m.value) ? m.value.replace(/^Shingle color: .*$/m, line) : (m.value ? m.value + "\n" : "") + line;
    document.getElementById("estimate").scrollIntoView(); document.querySelector("#estimate-form [name=name]").focus({ preventScroll: true });
  };
  if ("IntersectionObserver" in window) {
    new IntersectionObserver(function (e) { vis = e[0].isIntersecting; if (vis) start(); }, { rootMargin: "300px" }).observe(view);
  } else start();
})();
