/**
 * Lightweight GPU-accelerated WebGL Navier-Stokes fluid simulation
 * tailored for INTERVEXA's dark navy & purple/violet theme.
 */

const CONFIG = {
  SIM_RESOLUTION: 128,
  DYE_RESOLUTION: 768,
  DENSITY_DISSIPATION: 0.968,
  VELOCITY_DISSIPATION: 0.985,
  PRESSURE: 0.8,
  PRESSURE_ITERATIONS: 18,
  CURL: 28,
  SPLAT_RADIUS: 0.22,
  SPLAT_FORCE: 5200,
  SHADING: true,
};

const PURPLE_PALETTE = [
  { r: 0.486, g: 0.227, b: 0.929 }, // #7c3aed
  { r: 0.545, g: 0.361, b: 0.965 }, // #8b5cf6
  { r: 0.655, g: 0.545, b: 0.980 }, // #a78bfa
  { r: 0.388, g: 0.400, b: 0.945 }, // #6366f1
  { r: 0.600, g: 0.280, b: 0.940 }, // violet-magenta accent
];

const BASE_VERTEX_SHADER = `
  precision highp float;
  attribute vec2 aPosition;
  varying vec2 vUv;
  varying vec2 vL;
  varying vec2 vR;
  varying vec2 vT;
  varying vec2 vB;
  uniform vec2 texelSize;

  void main () {
    vUv = aPosition * 0.5 + 0.5;
    vL = vUv - vec2(texelSize.x, 0.0);
    vR = vUv + vec2(texelSize.x, 0.0);
    vT = vUv + vec2(0.0, texelSize.y);
    vB = vUv - vec2(0.0, texelSize.y);
    gl_Position = vec4(aPosition, 0.0, 1.0);
  }
`;

const CLEAR_SHADER = `
  precision mediump float;
  precision mediump sampler2D;
  varying highp vec2 vUv;
  uniform sampler2D uTexture;
  uniform float value;

  void main () {
    gl_FragColor = value * texture2D(uTexture, vUv);
  }
`;

const DISPLAY_SHADER = `
  precision highp float;
  precision highp sampler2D;
  varying vec2 vUv;
  varying vec2 vL;
  varying vec2 vR;
  varying vec2 vT;
  varying vec2 vB;
  uniform sampler2D uTexture;
  uniform vec2 texelSize;

  void main () {
    vec3 c = texture2D(uTexture, vUv).rgb;
    #ifdef SHADING
      vec3 lc = texture2D(uTexture, vL).rgb;
      vec3 rc = texture2D(uTexture, vR).rgb;
      vec3 tc = texture2D(uTexture, vT).rgb;
      vec3 bc = texture2D(uTexture, vB).rgb;

      float dx = length(rc) - length(lc);
      float dy = length(tc) - length(bc);

      vec3 n = normalize(vec3(dx, dy, length(texelSize)));
      vec3 l = vec3(0.0, 0.0, 1.0);
      float diffuse = clamp(dot(n, l) + 0.72, 0.72, 1.08);
      c *= diffuse;
    #endif

    float lum = max(c.r, max(c.g, c.b));
    float alpha = clamp(lum * 1.15, 0.0, 0.78);
    gl_FragColor = vec4(c * 0.78, alpha);
  }
`;

const SPLAT_SHADER = `
  precision highp float;
  precision highp sampler2D;
  varying vec2 vUv;
  uniform sampler2D uTarget;
  uniform float aspectRatio;
  uniform vec3 color;
  uniform vec2 point;
  uniform float radius;

  void main () {
    vec2 p = vUv - point.xy;
    p.x *= aspectRatio;
    vec3 splat = exp(-dot(p, p) / radius) * color;
    vec3 base = texture2D(uTarget, vUv).xyz;
    gl_FragColor = vec4(base + splat, 1.0);
  }
`;

