"use strict";
// The home page's live render: a clear capsule with leaves inside, ray traced in one small shader.
// It is decoration. Without WebGL, or on a slow device, the page keeps a still picture.
const capsuleShader = `precision highp float;
uniform vec2 size, turn; uniform float time;
#define R .62
#define H .98
mat2 rot(float a) { float c = cos(a), s = sin(a); return mat2(c, -s, s, c); }
// Distances along the ray to a capsule on the y axis (after Inigo Quilez).
vec2 pill(vec3 o, vec3 d, float r) {
  float a = 1. - d.y * d.y, b = dot(o, d) - o.y * d.y, c = dot(o, o) - o.y * o.y - r * r, h = b * b - a * c;
  if (h < 0.) return vec2(-1.);
  h = sqrt(h); vec2 t = vec2(-b - h, -b + h) / a;
  for (int i = 0; i < 2; i++) {
    float s = i == 0 ? -1. : 1., y = o.y + d.y * (i == 0 ? t.x : t.y);
    if (abs(y) > H) { vec3 q = o - vec3(0., sign(y) * H, 0.); float e = dot(q, d), g = e * e - dot(q, q) + r * r; if (g < 0.) return vec2(-1.); if (i == 0) t.x = -e - sqrt(g); else t.y = -e + sqrt(g); }
  }
  return t;
}
vec3 room(vec3 d) { // soft studio light
  vec3 c = mix(vec3(.50, .72, .60), vec3(.95, 1., .96), smoothstep(-.5, .8, d.y));
  c += vec3(1.) * smoothstep(.80, .97, dot(d, normalize(vec3(-.55, .75, .5)))) * .9;
  return c + vec3(1., .93, .68) * smoothstep(.72, 1., dot(d, normalize(vec3(.9, .15, .35)))) * .35;
}
float leaf(vec3 p, out float vein) {
  float w = .135 * sqrt(max(0., 1. - pow(abs(p.y) / .33, 1.7)));
  p.z += p.x * p.x * 1.6 - p.y * p.y * .5;
  vein = min(abs(p.x) * 1.4, abs(fract((p.y - abs(p.x) * 1.1) * 12.) - .5) * .06 + .012);
  vec2 q = vec2(max(abs(p.x) - w, abs(p.y) - .33), abs(p.z) - .008);
  return length(max(q, 0.)) + min(max(q.x, q.y), 0.);
}
float leaves(vec3 p, out float vein) {
  float best = 9.; vein = 1.;
  for (int i = 0; i < 6; i++) {
    float k = float(i); vec3 q = p - vec3(sin(k * 2.4) * .24, -.98 + k * .175 + sin(time * .7 + k * 1.9) * .035, cos(k * 2.4) * .24);
    q.xz *= rot(k * 2.1 + time * .16); q.xy *= rot(.6 + sin(k * 3.7) * .9 + sin(time * .5 + k) * .12); q.yz *= rot(.5 * cos(k * 5.));
    float v, d = leaf(q, v); if (d < best) { best = d; vein = v; }
  }
  return best;
}
void main() {
  vec2 uv = (gl_FragCoord.xy * 2. - size) / min(size.x, size.y);
  vec3 o = vec3(0., 0., 5.4), d = normalize(vec3(uv * .345, -1.));
  mat2 tilt = rot(-.52 + turn.x * .25), lean = rot(turn.y * .35 + sin(time * .5) * .06), spin = rot(time * .22 + turn.x * 1.6);
  o.xy *= tilt; d.xy *= tilt; o.yz *= lean; d.yz *= lean;
  vec3 so = o, sd = d; o.xz *= spin; d.xz *= spin;
  float px = 2.6 / min(size.x, size.y);
  vec2 cap = pill(o, d, R + .028), t = pill(o, d, R);
  float seam = .06; vec3 col = vec3(0.); float a = 0.;
  bool top = cap.x > 0. && (o + d * cap.x).y > seam;
  if (top || t.x > 0.) {
    float r = top ? R + .028 : R, s = top ? cap.x : t.x; vec3 p = o + d * s;
    vec3 n = normalize(p - vec3(0., clamp(p.y, -H, H), 0.)), v = reflect(d, n);
    vec3 up = v; up.xz *= rot(-(time * .22 + turn.x * 1.6)); // keep the light still while it spins
    float f = .04 + .96 * pow(1. - max(dot(n, -d), 0.), 5.), edge = smoothstep(0., .22, dot(n, -d));
    vec3 shine = room(up); a = 1.;
    if (top) {
      vec3 light = normalize(vec3(-.55, .75, .5)); vec3 nl = n; nl.xz *= rot(-(time * .22 + turn.x * 1.6));
      float lit = .42 + .58 * max(dot(nl, light), 0.);
      col = mix(vec3(.02, .15, .105), vec3(.07, .43, .29), lit);
      float band = smoothstep(.012, .0, abs(p.y - .17)) + smoothstep(.012, .0, abs(p.y - .22)); col *= 1. - .22 * band;
      col += shine * (f * .75 + .05) + pow(max(dot(up, light), 0.), 60.) * .9;
    } else {
      vec3 g = refract(d, n, 1. / 1.12); col = mix(vec3(.83, .94, .87), vec3(.97, 1., .98), edge); a = mix(.92, .42, edge);
      float far = max(t.y - t.x, .02), z = .02, vein; bool hit = false;
      for (int i = 0; i < 34; i++) { float e = leaves(p + g * z, vein); if (e < .004) { hit = true; break; } z += max(e * .85, .006); if (z > far) break; }
      if (hit && (p + g * z).y < seam + .3) {
        vec3 q = p + g * z; float x; vec2 e = vec2(.006, 0.); float b = leaves(q, x);
        vec3 m = normalize(vec3(leaves(q + e.xyy, x) - b, leaves(q + e.yxy, x) - b, leaves(q + e.yyx, x) - b)); m.xz *= rot(-(time * .22 + turn.x * 1.6));
        float lit = .45 + .55 * abs(dot(m, normalize(vec3(-.5, .7, .5))));
        col = mix(vec3(.80, .90, .52), mix(vec3(.07, .30, .13), vec3(.36, .66, .24), lit), smoothstep(.004, .016, vein)); a = 1.;
      }
      col += shine * f * .9 + pow(max(dot(up, normalize(vec3(-.55, .75, .5))), 0.), 50.); a = min(1., a + f + pow(max(dot(up, normalize(vec3(-.55, .75, .5))), 0.), 40.));
      col *= 1. - .28 * smoothstep(-.12, seam, p.y); // shade under the cap
    }
    a *= smoothstep(0., .14, dot(n, -d));
  }
  gl_FragColor = vec4(min(col, 1.) * a, a);
}`;
const capsule = (() => {
  let canvas = null, gl2, at, live = false, frame = 0, start = 0, slow = 0, dead = false, tries = 2;
  const aim = [0, 0], now = [0, 0];
  function setup() {
    canvas = Object.assign(document.createElement("canvas"), { className: "capsule" }); canvas.setAttribute("aria-hidden", "true");
    gl2 = canvas.getContext("webgl", { alpha: true, premultipliedAlpha: true, antialias: false, powerPreference: "low-power" });
    if (!gl2) return false;
    const program = gl2.createProgram();
    for (const [type, code] of [[gl2.VERTEX_SHADER, "attribute vec2 p; void main() { gl_Position = vec4(p, 0., 1.); }"], [gl2.FRAGMENT_SHADER, capsuleShader]]) { const s = gl2.createShader(type); gl2.shaderSource(s, code); gl2.compileShader(s); gl2.attachShader(program, s); }
    gl2.linkProgram(program);
    if (!gl2.getProgramParameter(program, gl2.LINK_STATUS)) return false;
    gl2.useProgram(program); gl2.bindBuffer(gl2.ARRAY_BUFFER, gl2.createBuffer()); gl2.bufferData(gl2.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl2.STATIC_DRAW);
    const p = gl2.getAttribLocation(program, "p"); gl2.enableVertexAttribArray(p); gl2.vertexAttribPointer(p, 2, gl2.FLOAT, false, 0, 0);
    at = Object.fromEntries(["size", "turn", "time"].map((n) => [n, gl2.getUniformLocation(program, n)]));
    canvas.addEventListener("webglcontextlost", () => { // the graphics chip was reset: draw again once, then settle for the still picture
      stop(); canvas.remove(); canvas = null; if (--tries) setTimeout(() => { const slot = document.querySelector("#capsule"); slot?.classList.remove("lit"); api.mount(slot); }, 300); else { dead = true; document.querySelector("#capsule")?.classList.remove("lit"); }
    });
    new IntersectionObserver(([e]) => (e.isIntersecting ? run() : stop())).observe(canvas);
    return true;
  }
  function listen() {
    listen = () => {};
    addEventListener("pointermove", (e) => { aim[0] = (e.clientX / innerWidth) * 2 - 1; aim[1] = (e.clientY / innerHeight) * 2 - 1; }, { passive: true });
    document.addEventListener("visibilitychange", () => (document.hidden ? stop() : run()));
  }
  function draw(ms) {
    const sharp = Math.min(devicePixelRatio || 1, 1.5) * (slow > 3 ? 0.6 : 1), w = Math.round(canvas.clientWidth * sharp), h = Math.round(canvas.clientHeight * sharp);
    if (!w || !h) return;
    if (canvas.width !== w || canvas.height !== h) { canvas.width = w; canvas.height = h; gl2.viewport(0, 0, w, h); }
    now[0] += (aim[0] - now[0]) * 0.06; now[1] += (aim[1] - now[1]) * 0.06;
    gl2.uniform2f(at.size, w, h); gl2.uniform2f(at.turn, now[0], now[1]); gl2.uniform1f(at.time, 1.4 + ms / 1000); gl2.drawArrays(gl2.TRIANGLES, 0, 3);
  }
  let last = 0;
  function tick(ms) {
    if (!live) return;
    if (last && ms - last > 45) slow++; else if (slow && slow < 9) slow -= 0.1;
    last = ms; draw(ms - start);
    if (slow > 9) return stop(); // too slow even when smaller: keep this frame as a still picture
    frame = requestAnimationFrame(tick);
  }
  function run() { if (live || dead || calm() || slow > 9 || !canvas?.isConnected || document.hidden) return; live = true; last = 0; start ||= performance.now(); frame = requestAnimationFrame(tick); }
  function stop() { live = false; cancelAnimationFrame(frame); }
  const api = {
    mount(slot) {
      if (!slot || dead) return;
      if (!canvas && !setup()) { dead = true; return; }
      listen(); slot.append(canvas); slot.classList.add("lit"); draw(start ? performance.now() - start : 0); run();
    },
    get moving() { return live; },
  };
  return api;
})();
