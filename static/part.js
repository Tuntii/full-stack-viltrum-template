// part.js: turns the models in static/models in two inks. A <canvas class="part" data-glb="..."> gets a
// flat-shaded, ordered-dithered drawing on WebGL2, drawn by this file alone: no library, no third-party host.
// It turns slowly while on screen (not under reduced motion) and follows a drag. Without WebGL2 the figure keeps
// its fallback text.
(() => {
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;

  const VS = `#version 300 es
in vec3 p; in vec2 t;
uniform mat3 r; uniform float k; uniform vec2 a;
out vec3 w; out vec2 uv;
void main() { w = r * p * k; uv = t; gl_Position = vec4(w.xy * a, -w.z * 0.5, 1.0); }`;

  // Light from the upper left, the way a drawing is lit; each fragment is ink or paper by a Bayer threshold.
  const FS = `#version 300 es
precision highp float;
in vec3 w; in vec2 uv;
uniform sampler2D tex; uniform float cell;
out vec4 o;
float b2(vec2 a) { a = floor(a); return fract(a.x * 0.5 + a.y * a.y * 0.75); }
float b4(vec2 a) { return b2(a * 0.5) * 0.25 + b2(a); }
float b8(vec2 a) { return b4(a * 0.5) * 0.25 + b2(a); }
void main() {
  vec3 n = normalize(cross(dFdx(w), dFdy(w)));
  float lit = max(dot(n, normalize(vec3(-0.45, 0.75, 0.5))), 0.0);
  float v = pow(texture(tex, uv).r, 0.75) * (0.2 + 1.05 * lit);
  o = vec4(vec3(v > b8(gl_FragCoord.xy / cell) ? 1.0 : 0.0667), 1.0);
}`;

  async function loadGlb(gl, url) {
    const b = await (await fetch(url)).arrayBuffer();
    const jl = new DataView(b).getUint32(12, true);
    const j = JSON.parse(new TextDecoder().decode(new Uint8Array(b, 20, jl)));
    const bin = 28 + jl;
    const view = (i) => {
      const v = j.bufferViews[i];
      return new Uint8Array(b, bin + (v.byteOffset || 0), v.byteLength);
    };
    const acc = (i) => {
      const a = j.accessors[i], v = view(a.bufferView);
      const T = { 5126: Float32Array, 5123: Uint16Array, 5125: Uint32Array }[a.componentType];
      return { data: new T(b, v.byteOffset + (a.byteOffset || 0), a.count * { SCALAR: 1, VEC2: 2, VEC3: 3 }[a.type]), a };
    };
    const prim = j.meshes[0].primitives[0];
    const pos = acc(prim.attributes.POSITION), uv = acc(prim.attributes.TEXCOORD_0), idx = acc(prim.indices);
    const tex = await createImageBitmap(new Blob([view(j.images[0].bufferView)], { type: j.images[0].mimeType }));
    const vao = gl.createVertexArray();
    gl.bindVertexArray(vao);
    for (const [loc, d, size] of [[0, pos.data, 3], [1, uv.data, 2]]) {
      gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
      gl.bufferData(gl.ARRAY_BUFFER, d, gl.STATIC_DRAW);
      gl.enableVertexAttribArray(loc);
      gl.vertexAttribPointer(loc, size, gl.FLOAT, false, 0, 0);
    }
    gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, idx.data, gl.STATIC_DRAW);
    gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.R8, gl.RED, gl.UNSIGNED_BYTE, tex);
    gl.generateMipmap(gl.TEXTURE_2D);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
    // fit the model's bounding sphere into the view
    const [x0, y0, z0] = pos.a.min, [x1, y1, z1] = pos.a.max;
    const radius = Math.hypot(x1 - x0, y1 - y0, z1 - z0) / 2;
    return { count: idx.a.count, type: idx.a.componentType, scale: 0.98 / radius };
  }

  function program(gl) {
    const p = gl.createProgram();
    for (const [type, src] of [[gl.VERTEX_SHADER, VS], [gl.FRAGMENT_SHADER, FS]]) {
      const s = gl.createShader(type);
      gl.shaderSource(s, src);
      gl.compileShader(s);
      gl.attachShader(p, s);
    }
    gl.bindAttribLocation(p, 0, 'p');
    gl.bindAttribLocation(p, 1, 't');
    gl.linkProgram(p);
    if (!gl.getProgramParameter(p, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(p));
    return p;
  }

  async function start(canvas) {
    const gl = canvas.getContext('webgl2', { antialias: false });
    if (!gl) return;
    const prog = program(gl);
    const model = await loadGlb(gl, canvas.dataset.glb);
    gl.useProgram(prog);
    const u = (n) => gl.getUniformLocation(prog, n);
    gl.enable(gl.DEPTH_TEST);
    gl.clearColor(1, 1, 1, 1);

    let yaw = +(canvas.dataset.yaw || 0.6), pitch = +(canvas.dataset.pitch || 0.55);
    let shown = false, onScreen = true, drag = null, last = 0, frame = 0;

    function draw() {
      const dpr = Math.min(devicePixelRatio || 1, 2);
      const w = Math.round(canvas.clientWidth * dpr), h = Math.round(canvas.clientHeight * dpr);
      if (canvas.width !== w || canvas.height !== h) { canvas.width = w; canvas.height = h; }
      gl.viewport(0, 0, w, h);
      gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
      // yaw about Y, then pitch about X, as a column-major mat3
      const cy = Math.cos(yaw), sy = Math.sin(yaw), cp = Math.cos(pitch), sp = Math.sin(pitch);
      gl.uniformMatrix3fv(u('r'), false, [cy, sy * sp, -sy * cp, 0, cp, sp, sy, -cy * sp, cy * cp]);
      gl.uniform1f(u('k'), model.scale);
      gl.uniform2f(u('a'), Math.min(1, h / w), Math.min(1, w / h));
      gl.uniform1f(u('cell'), dpr * +(canvas.dataset.cell || 1));
      gl.drawElements(gl.TRIANGLES, model.count, model.type, 0);
      if (!shown) { shown = true; canvas.classList.add('on'); }
    }

    function tick(t) {
      frame = 0;
      if (!drag) yaw += Math.min(t - last, 50) * 0.00022;
      last = t;
      draw();
      loop();
    }
    function loop() {
      if (!still && onScreen && !document.hidden && !frame) frame = requestAnimationFrame(tick);
    }

    canvas.addEventListener('pointerdown', (e) => {
      drag = { x: e.clientX, y: e.clientY };
      canvas.setPointerCapture(e.pointerId);
    });
    canvas.addEventListener('pointermove', (e) => {
      if (!drag) return;
      yaw += (e.clientX - drag.x) * 0.01;
      pitch = Math.max(-1.4, Math.min(1.4, pitch + (e.clientY - drag.y) * 0.01));
      drag = { x: e.clientX, y: e.clientY };
      if (still || !frame) draw();
    });
    const end = () => { drag = null; last = performance.now(); };
    canvas.addEventListener('pointerup', end);
    canvas.addEventListener('pointercancel', end);
    new IntersectionObserver(([e]) => { onScreen = e.isIntersecting; loop(); }).observe(canvas);
    new ResizeObserver(() => draw()).observe(canvas);
    document.addEventListener('visibilitychange', () => { last = performance.now(); loop(); });
    draw();
    last = performance.now();
    loop();
  }

  // load a model only when its figure comes near the screen
  const io = new IntersectionObserver((entries) => {
    for (const e of entries) {
      if (!e.isIntersecting) continue;
      io.unobserve(e.target);
      start(e.target).catch((err) => console.warn('part.js:', err));
    }
  }, { rootMargin: '200px' });
  document.querySelectorAll('canvas.part[data-glb]').forEach((c) => io.observe(c));
})();
