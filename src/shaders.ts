/** Shared by every material: sky colour, fog, and the common uniforms. */
const COMMON = /* glsl */ `
precision highp float;
uniform vec3 uMoon;
uniform vec3 uSun;
uniform vec3 uEye;
uniform float uTime;
uniform float uFog;
uniform sampler2D uNoise;
/** Light of the fireworks above the street. */
uniform vec3 uFlash;

/** normalize() of a zero vector and pow() of a hair below zero are undefined, and differ between GPUs. */
vec3 unit(vec3 v) { return v / sqrt(max(dot(v, v), 1e-12)); }
float rimOf(float facing, float power) { return pow(max(1.0 - facing, 0.0), power); }

vec3 flashAt(vec3 p, vec3 n) {
  vec3 to = vec3(0.0, 85.0, -20.0) - p;
  return uFlash * (0.3 + 0.7 * max(dot(n, normalize(to)), 0.0)) * exp(-length(to) * 0.008);
}

vec3 skyBase(vec3 d) {
  float h = max(d.y, 0.0);
  vec3 c = mix(vec3(0.0085, 0.0230, 0.0960), vec3(0.0006, 0.0018, 0.0130), pow(h, 0.42));
  float m = max(dot(d, uMoon), 0.0);
  c += vec3(0.008, 0.022, 0.078) * pow(m, 5.0);
  c += vec3(0.030, 0.058, 0.150) * pow(m, 60.0);
  float s = max(dot(d, uSun), 0.0);
  c += vec3(0.040, 0.018, 0.070) * pow(s, 3.0) + vec3(0.26, 0.085, 0.045) * pow(s, 30.0);
  return c;
}

/** Low golden light: full on the snowfield, a hint on whatever rises above the streets. */
float sunReach(vec3 p) {
  return max(smoothstep(-405.0, -432.0, p.z), smoothstep(12.0, 50.0, p.y) * 0.30);
}

float fogAmount(vec3 p) {
  float dist = length(p - uEye);
  float low = mix(0.35, 1.0, exp(-max(p.y, 0.0) * 0.035));
  return 1.0 - exp(-pow(dist * uFog, 1.35) * low);
}

vec3 applyFog(vec3 c, vec3 p) {
  vec3 d = normalize(p - uEye);
  d.y = max(d.y, 0.015);
  // Beyond the last cliff everything sinks into a sea of cloud.
  float sea = smoothstep(-478.0, -505.0, p.z) * smoothstep(13.8, 8.0, p.y);
  return mix(c, skyBase(d) * 1.12, max(fogAmount(p), sea));
}
`;

const BOB = /* glsl */ `
#ifdef LITE
#define LARGEST 0.13
#else
#define LARGEST 0.24
#endif
float bobOffset(vec2 bob) { return bob.x * sin(uTime * 0.55 + bob.y); }
`;

export const worldVertex = /* glsl */ `
${COMMON}
${BOB}
uniform float uMirror;
#ifdef PLACED
uniform mat4 uPlace;
#endif
attribute vec3 aCol;
attribute vec3 aGlow;
attribute vec4 aInfo;
#ifdef SCATTER
attribute vec3 aWarm;
#endif
#ifdef PEOPLE
attribute float aLimb;
attribute vec3 aCoat;
attribute vec2 aWalk;
#endif
varying vec3 vPos;
varying vec3 vRest;
varying vec3 vNor;
varying vec3 vCol;
varying vec3 vGlow;
varying vec2 vUv;
varying vec2 vMat;
void main() {
  vec3 p = position;
  vec3 n = normal;
  vCol = aCol;
#ifdef PEOPLE
  float swing = sin(uTime * 6.2 * aWalk.y + aWalk.x) * aLimb * 0.55 * min(aWalk.y, 1.0);
  float pivot = 0.82;
  float dy = min(p.y - pivot, 0.0);
  p.z += sin(swing) * -dy * abs(aLimb);
  p.y += abs(sin(uTime * 6.2 * aWalk.y + aWalk.x)) * 0.035 * aWalk.y;
  vCol = mix(aCol, aCoat, step(0.99, aCol.r));
  p = (instanceMatrix * vec4(p, 1.0)).xyz;
  // Someone the visitor walks right through draws aside instead of filling the picture.
  p = mix(instanceMatrix[3].xyz, p, smoothstep(0.45, 1.0, distance(instanceMatrix[3].xz, uEye.xz)));
  n = mat3(instanceMatrix) * n;
#endif
#ifdef SCATTER
  p = (instanceMatrix * vec4(p, 1.0)).xyz;
  n = mat3(instanceMatrix) * n;
#endif
  vRest = p;
#ifdef PLACED
  p.y += aInfo.y * sin(uTime * 5.0 + aInfo.z);
  p = (uPlace * vec4(p, 1.0)).xyz;
  n = mat3(uPlace) * n;
#else
  p.y += bobOffset(aInfo.yz);
#endif
  if (uMirror > 0.5) p.y = max(p.y, 0.0);
  vPos = p;
  vNor = n;
  vGlow = aGlow;
#ifdef SCATTER
  vGlow = aWarm * (0.30 + 0.70 * exp(-max(position.y, 0.0) * 0.30));
#endif
  vUv = uv;
  vMat = vec2(aInfo.x, aInfo.w);
  gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.0);
}
`;