const ADVECTION_SHADER = `
  precision highp float;
  precision highp sampler2D;
  varying vec2 vUv;
  uniform sampler2D uVelocity;
  uniform sampler2D uSource;
  uniform vec2 texelSize;
  uniform vec2 dyeTexelSize;
  uniform float dt;
  uniform float dissipation;

  vec4 bilerp (sampler2D sam, vec2 uv, vec2 tsize) {
    vec2 st = uv / tsize - 0.5;
    vec2 iuv = floor(st);
    vec2 fuv = fract(st);
    vec4 a = texture2D(sam, (iuv + vec2(0.5, 0.5)) * tsize);
    vec4 b = texture2D(sam, (iuv + vec2(1.5, 0.5)) * tsize);
    vec4 c = texture2D(sam, (iuv + vec2(0.5, 1.5)) * tsize);
    vec4 d = texture2D(sam, (iuv + vec2(1.5, 1.5)) * tsize);
    return mix(mix(a, b, fuv.x), mix(c, d, fuv.x), fuv.y);
  }

  void main () {
    #ifdef MANUAL_FILTERING
      vec2 coord = vUv - dt * bilerp(uVelocity, vUv, texelSize).xy * texelSize;
      vec4 result = bilerp(uSource, coord, dyeTexelSize);
    #else
      vec2 coord = vUv - dt * texture2D(uVelocity, vUv).xy * texelSize;
      vec4 result = texture2D(uSource, coord);
    #endif
    float decay = 1.0 + (1.0 - dissipation) * dt * 60.0;
    gl_FragColor = result / decay;
  }
`;

const DIVERGENCE_SHADER = `
  precision mediump float;
  precision mediump sampler2D;
  varying highp vec2 vUv;
  varying highp vec2 vL;
  varying highp vec2 vR;
  varying highp vec2 vT;
  varying highp vec2 vB;
  uniform sampler2D uVelocity;

  void main () {
    float L = texture2D(uVelocity, vL).x;
    float R = texture2D(uVelocity, vR).x;
    float T = texture2D(uVelocity, vT).y;
    float B = texture2D(uVelocity, vB).y;

    vec2 C = texture2D(uVelocity, vUv).xy;
    if (vL.x < 0.0) { L = -C.x; }
    if (vR.x > 1.0) { R = -C.x; }
    if (vT.y > 1.0) { T = -C.y; }
    if (vB.y < 0.0) { B = -C.y; }

    float div = 0.5 * (R - L + T - B);
    gl_FragColor = vec4(div, 0.0, 0.0, 1.0);
  }
`;

const CURL_SHADER = `
  precision mediump float;
  precision mediump sampler2D;
  varying highp vec2 vUv;
  varying highp vec2 vL;
  varying highp vec2 vR;
  varying highp vec2 vT;
  varying highp vec2 vB;
  uniform sampler2D uVelocity;

  void main () {
    float L = texture2D(uVelocity, vL).y;
    float R = texture2D(uVelocity, vR).y;
    float T = texture2D(uVelocity, vT).x;
    float B = texture2D(uVelocity, vB).x;
    float vorticity = R - L - T + B;
    gl_FragColor = vec4(0.5 * vorticity, 0.0, 0.0, 1.0);
  }
`;

const VORTICITY_SHADER = `
  precision highp float;
  precision highp sampler2D;
  varying vec2 vUv;
  varying vec2 vL;
  varying vec2 vR;
  varying vec2 vT;
  varying vec2 vB;
  uniform sampler2D uVelocity;
  uniform sampler2D uCurl;
  uniform float curl;
  uniform float dt;

  void main () {
    float L = texture2D(uCurl, vL).x;
    float R = texture2D(uCurl, vR).x;
    float T = texture2D(uCurl, vT).x;
    float B = texture2D(uCurl, vB).x;
    float C = texture2D(uCurl, vUv).x;

    vec2 force = 0.5 * vec2(abs(T) - abs(B), abs(R) - abs(L));
    force /= length(force) + 0.0001;
    force *= curl * C;
    force.y *= -1.0;

    vec2 velocity = texture2D(uVelocity, vUv).xy;
    velocity += force * dt;
    velocity = min(max(velocity, -1000.0), 1000.0);
    gl_FragColor = vec4(velocity, 0.0, 1.0);
  }
`;