export const worldFragment = /* glsl */ `
${COMMON}
varying vec3 vPos;
varying vec3 vRest;
varying vec3 vNor;
varying vec3 vCol;
varying vec3 vGlow;
varying vec2 vUv;
varying vec2 vMat;

vec3 bump(vec3 n, vec2 q, float scale, float amount) {
  float c = texture2D(uNoise, q * scale).r;
  float dx = texture2D(uNoise, q * scale + vec2(0.008, 0.0)).r - c;
  float dy = texture2D(uNoise, q * scale + vec2(0.0, 0.008)).r - c;
  return unit(n + vec3(-dx, 0.0, -dy) * amount);
}

void main() {
  float mat = floor(vMat.x + 0.5);
  vec3 N = unit(vNor) * (gl_FrontFacing ? 1.0 : -1.0);
  vec3 V = normalize(uEye - vPos);
  vec3 alb = vCol;
  vec3 glow = vGlow;
  vec3 emit = vec3(0.0);
  float moonWrap = 0.0;
  float rim = 0.10;
  vec2 q = abs(N.y) > 0.6 ? vRest.xz : vec2(vRest.x + vRest.z, vRest.y);

  if (mat == 1.0) {
    N = bump(N, q, 0.16, 5.0);
#ifndef LITE
    N = bump(N, q, 0.9, 1.6);
#endif
    moonWrap = 0.25;
    rim = 0.22;
    float grain = texture2D(uNoise, q * 3.1).b;
    float spark = step(0.986, grain) * step(0.55, fract(grain * 91.0 + dot(V, vec3(7.0, 5.0, 9.0))));
    emit += vec3(0.5, 0.7, 1.0) * spark * 0.35 * exp(-length(vPos - uEye) * 0.09) + glow * spark * 0.8;
  } else if (mat == 0.0) {
    alb *= 0.65 + 0.7 * texture2D(uNoise, q * 0.35).r;
  } else if (mat == 2.0) {
    alb *= 0.5 + texture2D(uNoise, vec2(q.x * 1.4, q.y * 0.18)).g;
  } else if (mat == 6.0) {
    vec2 b = q * vec2(1.6, 3.4);
    b.x += 0.5 * mod(floor(b.y), 2.0);
    vec2 f = abs(fract(b) - 0.5);
    float joint = smoothstep(0.40, 0.48, max(f.x, f.y));
    alb *= (0.6 + 0.8 * texture2D(uNoise, floor(b) * 0.137).b) * (1.0 - 0.6 * joint);
  } else if (mat == 3.0) {
    // Lit room behind mullions, brighter low down, with curtains at the sides.
    vec2 g = abs(fract(vUv * vec2(2.0, 3.0)) - 0.5);
    float bars = 1.0 - smoothstep(0.42, 0.46, max(g.x, g.y));
    float curtain = smoothstep(0.02, 0.30, vUv.x) * smoothstep(0.02, 0.30, 1.0 - vUv.x);
    float room = 0.45 + 0.75 * exp(-6.0 * dot(vUv - vec2(0.3 + 0.4 * vCol.r, 0.45), vUv - vec2(0.3 + 0.4 * vCol.r, 0.45)));
    vec3 tone = mix(vec3(1.0, 0.20, 0.025), vec3(1.0, 0.34, 0.07), vCol.g);
    emit += tone * vMat.y * bars * room * mix(0.35, 1.0, curtain) * 0.50;
    // A small tree or a pair of candles on the sill, and frost creeping in from the pane corners.
    vec2 w = vUv - vec2(0.5, 0.04);
    if (vCol.b < 0.4) {
      float tree = smoothstep(0.02, -0.02, abs(w.x) - 0.24 * (1.0 - fract(w.y * 4.5) * 0.35) * (1.0 - w.y / 0.62)) * smoothstep(0.0, 0.02, w.y) * smoothstep(0.64, 0.60, w.y);
      float lamp = smoothstep(0.80, 0.92, texture2D(uNoise, vUv * vec2(1.1, 1.7) + vCol.r).b);
      emit *= 1.0 - 0.72 * tree;
      emit += vec3(1.0, 0.45, 0.15) * tree * lamp * bars * 1.2;
    } else {
      vec2 c = vec2(abs(w.x) - 0.2, (w.y - 0.26) * 0.8);
      emit += vec3(1.0, 0.62, 0.25) * bars * (exp(-420.0 * dot(c, c)) * 1.5 + exp(-26.0 * dot(c, c)) * 0.22);
    }
    float frost = smoothstep(0.52, 0.80, g.x + g.y + 0.25 * (texture2D(uNoise, q * 0.9).r - 0.5) - 0.18 * vUv.y) * bars;
    emit = mix(emit, vec3(0.30, 0.34, 0.46), frost * 0.55);
    alb = mix(vec3(0.17, 0.085, 0.05), vec3(0.02), bars);
  } else if (mat == 4.0) {
    N = bump(N, q, 0.35, 3.0);
    float vein = texture2D(uNoise, q * 0.22).r;
    float f = rimOf(abs(dot(N, V)), 2.4);
    emit += vec3(0.05, 0.19, 0.42) * (0.20 + 1.5 * f) + vec3(0.12, 0.34, 0.60) * smoothstep(0.035, 0.0, abs(vein - 0.5)) * 0.5;
    rim = 0.5;
  } else if (mat == 5.0) {
    vec3 r = reflect(-V, N);
    float f = 0.25 + 0.75 * rimOf(max(dot(N, V), 0.0), 3.0);
    float town = texture2D(uNoise, r.xz * 0.9 + r.y).g;
    vec3 env = skyBase(vec3(r.x, abs(r.y), r.z)) * 3.0 + vec3(1.0, 0.38, 0.09) * smoothstep(0.60, 0.72, town) * smoothstep(0.35, -0.25, r.y) * 1.6;
    env += vec3(0.8, 0.9, 1.0) * pow(max(dot(r, uMoon), 0.0), 220.0) * 6.0;
    emit += mix(alb, vec3(0.8), f * 0.5) * env + alb * 0.05;
    alb *= 0.25;
  } else if (mat == 7.0) {
    alb *= 0.5 + texture2D(uNoise, q * 1.7).g;
  } else if (mat == 11.0) {
    // Fir bough: snow lies on top and frays into needles towards the rim (v = 0); the underside stays dark.
    float clump = texture2D(uNoise, q * 0.42).r * 0.6 + texture2D(uNoise, q * 1.9).g * 0.4;
    float frost = gl_FrontFacing ? smoothstep(0.10, 0.44, vUv.y + (clump - 0.5) * 0.75) : 0.0;
    alb = mix(vCol * (0.5 + 1.3 * clump), vec3(0.50, 0.62, 0.92), frost * 0.9);
    moonWrap = 0.25 * frost;
    rim = 0.10 + 0.12 * frost;
  } else if (mat == 8.0) {
    emit += vCol * 2.1;
  } else if (mat == 9.0) {
    float s = sin((vUv.x * 150.0 + vUv.y * 6.2831));
    alb = mix(vCol, vec3(0.75, 0.8, 0.95), smoothstep(-0.12, 0.12, s));
    glow *= 1.2;
    rim = 0.35;
  }

  if (mat == 10.0) {
    // Backdrop: moonlit silhouettes under a fixed haze, sinking into valley mist.
    vec3 d = normalize(vPos - uEye);
    d.y = max(d.y, 0.02);
    N = bump(N, vec2(vRest.x + vRest.z * 0.5, vRest.y + vRest.z * 0.5), 0.016, 7.0);
    N = bump(N, vec2(vRest.x + vRest.z * 0.5, vRest.y + vRest.z * 0.5), 0.06, 3.0);
    vec3 lit = alb * (vec3(0.020, 0.036, 0.105) + vec3(0.085, 0.165, 0.420) * max(dot(N, uMoon) + 0.15, 0.0) + vec3(0.80, 0.34, 0.13) * max(dot(N, uSun), 0.0) * 0.55);
    // Wooded lower slopes and wind-cut snow above, both finer than the mesh.
    vec2 face = vec2(vRest.x + vRest.z * 0.6, vRest.y * 1.6 + vRest.z * 0.35);
    float grove = smoothstep(0.36, 0.52, texture2D(uNoise, face * 0.009).r) * smoothstep(120.0, 30.0, vRest.y);
    float crown = texture2D(uNoise, face * 0.085).a;
    float snowy = step(0.3, vCol.r);
    lit = mix(lit, lit * (0.16 + 0.55 * crown), grove * snowy * 0.85);
    lit *= mix(1.0, 0.55 + 0.9 * texture2D(uNoise, face * vec2(0.030, 0.012)).r, snowy);
    lit *= 0.7 + 0.6 * texture2D(uNoise, face * 0.011).r;
    lit += alb * flashAt(vPos, N) * 0.8;
    float mist = clamp(vMat.y + 0.45 * exp(-max(vPos.y, 0.0) * 0.045), 0.0, 0.96);
    gl_FragColor = vec4(mix(lit, skyBase(d) * 1.25, mist), 1.0);
    return;
  }

  float moon = max((dot(N, uMoon) + moonWrap) / (1.0 + moonWrap), 0.0);
  vec3 ambient = mix(vec3(0.006, 0.009, 0.030), vec3(0.016, 0.032, 0.105), N.y * 0.5 + 0.5) * (mat == 6.0 ? 2.6 : 1.0);
  float fres = rimOf(max(dot(N, V), 0.0), 3.0);
  vec3 gold = vec3(0.95, 0.38, 0.12) * max(dot(N, uSun), 0.0) * sunReach(vPos);
  vec3 c = alb * (ambient + vec3(0.10, 0.19, 0.46) * moon + gold + glow) + emit;
  c += vec3(0.05, 0.10, 0.28) * fres * rim * (0.35 + 0.65 * max(N.y, 0.0));
  c += alb * flashAt(vPos, N) * 1.3;
  // Smoothed edges can carry vertex light a little below zero, which the film curve would turn into white specks.
  gl_FragColor = vec4(max(applyFog(c, vPos), 0.0), 1.0);
}
`;

export const groundVertex = /* glsl */ `
${COMMON}
uniform mat4 uMirrorMatrix;
attribute vec3 aGlow;
/** wetness, ice, moon visibility */
attribute vec3 aGround;
varying vec3 vPos;
varying vec3 vNor;
varying vec3 vGlow;
varying vec3 vGround;
varying vec4 vMirror;
void main() {
  vPos = position;
  vNor = normal;
  vGlow = aGlow;
  vGround = aGround;
  vMirror = uMirrorMatrix * vec4(position.x, 0.0, position.z, 1.0);
  gl_Position = projectionMatrix * viewMatrix * vec4(position, 1.0);
}
`;

export const groundFragment = /* glsl */ `
${COMMON}
uniform sampler2D uReflection;
varying vec3 vPos;
varying vec3 vNor;
varying vec3 vGlow;
varying vec3 vGround;
varying vec4 vMirror;

void main() {
  vec2 q = vPos.xz;
  vec3 V = normalize(uEye - vPos);
  float dist = length(uEye - vPos);
  float near = exp(-dist * 0.045);
  float wet = vGround.x;
  float ice = vGround.y;

  // Snow: broad drifts, then crusty small relief that fades with distance.
  float e = 0.008;
  float c0 = texture2D(uNoise, q * 0.11).r;
  vec2 g0 = vec2(texture2D(uNoise, q * 0.11 + vec2(e, 0.0)).r, texture2D(uNoise, q * 0.11 + vec2(0.0, e)).r) - c0;
  float c1 = texture2D(uNoise, q * 0.55).a;
  vec2 g1 = vec2(texture2D(uNoise, q * 0.55 + vec2(e, 0.0)).a, texture2D(uNoise, q * 0.55 + vec2(0.0, e)).a) - c1;
  vec3 N = unit(vNor + vec3(-g0.x, 0.0, -g0.y) * 4.0 + vec3(-g1.x, 0.0, -g1.y) * 5.0 * (0.25 + 0.75 * near) * (1.0 - 0.65 * smoothstep(-396.0, -430.0, vPos.z)));

  // Slopes: drifts and wind ridges large enough to read from far above.
  float slope = 1.0 - smoothstep(0.02, 0.35, wet);
  float d0 = texture2D(uNoise, q * 0.024).r;
  float d1 = texture2D(uNoise, q * vec2(0.075, 0.036) + 0.3).a;
  vec2 dg = vec2(texture2D(uNoise, q * 0.024 + vec2(e, 0.0)).r, texture2D(uNoise, q * 0.024 + vec2(0.0, e)).r) - d0;
  vec2 dh = vec2(texture2D(uNoise, q * vec2(0.075, 0.036) + 0.3 + vec2(e, 0.0)).a, texture2D(uNoise, q * vec2(0.075, 0.036) + 0.3 + vec2(0.0, e)).a) - d1;
  float away = smoothstep(10.0, 60.0, dist) * slope;
  N = normalize(N - vec3(dg.x, 0.0, dg.y) * 6.0 * away - vec3(dh.x, 0.0, dh.y) * 2.6 * away);

  // Snowfield: rounded pillows that catch the low sun on one side.
  float field = smoothstep(-396.0, -430.0, vPos.z);
  float p0 = texture2D(uNoise, q * 0.085).a;
  float crest = 0.0;
  if (field > 0.0) {
    vec2 a = vec2(texture2D(uNoise, q * 0.085 + vec2(e, 0.0)).a, texture2D(uNoise, q * 0.085 + vec2(0.0, e)).a) - p0;
    vec2 b = vec2(texture2D(uNoise, q * 0.23 + 0.4 + vec2(e, 0.0)).a, texture2D(uNoise, q * 0.23 + 0.4 + vec2(0.0, e)).a) - texture2D(uNoise, q * 0.23 + 0.4).a;
    crest = smoothstep(0.34, 0.74, p0 * 0.62 + texture2D(uNoise, q * 0.23 + 0.4).a * 0.38);
    N = normalize(N - vec3(a.x, 0.0, a.y) * 1.2 * field - vec3(b.x, 0.0, b.y) * 1.1 * field * (0.2 + 0.8 * near));
  }

  // Road: packed snow left between dark wheel tracks that run along the street.
  float track = texture2D(uNoise, q * vec2(0.23, 0.035)).r * 0.6 + texture2D(uNoise, q * vec2(0.9, 0.16)).a * 0.4;
  float crust = smoothstep(0.50, 0.60, track + (1.0 - wet) * 0.6) * (1.0 - ice);
  float snow = clamp(mix(1.0, crust, smoothstep(0.02, 0.35, wet)), 0.0, 1.0);

  float moon = max((dot(N, uMoon) + 0.2) / 1.2, 0.0) * vGround.z;
  vec3 ambient = vec3(0.012, 0.025, 0.088) * (0.55 + 0.45 * vGround.z);
  vec3 warm = vGlow * (0.65 + 0.9 * clamp(N.y - 0.55 + (c1 - 0.5) * 1.3, 0.0, 1.0));
  vec3 snowCol = vec3(0.60, 0.70, 0.95) * (0.72 + 0.5 * c1) * mix(1.0, 0.62 + 0.62 * d1, away * 0.8) * mix(1.0, 0.88 + 0.18 * crest, field) * (ambient + vec3(0.075, 0.150, 0.400) * moon * (1.0 - 0.55 * field) + warm + vec3(1.70, 0.60, 0.075) * smoothstep(-0.05, 0.55, dot(N, uSun)) * (0.72 + 0.38 * crest) * field);
  float grain = texture2D(uNoise, q * 2.7).b;
  float spark = step(0.988, grain) * step(0.5, fract(grain * 77.0 + dot(V, vec3(9.0, 4.0, 7.0))));
  snowCol += (vec3(0.4, 0.6, 1.0) * 0.4 * moon + vGlow * 1.5) * spark * exp(-dist * 0.08);

  // Mirror: rippled normal plus a vertical smear, as light behaves on wet stone.
  vec2 rip = (vec2(texture2D(uNoise, q * vec2(0.55, 0.20)).r, texture2D(uNoise, q * vec2(0.40, 0.30) + 0.37).a) - 0.5);
  float rough = mix(0.11, 0.030, ice);
  vec2 uv = vMirror.xy / vMirror.w + rip * rough * vec2(0.55, 1.0);
  float smear = mix(0.030, 0.007, ice);
  vec3 refl = texture2D(uReflection, uv).rgb * 0.34;
  refl += texture2D(uReflection, uv + vec2(0.0, smear)).rgb * 0.22;
  refl += texture2D(uReflection, uv - vec2(0.0, smear)).rgb * 0.22;
#ifdef LITE
  refl *= 1.28;
#else
  refl += texture2D(uReflection, uv + vec2(0.0, smear * 2.3)).rgb * 0.11;
  refl += texture2D(uReflection, uv - vec2(0.0, smear * 2.3)).rgb * 0.11;
#endif

  float fres = rimOf(max(V.y, 0.0), 3.0);
  vec3 stone = vec3(0.022, 0.028, 0.050) * (0.4 + 1.2 * c1) * (ambient * 3.0 + vGlow * 1.3 + vec3(0.10, 0.2, 0.5) * moon);
  float puddle = 0.45 + 0.55 * smoothstep(0.62, 0.40, texture2D(uNoise, q * 0.19 + 0.21).a);
  vec3 roadCol = stone + refl * (0.30 + 0.95 * fres) * puddle;

  float vein = abs(texture2D(uNoise, q * 0.045).r - 0.5) + 0.35 * abs(texture2D(uNoise, q * 0.21).a - 0.5);
  float crack = smoothstep(0.020, 0.0, vein) * (0.3 + 0.7 * near);
  float frost = smoothstep(0.52, 0.72, texture2D(uNoise, q * 0.06 + 0.5).a) * 0.35;
  vec3 iceCol = vec3(0.004, 0.014, 0.040) + refl * (0.36 + 0.72 * fres) * (1.0 - frost * 0.6);
  iceCol += vec3(0.10, 0.22, 0.45) * crack * 0.45 + snowCol * frost * 0.55;

  vec3 c = mix(mix(roadCol, iceCol, ice), snowCol, snow);
  c += mix(vec3(0.03), vec3(0.50, 0.55, 0.65), snow) * flashAt(vPos, N) * 1.1;
  gl_FragColor = vec4(max(applyFog(c, vPos), 0.0), 1.0);
}
`;