const PRESSURE_SHADER = `
  precision mediump float;
  precision mediump sampler2D;
  varying highp vec2 vUv;
  varying highp vec2 vL;
  varying highp vec2 vR;
  varying highp vec2 vT;
  varying highp vec2 vB;
  uniform sampler2D uPressure;
  uniform sampler2D uDivergence;

  void main () {
    float L = texture2D(uPressure, vL).x;
    float R = texture2D(uPressure, vR).x;
    float T = texture2D(uPressure, vT).x;
    float B = texture2D(uPressure, vB).x;
    float divergence = texture2D(uDivergence, vUv).x;
    float pressure = (L + R + B + T - divergence) * 0.25;
    gl_FragColor = vec4(pressure, 0.0, 0.0, 1.0);
  }
`;

const GRADIENT_SUBTRACT_SHADER = `
  precision mediump float;
  precision mediump sampler2D;
  varying highp vec2 vUv;
  varying highp vec2 vL;
  varying highp vec2 vR;
  varying highp vec2 vT;
  varying highp vec2 vB;
  uniform sampler2D uPressure;
  uniform sampler2D uVelocity;

  void main () {
    float L = texture2D(uPressure, vL).x;
    float R = texture2D(uPressure, vR).x;
    float T = texture2D(uPressure, vT).x;
    float B = texture2D(uPressure, vB).x;
    vec2 velocity = texture2D(uVelocity, vUv).xy;
    velocity.xy -= vec2(R - L, T - B);
    gl_FragColor = vec4(velocity, 0.0, 1.0);
  }
`;

function supportRenderTextureFormat(gl, internalFormat, format, type) {
  const texture = gl.createTexture();
  gl.bindTexture(gl.TEXTURE_2D, texture);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.NEAREST);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.NEAREST);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
  gl.texImage2D(gl.TEXTURE_2D, 0, internalFormat, 4, 4, 0, format, type, null);

  const fbo = gl.createFramebuffer();
  gl.bindFramebuffer(gl.FRAMEBUFFER, fbo);
  gl.framebufferTexture2D(
    gl.FRAMEBUFFER,
    gl.COLOR_ATTACHMENT0,
    gl.TEXTURE_2D,
    texture,
    0
  );

  const status = gl.checkFramebufferStatus(gl.FRAMEBUFFER);
  gl.bindFramebuffer(gl.FRAMEBUFFER, null);
  gl.deleteFramebuffer(fbo);
  gl.deleteTexture(texture);
  return status === gl.FRAMEBUFFER_COMPLETE;
}

function getSupportedFormat(gl, internalFormat, format, type) {
  if (!supportRenderTextureFormat(gl, internalFormat, format, type)) {
    if (internalFormat === gl.R16F) {
      return getSupportedFormat(gl, gl.RG16F, gl.RG, type);
    }
    if (internalFormat === gl.RG16F) {
      return getSupportedFormat(gl, gl.RGBA16F, gl.RGBA, type);
    }
    return null;
  }
  return { internalFormat, format };
}