export const bulbVertex = /* glsl */ `
${COMMON}
${BOB}
uniform float uPixels;
uniform float uBoost;
uniform float uReveal;
/** Seconds since the coloured wave left the town tree, and how strongly it shows. */
uniform vec2 uWave;
/** How far up the town tree is lit, and how dark the rest of it is. */
uniform vec2 uGrand;
uniform vec3 uBall;
uniform vec3 uTree;
uniform float uMirror;
#ifdef PLACED
uniform mat4 uPlace;
#endif
attribute vec3 aCol;
/** size, phase, kind */
attribute vec3 aInfo;
attribute vec2 aBob;
varying vec3 vCol;
varying float vSoft;
/** Width of the bulb in pixels. */
varying float vPx;

vec3 spin(vec3 p, vec3 c, float a) {
  vec2 d = p.xz - c.xz;
  float s = sin(a), k = cos(a);
  return vec3(c.x + d.x * k - d.y * s, p.y, c.z + d.x * s + d.y * k);
}

void main() {
  vec3 p = position;
  float size = aInfo.x;
  float phase = aInfo.y;
  float kind = aInfo.z;
  float pulse = 0.78 + 0.22 * sin(uTime * (0.7 + 2.3 * fract(phase * 7.13)) + phase * 40.0);
  if (kind > 0.5 && kind < 1.5) pulse = 0.5 + 1.1 * pow(0.5 + 0.5 * sin(phase * 60.0 - uTime * 1.9), 3.0);
  if (kind > 1.5 && kind < 2.5) {
    p = spin(p, uBall, uTime * (0.05 + 0.08 * phase));
    p.y += sin(uTime * 0.4 + phase * 30.0) * 0.8;
  }
  if (kind > 6.5) {
    float life = fract(phase + uTime * 0.045);
    p += vec3(sin(uTime * 0.3 + p.x) * 0.5 + 1.6 * life, 7.0 * life, 0.4 * life);
    size *= 0.35 + 1.5 * life;
    pulse = smoothstep(0.0, 0.15, life) * (1.0 - life) * (1.0 - life);
  } else if (kind > 5.5) pulse = 0.55 + 1.0 * pow(0.5 + 0.5 * sin(phase * 40.0 - uTime * 1.2), 2.0);
  if (kind > 3.5 && kind < 4.5) {
    p.y = mod(p.y + uTime * (0.7 + phase * 0.6), 170.0);
    p.x += sin(uTime * 0.13 + phase * 50.0) * 5.0;
    pulse *= smoothstep(0.0, 14.0, p.y) * smoothstep(170.0, 130.0, p.y);
  }
  if (kind > 2.5 && kind < 3.5) {
    p = spin(p, uTree, uTime * 0.045);
    pulse = 0.6 + 0.8 * pow(0.5 + 0.5 * sin(phase * 34.0 - uTime * 1.3), 2.0);
  }
#ifdef PLACED
  p.y += aBob.x * sin(uTime * 5.0 + aBob.y);
  p = (uPlace * vec4(p, 1.0)).xyz;
#else
  p.y += bobOffset(aBob);
#endif
  vec3 tint = aCol;
  vec2 town = p.xz - vec2(0.0, -140.0);
  if (uGrand.y > 0.0 && dot(town, town) < 90.0 && p.y < 27.0) pulse *= mix(1.0, smoothstep(p.y / 26.0 - 0.02, p.y / 26.0 + 0.04, uGrand.x), uGrand.y);
  if (uWave.y > 0.0) {
    float age = uWave.x - length(town) / 52.0;
    if (age > 0.0) {
      vec3 hue = 0.5 + 0.5 * cos(6.2832 * (age * 0.16 - length(town) * 0.006 + phase * 0.12 + vec3(0.0, 0.33, 0.67)));
      tint = mix(tint, hue * hue * max(tint.r, tint.b) * 1.7, uWave.y * 0.85 * smoothstep(0.0, 0.5, age));
      pulse *= 1.0 + 4.0 * smoothstep(0.0, 0.4, age) * exp(-age * 1.9) * uWave.y;
    }
  }
  vec4 mv = viewMatrix * vec4(p, 1.0);
  gl_Position = projectionMatrix * mv;
  // The sprite is wider than the bulb so the halo has room; tiny sprites trade size for brightness.
  float px = size * 3.4 * uPixels / max(-mv.z, 0.1);
  vPx = clamp(px, 1.6, uPixels * LARGEST);
  float keep = min(1.0, px / vPx);
  gl_PointSize = max(vPx, 4.0);
  // A sprite is dropped whole once its centre leaves the picture, so it fades out just before.
  vec2 room = (1.0 - abs(gl_Position.xy) / max(gl_Position.w, 0.001)) * uPixels / vec2(projectionMatrix[0][0], projectionMatrix[1][1]);
  float inside = smoothstep(0.0, 0.4 * vPx, min(room.x, room.y));
  float haze = exp(-pow(length(p - uEye) * uFog, 1.35) * 0.55);
  if (kind > 3.5) haze = max(haze, 0.62);
  float clip = uMirror > 0.5 && p.y < 0.0 ? 0.0 : 1.0;
  // From the summit the far town may shine brighter than its size allows.
  vSoft = step(6.5, kind);
  vCol = tint * uBoost * pulse * mix(keep * keep, keep * 1.15, uReveal) * haze * clip * inside;
}
`;

export const bulbFragment = /* glsl */ `
precision highp float;
varying vec3 vCol;
varying float vSoft;
varying float vPx;
void main() {
  float d = length(gl_PointCoord - 0.5) * 2.0;
  if (d > 1.0) discard;
  float fade = 1.0 - d;
  // A core of a pixel or two would flare and vanish as it slides across the pixel grid.
  // Never narrower than a pixel, and dimmer in return, it gives the same light at every place.
  float wide = 0.5 * vPx;
  float r = d * max(wide, 2.0);
  float spread = 0.029 * wide * wide + 0.36;
  float core = 0.0277 * wide * wide / spread * exp(-0.5 * r * r / spread);
  float blur = sqrt(r * r + 0.5) / wide;
  float halo = max(0.0, 1.0 - blur) * max(0.0, 1.0 - blur) * exp(-blur * 3.6);
  vec3 c = vCol * vec3(1.0, 0.80, 0.55) * halo * 0.80 + (vCol * 1.8 + vec3(0.30, 0.20, 0.06) * dot(vCol, vec3(0.5))) * core;
  gl_FragColor = vec4(mix(c, vCol * fade * fade * min(1.0, vPx * vPx / 16.0), vSoft), 1.0);
}
`;

export const skyVertex = /* glsl */ `
varying vec3 vDir;
void main() {
  vDir = position;
  vec4 p = projectionMatrix * vec4(mat3(viewMatrix) * position, 1.0);
  gl_Position = p.xyww;
}
`;

export const skyFragment = /* glsl */ `
${COMMON}
uniform float uAurora;
/** 1 while the cloud behind the fireworks is drawn aside. */
uniform float uClear;
uniform vec3 uMeteorHead;
uniform vec3 uMeteorTail;
uniform float uMeteor;
#ifdef SKY_READ
uniform sampler2D uPanorama;
#endif
#ifdef SKY_BAKE
varying vec2 vUv;
#else
varying vec3 vDir;
#endif
/** The painted sky starts this far (radians) below the horizon. */
const float LOW = 0.06;

/** One placed cloud: centre and radii in turns; 1 at the heart, 0 at the rim, negative outside. */
float mound(vec2 p, vec2 c, vec2 r) {
  vec2 d = p - c;
  d.x -= floor(d.x + 0.5);
  d /= r;
  d.y *= d.y < 0.0 ? 1.7 : 1.0;
  return 1.0 - length(d);
}

/**
 * Cloud density on an unrolled sky: p is (azimuth, elevation) in turns, azimuth 0.25 is east.
 * A few large clouds are placed by hand and the rest of the sky stays open to the stars.
 */
// Fixed level: automatic mip selection draws a line where the sky angle wraps.
vec4 skyNoise(vec2 p) { return textureLod(uNoise, p, 0.0); }

float cloud(vec2 p) {
  float w = uTime * 0.00016;
  vec2 q = p - vec2(uTime * 0.00010, 0.0);
  float e = mound(q, vec2(0.325, 0.082), vec2(0.066, 0.058));
  e = max(e, mound(q, vec2(0.215, 0.040), vec2(0.060, 0.026)));
  e = max(e, mound(q, vec2(0.170, 0.128), vec2(0.040, 0.034)));
  e = max(e, mound(q, vec2(0.030, 0.034), vec2(0.115, 0.017)));
  e = max(e, mound(q, vec2(0.082, 0.135), vec2(0.050, 0.042)));
  e = max(e, mound(q, vec2(0.965, 0.112), vec2(0.036, 0.026)));
  e = max(e, mound(q, vec2(0.058, 0.080), vec2(0.026, 0.018)));
  e = max(e, mound(q, vec2(0.905, 0.075), vec2(0.050, 0.036)));
  e = max(e, mound(q, vec2(0.700, 0.070), vec2(0.085, 0.046)));
  e = max(e, mound(q, vec2(0.500, 0.105), vec2(0.060, 0.045)) - 1.7 * uClear);
  e = max(e, (0.016 - p.y) * 26.0);
  float mass = textureLod(uNoise, p * 6.0 + vec2(w * 6.0, 0.62), 0.0).r;
  float puff = textureLod(uNoise, p * 5.0 + vec2(w * 5.0, 0.1), 0.0).a * 0.50 + textureLod(uNoise, p * 13.0 + vec2(w * 13.0, 0.3), 0.0).a * 0.31 + textureLod(uNoise, p * 37.0, 0.0).a * 0.19;
  return 0.50 + clamp(e, -1.0, 0.75) * 0.27 + (puff - 0.5) * 0.36 + (mass - 0.5) * 0.30;
}

float hash(vec3 p) { return fract(sin(dot(p, vec3(127.1, 311.7, 74.7))) * 43758.5453); }

void main() {
#ifdef SKY_BAKE
  float az = (vUv.x - 0.5) * 6.2831853, el = vUv.y * (1.5707963 + LOW) - LOW;
  vec3 d = vec3(sin(az) * cos(el), sin(el), -cos(az) * cos(el));
#else
  vec3 d = normalize(vDir);
#endif
#ifdef SKY_READ
  vec3 c = vec3(0.0);
#else
  vec3 c = skyBase(d);
#endif
  float cover = 0.0;
  float up = smoothstep(-0.02, 0.10, d.y);
  float m = max(dot(d, uMoon), 0.0);

#ifndef SKY_BAKE
  vec3 cell = d * 95.0;
  vec3 id = floor(cell);
  float h = hash(id);
  float star = step(0.975, h) * smoothstep(0.16, 0.0, length(fract(cell) - 0.5 - 0.25 * (vec3(hash(id + 1.0), hash(id + 2.0), hash(id + 3.0)) - 0.5)));
  c += mix(vec3(0.6, 0.75, 1.0), vec3(1.0, 0.62, 0.34), hash(id + 5.0)) * star * (0.5 + 0.5 * sin(uTime * 1.6 + h * 900.0)) * 1.1 * up;

#endif
#ifndef SKY_READ
  // Electric-blue streaks raking across the upper sky.
  if (d.y > 0.0) {
    vec2 p = d.xz / (d.y + 0.30);
    vec2 r = vec2(p.x * 0.80 + p.y * 0.60, p.y * 0.80 - p.x * 0.60);
    float comb = texture2D(uNoise, vec2(r.x * 0.045 + uTime * 0.0012, r.y * 0.95)).g;
    float patchy = smoothstep(0.50, 0.70, texture2D(uNoise, p * 0.075 + 0.17).r);
    c += vec3(0.030, 0.105, 0.62) * smoothstep(0.42, 0.78, comb) * patchy * smoothstep(0.05, 0.30, d.y) * 0.42;
  }

  // Aurora: a stack of thin slices through folded curtains.
  if (uAurora > 0.01 && d.y > 0.02) {
    vec3 a = vec3(0.0);
    for (int i = 0; i < AURORA_STEPS; i++) {
      float t = float(i) / float(AURORA_STEPS);
      vec2 p = d.xz / (d.y + 0.22) * (0.75 + t * 0.55);
      float fold = texture2D(uNoise, p * 0.085 + vec2(uTime * 0.0016, 0.13)).r;
      float ray = texture2D(uNoise, vec2(p.x * 0.42 + fold * 1.6 + uTime * 0.004, 0.31)).a;
      float band = smoothstep(0.050, 0.0, abs(fold - 0.52));
      vec3 tint = mix(vec3(0.05, 0.95, 0.42), vec3(0.42, 0.12, 0.95), smoothstep(0.1, 0.95, t));
      a += tint * band * (0.10 + 1.5 * smoothstep(0.35, 0.75, ray)) * (1.0 - t) * (1.0 - t);
    }
    c += a / float(AURORA_STEPS) * 0.85 * uAurora * smoothstep(0.03, 0.30, d.y) * (1.0 - 0.75 * pow(m, 5.0));
  }

#endif
#ifndef SKY_BAKE
  // Moon disc with soft maria.
  vec3 side = normalize(cross(uMoon, vec3(0.0, 1.0, 0.0)));
  vec3 top = cross(side, uMoon);
  vec2 mu = vec2(dot(d, side), dot(d, top)) / 0.052;
  float md = length(mu);
  float disc = smoothstep(1.0, 0.94, md) * step(0.0, dot(d, uMoon));
  float maria = smoothstep(0.42, 0.62, texture2D(uNoise, mu * 0.13 + 0.42).r) * 0.55 + 0.35 * texture2D(uNoise, mu * 0.45).g;
  vec3 moonCol = vec3(0.70, 0.86, 1.10) * (1.45 - 1.35 * maria) * (1.0 - 0.25 * md * md);
  c = mix(c, moonCol, disc);
  c += vec3(0.10, 0.18, 0.36) * exp(-max(md - 1.0, 0.0) * 0.75) * (1.0 - disc) * 0.30;

  float s = max(dot(d, uSun), 0.0);
  float sd = length(d - uSun) / 0.034;
  c += vec3(3.2, 2.6, 1.9) * smoothstep(1.0, 0.86, sd) + vec3(1.0, 0.42, 0.20) * exp(-sd * 0.42) * 0.8;

#endif
#ifndef SKY_READ
  // Towering clouds: dark bodies whose edges burn silver by the moon and gold by the sun.
  if (d.y > -0.01) {
    const float TURN = 6.2831853;
    vec2 p = vec2(atan(d.x, -d.z), asin(clamp(d.y, -1.0, 1.0))) / TURN;
    vec2 moonAt = vec2(atan(uMoon.x, -uMoon.z), asin(uMoon.y)) / TURN;
    vec2 sunAt = vec2(atan(uSun.x, -uSun.z), asin(uSun.y)) / TURN;
    vec2 toMoon = moonAt - p;
    vec2 toSun = sunAt - p;
    toMoon.x -= floor(toMoon.x + 0.5);
    toSun.x -= floor(toSun.x + 0.5);
    float n = cloud(p);
    cover = smoothstep(0.510, 0.545, n) * smoothstep(0.0, 0.05, d.y) * smoothstep(0.97, 0.75, d.y);
    if (cover > 0.0) {
      float body = smoothstep(0.53, 0.70, n);
      float byMoon = clamp((n - cloud(p + normalize(toMoon + 1e-5) * 0.009)) * 11.0 + 0.28, 0.0, 1.4);
      float bySun = clamp((n - cloud(p + normalize(toSun + 1e-5) * 0.009)) * 11.0 + 0.28, 0.0, 1.4);
      float goldFall = 0.05 + 1.25 * exp(-length(toSun) * 7.5);
      float moonFall = 0.10 + 1.35 * exp(-length(toMoon) * 11.0);
      vec3 shade = mix(vec3(0.010, 0.019, 0.060), vec3(0.050, 0.026, 0.044), clamp(goldFall, 0.0, 1.0));
      vec3 lit = vec3(0.10, 0.27, 0.80) * byMoon * moonFall + vec3(1.20, 0.56, 0.27) * bySun * goldFall;
      c = mix(c, shade * (0.6 + n) + lit * mix(1.0, 0.30, body), cover * 0.96);
    }
  }

#endif
#ifdef SKY_READ
  vec4 painted = textureLod(uPanorama, vec2(atan(d.x, -d.z) / 6.2831853 + 0.5, (asin(clamp(d.y, -1.0, 1.0)) + LOW) / (1.5707963 + LOW)), 0.0);
  c = painted.rgb + c * (1.0 - painted.a);
  cover = painted.a;
#endif
#ifndef SKY_BAKE
  c += uFlash * (0.022 + 0.08 * cover) * smoothstep(-0.3, 0.9, dot(d, vec3(0.0, 0.46, 0.89)));
  if (uMeteor > 0.0) {
    vec3 ab = uMeteorHead - uMeteorTail;
    float t = clamp(dot(d - uMeteorTail, ab) / dot(ab, ab), 0.0, 1.0);
    float far = length(d - uMeteorTail - ab * t);
    c += vec3(0.85, 0.93, 1.0) * uMeteor * t * t * (smoothstep(0.0028, 0.0, far) * 2.6 + exp(-far * 210.0) * 0.5);
  }
#endif
  gl_FragColor = vec4(c, cover * 0.96);
}
`;