function getWebGLContext(canvas) {
  const params = {
    alpha: true,
    depth: false,
    stencil: false,
    antialias: false,
    preserveDrawingBuffer: false,
  };

  let gl = canvas.getContext('webgl2', params);
  const isWebGL2 = Boolean(gl);
  if (!isWebGL2) {
    gl =
      canvas.getContext('webgl', params) ||
      canvas.getContext('experimental-webgl', params);
  }
  if (!gl) return null;

  let halfFloat;
  let supportLinearFiltering;
  if (isWebGL2) {
    gl.getExtension('EXT_color_buffer_float');
    supportLinearFiltering = gl.getExtension('OES_texture_float_linear');
    halfFloat = gl.HALF_FLOAT;
  } else {
    const ext = gl.getExtension('OES_texture_half_float');
    halfFloat = ext ? ext.HALF_FLOAT_OES : null;
    supportLinearFiltering = gl.getExtension('OES_texture_half_float_linear');
  }

  gl.clearColor(0.0, 0.0, 0.0, 0.0);

  let formatRGBA = null;
  let formatRG = null;
  let formatR = null;

  if (halfFloat) {
    if (isWebGL2) {
      formatRGBA = getSupportedFormat(gl, gl.RGBA16F, gl.RGBA, halfFloat);
      formatRG = getSupportedFormat(gl, gl.RG16F, gl.RG, halfFloat);
      formatR = getSupportedFormat(gl, gl.R16F, gl.RED, halfFloat);
    } else {
      formatRGBA = getSupportedFormat(gl, gl.RGBA, gl.RGBA, halfFloat);
      formatRG = formatRGBA;
      formatR = formatRGBA;
    }
  }

  if (!formatRGBA) return null;

  return {
    gl,
    ext: {
      formatRGBA,
      formatRG: formatRG || formatRGBA,
      formatR: formatR || formatRGBA,
      halfFloatTexType: halfFloat,
      supportLinearFiltering: Boolean(supportLinearFiltering),
    },
  };
}

function compileShader(gl, type, source, keywords = []) {
  let prefix = '';
  for (const kw of keywords) {
    prefix += `#define ${kw}\n`;
  }
  const shader = gl.createShader(type);
  gl.shaderSource(shader, prefix + source);
  gl.compileShader(shader);
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    gl.deleteShader(shader);
    return null;
  }
  return shader;
}

function createProgram(gl, vertexShader, fragmentSource, keywords = []) {
  const fragmentShader = compileShader(gl, gl.FRAGMENT_SHADER, fragmentSource, keywords);
  if (!fragmentShader) return null;

  const program = gl.createProgram();
  gl.attachShader(program, vertexShader);
  gl.attachShader(program, fragmentShader);
  gl.linkProgram(program);
  gl.deleteShader(fragmentShader);

  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
    gl.deleteProgram(program);
    return null;
  }

  const uniforms = {};
  const uniformCount = gl.getProgramParameter(program, gl.ACTIVE_UNIFORMS);
  for (let i = 0; i < uniformCount; i += 1) {
    const info = gl.getActiveUniform(program, i);
    if (info) {
      uniforms[info.name] = gl.getUniformLocation(program, info.name);
    }
  }

  return {
    program,
    uniforms,
    bind() {
      gl.useProgram(program);
    },
  };
}

function createFBO(gl, w, h, internalFormat, format, type, filter) {
  gl.activeTexture(gl.TEXTURE0);
  const texture = gl.createTexture();
  gl.bindTexture(gl.TEXTURE_2D, texture);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, filter);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, filter);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
  gl.texImage2D(gl.TEXTURE_2D, 0, internalFormat, w, h, 0, format, type, null);

  const fbo = gl.createFramebuffer();
  gl.bindFramebuffer(gl.FRAMEBUFFER, fbo);
  gl.framebufferTexture2D(
    gl.FRAMEBUFFER,
    gl.COLOR_ATTACHMENT0,
    gl.TEXTURE_2D,
    texture,
    0
  );
  gl.viewport(0, 0, w, h);
  gl.clear(gl.COLOR_BUFFER_BIT);

  return {
    texture,
    fbo,
    width: w,
    height: h,
    texelSizeX: 1.0 / w,
    texelSizeY: 1.0 / h,
    attach(id) {
      gl.activeTexture(gl.TEXTURE0 + id);
      gl.bindTexture(gl.TEXTURE_2D, texture);
      return id;
    },
  };
}

function createDoubleFBO(gl, w, h, internalFormat, format, type, filter) {
  let fbo1 = createFBO(gl, w, h, internalFormat, format, type, filter);
  let fbo2 = createFBO(gl, w, h, internalFormat, format, type, filter);

  return {
    width: w,
    height: h,
    texelSizeX: fbo1.texelSizeX,
    texelSizeY: fbo1.texelSizeY,
    get read() {
      return fbo1;
    },
    set read(value) {
      fbo1 = value;
    },
    get write() {
      return fbo2;
    },
    set write(value) {
      fbo2 = value;
    },
    swap() {
      const temp = fbo1;
      fbo1 = fbo2;
      fbo2 = temp;
    },
  };
}