export const glassVertex = /* glsl */ `
varying vec3 vPos;
varying vec3 vNor;
void main() {
  vec4 w = modelMatrix * vec4(position, 1.0);
  vPos = w.xyz;
  vNor = normalize(position);
  gl_Position = projectionMatrix * viewMatrix * w;
}
`;

/** Additive glass: rim light, moon glint, drifting town reflections. */
export const glassFragment = /* glsl */ `
${COMMON}
varying vec3 vPos;
varying vec3 vNor;
void main() {
  vec3 N = unit(vNor) * (gl_FrontFacing ? 1.0 : -1.0);
  vec3 V = normalize(uEye - vPos);
  float f = min(rimOf(abs(dot(N, V)), 3.4), 0.55);
  vec3 r = reflect(-V, N);
  float streak = texture2D(uNoise, vec2(r.x * 0.35 + r.z * 0.2, r.y * 1.1)).r;
  float lights = smoothstep(0.66, 0.78, texture2D(uNoise, r.xz * 0.8 + r.y * 0.6).g) * smoothstep(0.5, -0.1, r.y);
  vec3 c = vec3(0.10, 0.24, 0.55) * f * 0.42;
  c += vec3(0.55, 0.20, 0.45) * pow(f, 3.0) * 0.22;
  c += vec3(0.05, 0.10, 0.22) * smoothstep(0.50, 0.75, streak) * 0.22;
  c += vec3(1.0, 0.36, 0.08) * lights * 0.05;
  c += vec3(0.8, 0.92, 1.0) * pow(max(dot(r, uMoon), 0.0), 260.0) * 3.5;
  // Walking through the glass, it thins out instead of flashing past in one frame.
  c *= smoothstep(0.5, 6.0, length(vPos - uEye));
  gl_FragColor = vec4(c * exp(-pow(length(vPos - uEye) * uFog, 1.35) * 0.6), 1.0);
}
`;

export const fairyVertex = /* glsl */ `
uniform vec3 uAt;
uniform float uTilt;
uniform float uSize;
varying vec2 vAt;
void main() {
  vAt = position.xy * 2.0;
  float s = sin(uTilt), c = cos(uTilt);
  vec2 q = vec2(position.x * c - position.y * s, position.x * s + position.y * c) * uSize;
  vec4 mv = viewMatrix * vec4(uAt, 1.0);
  mv.xy += q;
  gl_Position = projectionMatrix * mv;
}
`;

/** Glowing little figure: two pairs of beating wings, a dress of light and a halo. */
export const fairyFragment = /* glsl */ `
precision highp float;
uniform float uTime;
varying vec2 vAt;
float leaf(vec2 p, vec2 c, vec2 r, float a) {
  float s = sin(a), k = cos(a);
  vec2 d = p - c;
  d = vec2(d.x * k + d.y * s, d.y * k - d.x * s) / r;
  return smoothstep(1.0, 0.55, length(d)) * (0.45 + 0.75 * smoothstep(0.45, 1.0, length(d)));
}
void main() {
  float beat = 0.62 + 0.38 * sin(uTime * 26.0);
  vec2 p = vec2(abs(vAt.x) / beat, vAt.y);
  float wings = leaf(p, vec2(0.27, 0.20), vec2(0.27, 0.13), 0.75) + 0.8 * leaf(p, vec2(0.20, -0.10), vec2(0.18, 0.09), -0.65);
  float head = smoothstep(0.070, 0.045, length(vAt - vec2(0.0, 0.17)));
  float dress = smoothstep(0.03, 0.0, abs(vAt.x) - 0.035 - 0.10 * smoothstep(0.10, -0.20, vAt.y)) * smoothstep(0.12, 0.09, vAt.y) * smoothstep(-0.22, -0.18, vAt.y);
  float legs = smoothstep(0.018, 0.006, abs(abs(vAt.x) - 0.028)) * smoothstep(-0.17, -0.19, vAt.y) * smoothstep(-0.36, -0.33, vAt.y);
  float d = length(vAt);
  float edge = smoothstep(1.0, 0.7, d);
  vec3 c = vec3(0.35, 0.95, 0.90) * wings * 0.60;
  c += vec3(1.0, 0.70, 0.34) * (head + dress + legs * 0.8);
  c += vec3(1.0, 0.72, 0.30) * exp(-d * 6.5) * 0.45 * edge * (0.85 + 0.15 * sin(uTime * 5.0));
  gl_FragColor = vec4(c, 1.0);
}
`;

export const dustVertex = /* glsl */ `
uniform float uTime;
uniform float uPixels;
uniform float uLife;
uniform float uSize;
/** Share of the grains that are mint instead of gold. */
uniform float uMint;
attribute float aBorn;
attribute float aSeed;
varying vec3 vCol;
void main() {
  float age = (uTime - aBorn) / (uLife * (0.6 + aSeed * 0.7));
  vec3 p = position;
  float t = uTime - aBorn;
  p.y -= t * t * 0.03 + t * 0.12;
  p.x += sin(t * 2.0 + aSeed * 40.0) * 0.14 * t;
  p.z += cos(t * 1.7 + aSeed * 70.0) * 0.14 * t;
  vec4 mv = viewMatrix * vec4(p, 1.0);
  gl_Position = projectionMatrix * mv;
  float live = age < 1.0 ? 1.0 - age : 0.0;
  gl_PointSize = live > 0.0 ? clamp(uSize * (0.6 + 0.9 * aSeed) * uPixels / max(-mv.z, 0.2), 1.8, 44.0) : 0.0;
  // A slow swell: hard sparks this close to the visitor read as flicker.
  float glitter = 0.72 + 0.28 * sin(aSeed * 57.0 + uTime * (1.5 + aSeed * 2.0));
  live *= smoothstep(0.0, 0.12, age) * smoothstep(0.8, 3.0, -mv.z);
  vCol = mix(vec3(1.0, 0.70, 0.26), vec3(0.45, 1.0, 0.92), step(1.0 - uMint, aSeed)) * live * glitter * 1.5;
}
`;

export const dustFragment = /* glsl */ `
precision highp float;
varying vec3 vCol;
void main() {
  vec2 q = min(abs(gl_PointCoord - 0.5) * 2.0, 1.0);
  float d = length(q);
  float cross = max(0.0, 1.0 - q.x * 7.0) * (1.0 - q.y) + max(0.0, 1.0 - q.y * 7.0) * (1.0 - q.x);
  gl_FragColor = vec4(vCol * (smoothstep(0.55, 0.0, d) + cross * 0.8), 1.0);
}
`;

export const snowVertex = /* glsl */ `
${COMMON}
uniform float uPixels;
attribute vec3 aSeed;
varying float vAlpha;
void main() {
  vec3 box = vec3(44.0, 24.0, 44.0);
  vec3 p = position * box;
  p.y -= uTime * (0.75 + aSeed.x * 0.9);
  p.x += sin(uTime * (0.3 + aSeed.y * 0.5) + aSeed.z * 20.0) * 1.1 + uTime * 0.28;
  p.z += cos(uTime * (0.25 + aSeed.z * 0.4) + aSeed.x * 20.0) * 1.1;
  p = mod(p - uEye + box * 0.5, box) - box * 0.5 + uEye;
  vec4 mv = viewMatrix * vec4(p, 1.0);
  gl_Position = projectionMatrix * mv;
  float dist = -mv.z;
  gl_PointSize = clamp((0.030 + 0.050 * aSeed.y) * uPixels / max(dist, 0.3), 1.0, uPixels * 0.022);
  float glint = 0.55 + 0.45 * sin(uTime * (2.0 + 5.0 * aSeed.x) + aSeed.z * 60.0);
  vAlpha = glint * smoothstep(22.0, 9.0, dist) * smoothstep(0.4, 1.8, dist);
}
`;

export const snowFragment = /* glsl */ `
precision highp float;
varying float vAlpha;
void main() {
  float d = length(gl_PointCoord - 0.5) * 2.0;
  gl_FragColor = vec4(vec3(0.42, 0.56, 0.86) * smoothstep(1.0, 0.1, d) * vAlpha * 0.75, 1.0);
}
`;

export const quadVertex = /* glsl */ `
varying vec2 vUv;
void main() { vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }
`;

export const downFragment = /* glsl */ `
precision highp float;
uniform sampler2D uMap;
uniform vec2 uTexel;
uniform float uFirst;
varying vec2 vUv;
vec3 tap(vec2 o) {
  vec3 c = texture2D(uMap, vUv + o * uTexel).rgb;
  // False for a broken pixel as well as for an endless one.
  c = c.r + c.g + c.b < 1e4 ? clamp(c, 0.0, 24.0) : vec3(0.0);
  // The first pass keeps bright parts and tames single-pixel sparkle.
  if (uFirst > 0.5) {
    float l = max(c.r, max(c.g, c.b));
    c *= smoothstep(0.30, 1.1, l) / (1.0 + l * 0.12);
  }
  return c;
}
void main() {
  vec3 c = tap(vec2(0.0)) * 4.0 + tap(vec2(1.0, 1.0)) + tap(vec2(-1.0, 1.0)) + tap(vec2(1.0, -1.0)) + tap(vec2(-1.0, -1.0));
  gl_FragColor = vec4(c / 8.0, 1.0);
}
`;

export const upFragment = /* glsl */ `
precision highp float;
uniform sampler2D uMap;
uniform vec2 uTexel;
uniform float uGain;
varying vec2 vUv;
void main() {
  vec3 c = vec3(0.0);
  c += texture2D(uMap, vUv + vec2(-2.0, 0.0) * uTexel).rgb + texture2D(uMap, vUv + vec2(2.0, 0.0) * uTexel).rgb;
  c += texture2D(uMap, vUv + vec2(0.0, -2.0) * uTexel).rgb + texture2D(uMap, vUv + vec2(0.0, 2.0) * uTexel).rgb;
  c += 2.0 * (texture2D(uMap, vUv + vec2(1.0, 1.0) * uTexel).rgb + texture2D(uMap, vUv + vec2(-1.0, 1.0) * uTexel).rgb);
  c += 2.0 * (texture2D(uMap, vUv + vec2(1.0, -1.0) * uTexel).rgb + texture2D(uMap, vUv + vec2(-1.0, -1.0) * uTexel).rgb);
  gl_FragColor = vec4(c / 12.0 * uGain, 1.0);
}
`;

export const finalFragment = /* glsl */ `
precision highp float;
uniform sampler2D uMap;
uniform sampler2D uBloom;
uniform sampler2D uShade;
uniform float uShading;
uniform float uTime;
uniform float uFade;
varying vec2 vUv;
vec3 film(vec3 x) { return clamp((x * (2.51 * x + 0.03)) / (x * (2.43 * x + 0.59) + 0.14), 0.0, 1.0); }
void main() {
  vec3 c = texture2D(uMap, vUv).rgb;
  c = c.r + c.g + c.b < 1e4 ? max(c, 0.0) : vec3(0.0);
  if (uShading > 0.5) {
    vec2 px = 1.0 / vec2(textureSize(uShade, 0));
    float shade = 0.25 * (texture2D(uShade, vUv + px * vec2(-1.0, -1.0)).r + texture2D(uShade, vUv + px * vec2(1.0, -1.0)).r + texture2D(uShade, vUv + px * vec2(-1.0, 1.0)).r + texture2D(uShade, vUv + px).r);
    // Lamps shine through; only lit surfaces take the shade.
    c *= mix(shade, 1.0, smoothstep(0.35, 1.0, max(c.r, max(c.g, c.b))));
  }
  c += texture2D(uBloom, vUv).rgb * 0.31;
  vec2 k = vUv - 0.5;
  c *= 1.0 - dot(k, k) * 0.75;
  c = film(c * 0.98);
  c = mix(c, c * c * (3.0 - 2.0 * c), 0.30);
  float l = dot(c, vec3(0.2126, 0.7152, 0.0722));
  c = max(mix(vec3(l), c, 1.14), 0.0);
  c = mix(12.92 * c, 1.055 * pow(c, vec3(1.0 / 2.4)) - 0.055, step(0.0031308, c));
  float dither = fract(sin(dot(gl_FragCoord.xy + fract(uTime) * 61.0, vec2(12.9898, 78.233))) * 43758.5453) - 0.5;
  gl_FragColor = vec4(c * uFade + dither / 200.0, 1.0);
}
`;

/** Ambient occlusion from depth alone: corners, eaves and tree feet darken. */
export const shadeFragment = /* glsl */ `
precision highp float;
uniform sampler2D uMap;
uniform vec2 uTexel;
uniform vec4 uLens;
varying vec2 vUv;
float depthAt(vec2 uv) { float z = texture2D(uMap, uv).r * 2.0 - 1.0; return 2.0 * uLens.x * uLens.y / (uLens.y + uLens.x - z * (uLens.y - uLens.x)); }
vec3 place(vec2 uv) { float d = depthAt(uv); return vec3((uv * 2.0 - 1.0) * uLens.zw * d, -d); }
void main() {
  // Whole depth texels only: at half size, neighbours could otherwise read the same row and lose the surface direction.
  vec2 at = (floor(vUv / uTexel) + 0.5) * uTexel;
  vec3 p = place(at);
  if (-p.z > 260.0) { gl_FragColor = vec4(1.0); return; }
  vec3 rx = place(at + vec2(uTexel.x, 0.0)) - p, lx = p - place(at - vec2(uTexel.x, 0.0));
  vec3 uy = place(at + vec2(0.0, uTexel.y)) - p, dy = p - place(at - vec2(0.0, uTexel.y));
  vec3 n = normalize(cross(abs(rx.z) < abs(lx.z) ? rx : lx, abs(uy.z) < abs(dy.z) ? uy : dy));
  float reach = 0.55 + 0.016 * -p.z;
  float spin = fract(sin(dot(gl_FragCoord.xy, vec2(12.9898, 78.233))) * 43758.5453) * 6.2832;
  float sum = 0.0;
  for (int i = 0; i < 12; i++) {
    float f = (float(i) + 0.6) / 12.0;
    float a = spin + float(i) * 2.4;
    vec2 uv = at + vec2(cos(a), sin(a)) * f * min(reach / (-p.z * uLens.z), 0.10) * vec2(0.5, 0.5 * uLens.z / uLens.w);
    vec3 v = place(uv) - p;
    float d2 = dot(v, v);
    sum += max(dot(n, v) - 0.012 * -p.z * 0.4 - 0.02, 0.0) / (d2 + 0.05) * smoothstep(reach * reach * 2.5, 0.0, d2);
  }
  float shade = clamp(1.0 - sum * reach * 0.34, 0.25, 1.0);
  gl_FragColor = vec4(vec3(mix(shade, 1.0, smoothstep(120.0, 260.0, -p.z))), 1.0);
}
`;