function getResolution(gl, resolution) {
  let aspectRatio = gl.drawingBufferWidth / Math.max(gl.drawingBufferHeight, 1);
  if (aspectRatio < 1) aspectRatio = 1.0 / aspectRatio;
  const min = Math.round(resolution);
  const max = Math.round(resolution * aspectRatio);
  if (gl.drawingBufferWidth > gl.drawingBufferHeight) {
    return { width: max, height: min };
  }
  return { width: min, height: max };
}

export function initWebGLFluid(canvas) {
  const context = getWebGLContext(canvas);
  if (!context) return null;

  const { gl, ext } = context;

  const baseVertexShader = compileShader(gl, gl.VERTEX_SHADER, BASE_VERTEX_SHADER);
  if (!baseVertexShader) return null;

  const filteringKeywords = ext.supportLinearFiltering ? [] : ['MANUAL_FILTERING'];
  const displayKeywords = CONFIG.SHADING ? ['SHADING'] : [];

  const programs = {
    clear: createProgram(gl, baseVertexShader, CLEAR_SHADER),
    display: createProgram(gl, baseVertexShader, DISPLAY_SHADER, displayKeywords),
    splat: createProgram(gl, baseVertexShader, SPLAT_SHADER),
    advection: createProgram(gl, baseVertexShader, ADVECTION_SHADER, filteringKeywords),
    divergence: createProgram(gl, baseVertexShader, DIVERGENCE_SHADER),
    curl: createProgram(gl, baseVertexShader, CURL_SHADER),
    vorticity: createProgram(gl, baseVertexShader, VORTICITY_SHADER),
    pressure: createProgram(gl, baseVertexShader, PRESSURE_SHADER),
    gradientSubtract: createProgram(gl, baseVertexShader, GRADIENT_SUBTRACT_SHADER),
  };

  if (Object.values(programs).some((p) => !p)) {
    gl.deleteShader(baseVertexShader);
    return null;
  }

  const vbo = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, vbo);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, -1, 1, 1, 1, 1, -1]), gl.STATIC_DRAW);

  const ibo = gl.createBuffer();
  gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, ibo);
  gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, new Uint16Array([0, 1, 2, 0, 2, 3]), gl.STATIC_DRAW);

  gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
  gl.enableVertexAttribArray(0);

  const blit = (target) => {
    if (target == null) {
      gl.viewport(0, 0, gl.drawingBufferWidth, gl.drawingBufferHeight);
      gl.bindFramebuffer(gl.FRAMEBUFFER, null);
    } else {
      gl.viewport(0, 0, target.width, target.height);
      gl.bindFramebuffer(gl.FRAMEBUFFER, target.fbo);
    }
    gl.drawElements(gl.TRIANGLES, 6, gl.UNSIGNED_SHORT, 0);
  };

  let dye = null;
  let velocity = null;
  let divergence = null;
  let curl = null;
  let pressure = null;

  const deleteFBO = (item) => {
    if (!item) return;
    gl.deleteFramebuffer(item.fbo);
    gl.deleteTexture(item.texture);
  };

  const deleteAllFramebuffers = () => {
    if (dye) {
      deleteFBO(dye.read);
      deleteFBO(dye.write);
    }
    if (velocity) {
      deleteFBO(velocity.read);
      deleteFBO(velocity.write);
    }
    deleteFBO(divergence);
    deleteFBO(curl);
    if (pressure) {
      deleteFBO(pressure.read);
      deleteFBO(pressure.write);
    }
  };

  const initFramebuffers = () => {
    deleteAllFramebuffers();

    const simRes = getResolution(gl, CONFIG.SIM_RESOLUTION);
    const dyeRes = getResolution(
      gl,
      window.innerWidth < 768 ? 512 : CONFIG.DYE_RESOLUTION
    );
    const texType = ext.halfFloatTexType;
    const rgba = ext.formatRGBA;
    const rg = ext.formatRG;
    const r = ext.formatR;
    const filtering = ext.supportLinearFiltering ? gl.LINEAR : gl.NEAREST;

    dye = createDoubleFBO(
      gl,
      dyeRes.width,
      dyeRes.height,
      rgba.internalFormat,
      rgba.format,
      texType,
      filtering
    );
    velocity = createDoubleFBO(
      gl,
      simRes.width,
      simRes.height,
      rg.internalFormat,
      rg.format,
      texType,
      filtering
    );
    divergence = createFBO(
      gl,
      simRes.width,
      simRes.height,
      r.internalFormat,
      r.format,
      texType,
      gl.NEAREST
    );
    curl = createFBO(
      gl,
      simRes.width,
      simRes.height,
      r.internalFormat,
      r.format,
      texType,
      gl.NEAREST
    );
    pressure = createDoubleFBO(
      gl,
      simRes.width,
      simRes.height,
      r.internalFormat,
      r.format,
      texType,
      gl.NEAREST
    );
  };

  const resizeCanvas = () => {
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    const width = Math.max(1, Math.floor(window.innerWidth * dpr));
    const height = Math.max(1, Math.floor(window.innerHeight * dpr));
    if (canvas.width !== width || canvas.height !== height) {
      canvas.width = width;
      canvas.height = height;
      return true;
    }
    return false;
  };

  resizeCanvas();
  initFramebuffers();

  const correctRadius = (radius) => {
    const aspectRatio = canvas.width / Math.max(canvas.height, 1);
    return aspectRatio > 1 ? radius * aspectRatio : radius;
  };

  const splat = (x, y, dx, dy, color) => {
    programs.splat.bind();
    gl.uniform1i(programs.splat.uniforms.uTarget, velocity.read.attach(0));
    gl.uniform1f(
      programs.splat.uniforms.aspectRatio,
      canvas.width / Math.max(canvas.height, 1)
    );
    gl.uniform2f(programs.splat.uniforms.point, x, y);
    gl.uniform3f(programs.splat.uniforms.color, dx, dy, 0.0);
    gl.uniform1f(
      programs.splat.uniforms.radius,
      correctRadius(CONFIG.SPLAT_RADIUS / 100.0)
    );
    blit(velocity.write);
    velocity.swap();

    gl.uniform1i(programs.splat.uniforms.uTarget, dye.read.attach(0));
    gl.uniform3f(programs.splat.uniforms.color, color.r, color.g, color.b);
    blit(dye.write);
    dye.swap();
  };

  let colorIndex = 0;
  let colorProgress = 0;
  const nextPurpleColor = () => {
    colorProgress += 0.045;
    if (colorProgress >= 1) {
      colorProgress = 0;
      colorIndex = (colorIndex + 1) % PURPLE_PALETTE.length;
    }
    const c1 = PURPLE_PALETTE[colorIndex];
    const c2 = PURPLE_PALETTE[(colorIndex + 1) % PURPLE_PALETTE.length];
    return {
      r: (c1.r + (c2.r - c1.r) * colorProgress) * 0.42,
      g: (c1.g + (c2.g - c1.g) * colorProgress) * 0.42,
      b: (c1.b + (c2.b - c1.b) * colorProgress) * 0.42,
    };
  };

  const pointer = {
    texcoordX: 0,
    texcoordY: 0,
    prevTexcoordX: 0,
    prevTexcoordY: 0,
    deltaX: 0,
    deltaY: 0,
    moved: false,
    initialized: false,
  };

  const correctDeltaX = (delta) => {
    const aspectRatio = canvas.width / Math.max(canvas.height, 1);
    return aspectRatio < 1 ? delta * aspectRatio : delta;
  };

  const correctDeltaY = (delta) => {
    const aspectRatio = canvas.width / Math.max(canvas.height, 1);
    return aspectRatio > 1 ? delta / aspectRatio : delta;
  };

  const handlePointerMove = (event) => {
    if (event.pointerType === 'touch') return;
    const x = event.clientX / Math.max(window.innerWidth, 1);
    const y = 1.0 - event.clientY / Math.max(window.innerHeight, 1);

    if (!pointer.initialized) {
      pointer.initialized = true;
      pointer.texcoordX = x;
      pointer.texcoordY = y;
      pointer.prevTexcoordX = x;
      pointer.prevTexcoordY = y;
      return;
    }

    pointer.prevTexcoordX = pointer.texcoordX;
    pointer.prevTexcoordY = pointer.texcoordY;
    pointer.texcoordX = x;
    pointer.texcoordY = y;
    pointer.deltaX = correctDeltaX(x - pointer.prevTexcoordX);
    pointer.deltaY = correctDeltaY(y - pointer.prevTexcoordY);
    pointer.moved = Math.abs(pointer.deltaX) > 0 || Math.abs(pointer.deltaY) > 0;
  };

  const handlePointerDown = (event) => {
    if (event.pointerType === 'touch') return;
    const x = event.clientX / Math.max(window.innerWidth, 1);
    const y = 1.0 - event.clientY / Math.max(window.innerHeight, 1);
    const angle = Math.random() * Math.PI * 2;
    const burst = 140;
    splat(
      x,
      y,
      Math.cos(angle) * burst,
      Math.sin(angle) * burst,
      nextPurpleColor()
    );
  };

  const handleResize = () => {
    if (resizeCanvas()) {
      initFramebuffers();
    }
  };

  const stepSimulation = (dt) => {
    gl.disable(gl.BLEND);

    programs.curl.bind();
    gl.uniform2f(
      programs.curl.uniforms.texelSize,
      velocity.texelSizeX,
      velocity.texelSizeY
    );
    gl.uniform1i(programs.curl.uniforms.uVelocity, velocity.read.attach(0));
    blit(curl);

    programs.vorticity.bind();
    gl.uniform2f(
      programs.vorticity.uniforms.texelSize,
      velocity.texelSizeX,
      velocity.texelSizeY
    );
    gl.uniform1i(programs.vorticity.uniforms.uVelocity, velocity.read.attach(0));
    gl.uniform1i(programs.vorticity.uniforms.uCurl, curl.attach(1));
    gl.uniform1f(programs.vorticity.uniforms.curl, CONFIG.CURL);
    gl.uniform1f(programs.vorticity.uniforms.dt, dt);
    blit(velocity.write);
    velocity.swap();

    programs.divergence.bind();
    gl.uniform2f(
      programs.divergence.uniforms.texelSize,
      velocity.texelSizeX,
      velocity.texelSizeY
    );
    gl.uniform1i(programs.divergence.uniforms.uVelocity, velocity.read.attach(0));
    blit(divergence);

    programs.clear.bind();
    gl.uniform1i(programs.clear.uniforms.uTexture, pressure.read.attach(0));
    gl.uniform1f(programs.clear.uniforms.value, CONFIG.PRESSURE);
    blit(pressure.write);
    pressure.swap();

    programs.pressure.bind();
    gl.uniform2f(
      programs.pressure.uniforms.texelSize,
      velocity.texelSizeX,
      velocity.texelSizeY
    );
    gl.uniform1i(programs.pressure.uniforms.uDivergence, divergence.attach(0));
    for (let i = 0; i < CONFIG.PRESSURE_ITERATIONS; i += 1) {
      gl.uniform1i(programs.pressure.uniforms.uPressure, pressure.read.attach(1));
      blit(pressure.write);
      pressure.swap();
    }

    programs.gradientSubtract.bind();
    gl.uniform2f(
      programs.gradientSubtract.uniforms.texelSize,
      velocity.texelSizeX,
      velocity.texelSizeY
    );
    gl.uniform1i(
      programs.gradientSubtract.uniforms.uPressure,
      pressure.read.attach(0)
    );
    gl.uniform1i(
      programs.gradientSubtract.uniforms.uVelocity,
      velocity.read.attach(1)
    );
    blit(velocity.write);
    velocity.swap();

    programs.advection.bind();
    gl.uniform2f(
      programs.advection.uniforms.texelSize,
      velocity.texelSizeX,
      velocity.texelSizeY
    );
    if (!ext.supportLinearFiltering) {
      gl.uniform2f(
        programs.advection.uniforms.dyeTexelSize,
        velocity.texelSizeX,
        velocity.texelSizeY
      );
    }
    const velocityId = velocity.read.attach(0);
    gl.uniform1i(programs.advection.uniforms.uVelocity, velocityId);
    gl.uniform1i(programs.advection.uniforms.uSource, velocityId);
    gl.uniform1f(programs.advection.uniforms.dt, dt);
    gl.uniform1f(programs.advection.uniforms.dissipation, CONFIG.VELOCITY_DISSIPATION);
    blit(velocity.write);
    velocity.swap();

    if (!ext.supportLinearFiltering) {
      gl.uniform2f(
        programs.advection.uniforms.dyeTexelSize,
        dye.texelSizeX,
        dye.texelSizeY
      );
    }
    gl.uniform1i(programs.advection.uniforms.uVelocity, velocity.read.attach(0));
    gl.uniform1i(programs.advection.uniforms.uSource, dye.read.attach(1));
    gl.uniform1f(programs.advection.uniforms.dissipation, CONFIG.DENSITY_DISSIPATION);
    blit(dye.write);
    dye.swap();
  };

  const render = () => {
    gl.enable(gl.BLEND);
    gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA);
    gl.viewport(0, 0, gl.drawingBufferWidth, gl.drawingBufferHeight);
    gl.bindFramebuffer(gl.FRAMEBUFFER, null);
    gl.clear(gl.COLOR_BUFFER_BIT);

    programs.display.bind();
    if (CONFIG.SHADING) {
      gl.uniform2f(
        programs.display.uniforms.texelSize,
        1.0 / Math.max(gl.drawingBufferWidth, 1),
        1.0 / Math.max(gl.drawingBufferHeight, 1)
      );
    }
    gl.uniform1i(programs.display.uniforms.uTexture, dye.read.attach(0));
    blit(null);
  };

  let lastTime = performance.now();
  let rafId = null;
  let paused = document.hidden;

  const update = (now) => {
    if (paused) {
      rafId = null;
      return;
    }

    const dt = Math.min((now - lastTime) / 1000, 0.016666);
    lastTime = now;

    if (pointer.moved) {
      pointer.moved = false;
      splat(
        pointer.texcoordX,
        pointer.texcoordY,
        pointer.deltaX * CONFIG.SPLAT_FORCE,
        pointer.deltaY * CONFIG.SPLAT_FORCE,
        nextPurpleColor()
      );
    }

    stepSimulation(dt);
    render();
    rafId = window.requestAnimationFrame(update);
  };

  const handleVisibilityChange = () => {
    paused = document.hidden;
    if (!paused && rafId === null) {
      lastTime = performance.now();
      rafId = window.requestAnimationFrame(update);
    }
  };

  window.addEventListener('pointermove', handlePointerMove, { passive: true });
  window.addEventListener('pointerdown', handlePointerDown, { passive: true });
  window.addEventListener('resize', handleResize, { passive: true });
  document.addEventListener('visibilitychange', handleVisibilityChange);

  if (!paused) {
    rafId = window.requestAnimationFrame(update);
  }

  return () => {
    if (rafId !== null) {
      window.cancelAnimationFrame(rafId);
    }
    window.removeEventListener('pointermove', handlePointerMove);
    window.removeEventListener('pointerdown', handlePointerDown);
    window.removeEventListener('resize', handleResize);
    document.removeEventListener('visibilitychange', handleVisibilityChange);

    deleteAllFramebuffers();
    for (const p of Object.values(programs)) {
      gl.deleteProgram(p.program);
    }
    gl.deleteShader(baseVertexShader);
    gl.deleteBuffer(vbo);
    gl.deleteBuffer(ibo);
  };
}