/** Every firework in one draw: a slot per shell, each a rocket for uRise seconds and then a burst. */
export const fireworkVertex = /* glsl */ `
uniform float uTime;
uniform float uPixels;
/** Burst point and launch time of each slot. */
uniform vec4 uShell[SLOTS];
/** Colour and rise time of each slot. */
uniform vec4 uTint[SLOTS];
/** Second colour and shape of each slot: flower, willow, ring, heart, star, twice, falls. */
uniform vec4 uHeart[SLOTS];
uniform float uReach[SLOTS];
/** two directions, a random number, and the place on the comet's tail */
attribute vec4 aSeed;
attribute float aSlot;
varying vec3 vCol;

const float TURN = 6.2831853;
vec3 ball(float u, float v) { float y = v * 2.0 - 1.0; float r = sqrt(1.0 - y * y); return vec3(cos(u * TURN) * r, y, sin(u * TURN) * r); }

void main() {
  int slot = int(aSlot + 0.5);
  vec4 shell = uShell[slot];
  vec4 tint = uTint[slot];
  vec4 heart = uHeart[slot];
  float reach = uReach[slot];
  int form = int(heart.w + 0.5);
  float dice = aSeed.z;
  float tail = aSeed.w;
  float age = uTime - shell.w;
  float burst = age - tint.w - tail * 0.075;
  vec3 p = shell.xyz;
  vec3 col = tint.rgb;
  float bright = 0.0;
  float size = 0.95 - tail * 0.16;
  if (age > 0.0 && age < tint.w) {
    // The rocket: a few sparks strung out behind the head.
    float t = max(0.0, age - dice * 0.28) / tint.w;
    p.y -= 62.0 * (1.0 - t) * (1.0 - t);
    p.x += sin(t * 9.0 + shell.x) * 0.5;
    bright = step(dice, 0.12) * step(tail, 0.5) * (1.0 - dice * 7.0) * 0.9;
    col = vec3(1.0, 0.6, 0.25);
  } else if (tint.w <= age && burst >= 0.0 && burst < 5.0) {
    vec3 dir = ball(aSeed.x * 37.0, aSeed.y);
    float drag = 2.5, fall = 3.2, life = 2.1;
    float open = 1.0 - exp(-drag * burst);
    if (form == 0) {
      // Two shells of petals, one inside the other.
      if (dice < 0.36) { dir *= 0.5; col = heart.rgb; } else dir *= 0.92 + 0.08 * fract(dice * 17.0);
    } else if (form == 1) {
      dir = vec3(dir.x, dir.y * 0.75 + 0.35, dir.z) * (0.55 + 0.45 * dice);
      fall = 7.0; life = 3.6; open = 1.0 - exp(-1.7 * burst);
    } else if (form == 2) {
      if (dice < 0.7) { float a = aSeed.x * TURN; dir = vec3(cos(a), 0.80 * sin(a) + 0.25 * cos(a), 0.6 * sin(a)); }
      else { dir *= 0.32; col = heart.rgb; }
    } else if (form == 3) {
      float a = aSeed.x * TURN;
      float s = sin(a);
      dir = vec3(16.0 * s * s * s, 13.0 * cos(a) - 5.0 * cos(2.0 * a) - 2.0 * cos(3.0 * a) - cos(4.0 * a), 0.0) / 17.0;
      if (dice < 0.25) { dir *= 0.55; col = heart.rgb; }
      fall = 1.6; life = 2.5;
    } else if (form == 4) {
      float k = aSeed.x * 10.0;
      float a = floor(k) * TURN / 10.0, b = a + TURN / 10.0;
      float odd = mod(floor(k), 2.0);
      dir = vec3(mix(vec2(sin(a), cos(a)) * mix(1.0, 0.42, odd), vec2(sin(b), cos(b)) * mix(0.42, 1.0, odd), fract(k)), 0.0);
      if (dice < 0.25) { dir *= 0.4; col = heart.rgb; }
      fall = 1.6; life = 2.5;
    } else if (form == 5) {
      // Nine stars fly out, and each bursts again in the second colour.
      float g = floor(aSeed.x * 9.0);
      vec3 to = ball(g * 0.382, fract(g * 0.618 + 0.1));
      float second = max(0.0, burst - 0.75);
      float early = step(burst, 0.75);
      p += to * reach * 0.85 * (1.0 - exp(-2.5 * min(burst, 0.75) ) + 0.10 * (1.0 - exp(-2.0 * second)));
      col = mix(heart.rgb, tint.rgb, early);
      open = 0.42 * (1.0 - exp(-3.0 * second));
      life = 2.6;
      bright = early * step(dice, 0.4);
    } else if (form == 6) {
      // A curtain of gold pours from a line across the sky.
      float t = burst - aSeed.y * 2.4;
      p += vec3((aSeed.x * 2.0 - 1.0) * reach, -3.0 * t - 5.0 * t * t, 0.0);
      bright = step(0.0, t) * (1.0 - smoothstep(1.1, 2.1, t)) * (0.9 + 0.3 * sin(dice * 190.0 + uTime * 11.0));
      col = mix(tint.rgb, heart.rgb, exp(-max(t, 0.0) * 4.0));
      reach = 0.0; fall = 0.0; life = 5.0;
    }
    p += dir * reach * open - vec3(0.0, fall * burst * burst * 0.5, 0.0);
    float fade = 1.0 - smoothstep(life * 0.5 + dice * 0.5, life * 0.85 + dice * 0.5, burst);
    float crackle = mix(1.0, 0.3 + 1.1 * pow(0.5 + 0.5 * sin(dice * 230.0 + aSeed.y * 70.0 + uTime * 12.0), 2.0), smoothstep(life * 0.4, life * 0.7, burst));
    if (form != 6) bright = max(bright, form == 5 && burst < 0.75 ? 0.0 : fade * crackle);
    float hot = form == 5 && burst > 0.75 ? burst - 0.75 : burst;
    col = mix(col, vec3(1.0, 0.92, 0.8), exp(-hot * 7.0));
    bright *= 1.0 - 0.3 * tail;
  }
  vec4 mv = viewMatrix * vec4(p, 1.0);
  gl_Position = bright > 0.004 ? projectionMatrix * mv : vec4(2.0, 2.0, 2.0, 1.0);
  // Rockets rise from behind the roofs, but nothing stands in front of a burst.
  if (age > tint.w) gl_Position.z = -0.999 * gl_Position.w;
  gl_PointSize = clamp(size * 4.4 * uPixels / max(-mv.z, 1.0), 2.0, uPixels * 0.06);
  vCol = col * bright * 1.9;
}
`;
export const inkVertex = /* glsl */ `
uniform float uTime;
uniform float uPixels;
/** Pen position along the text, overall brightness, and the place of the glint that runs through the finished text. */
uniform vec3 uPen;
attribute float aAt;
varying vec3 vCol;
void main() {
  float wet = uPen.x - aAt;
  vec4 mv = viewMatrix * vec4(position, 1.0);
  gl_Position = wet > 0.0 && uPen.y > 0.0 ? projectionMatrix * mv : vec4(2.0, 2.0, 2.0, 1.0);
  float off = (aAt - uPen.z) * 5.0;
  float glint = exp(-off * off);
  gl_PointSize = clamp((2.6 + 1.2 * glint) * uPixels / max(-mv.z, 1.0), 2.0, uPixels * 0.06);
  float twinkle = 0.8 + 0.2 * sin(uTime * 3.0 + aAt * 900.0);
  float fresh = exp(-wet * 60.0);
  vCol = mix(vec3(1.0, 0.5, 0.17), vec3(1.0, 0.9, 0.7), max(fresh, 0.8 * glint)) * twinkle * uPen.y * (0.75 + 1.6 * fresh + 0.9 * glint);
}
`;

/** The collected star shards. */
export const shardVertex = /* glsl */ `
uniform float uPixels;
attribute float aSize;
void main() {
  vec4 mv = viewMatrix * vec4(position, 1.0);
  gl_Position = aSize > 0.0 ? projectionMatrix * mv : vec4(2.0, 2.0, 2.0, 1.0);
  gl_PointSize = clamp(aSize * uPixels / max(-mv.z, 0.4), 6.0, uPixels * 0.3);
}
`;

export const shardFragment = /* glsl */ `
precision highp float;
void main() {
  vec2 q = gl_PointCoord * 2.0 - 1.0;
  float r = length(q);
  float a = atan(q.x, -q.y);
  float ray = abs(fract(a / 6.2832 * 5.0) - 0.5) * 2.0;
  float star = smoothstep(0.03, -0.03, r - mix(0.17, 0.44, pow(ray, 1.4)));
  float halo = pow(max(0.0, 1.0 - r), 3.0);
  gl_FragColor = vec4(vec3(1.0, 0.78, 0.42) * star * 1.7 + vec3(1.0, 0.5, 0.16) * halo * 0.7, 1.0);
}
`;
