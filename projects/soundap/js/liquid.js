/*  liquid — 3d-объект  */

import * as THREE from "three";

/*  контейнер и canvas  */
const container = document.querySelector(".liquid-container");
const canvas = document.getElementById("liquidCanvas");

/*  сцена  */
const scene = new THREE.Scene();
scene.background = null;

/*  камера  */
const camera = new THREE.PerspectiveCamera(
  45,
  container.clientWidth / container.clientHeight,
  0.1,
  100,
);
camera.position.set(0, 0, 3.2);

/*  рендерер  */
const renderer = new THREE.WebGLRenderer({
  canvas: canvas,
  antialias: true,
  alpha: true,
  premultipliedAlpha: false,
});
renderer.setSize(container.clientWidth, container.clientHeight);
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
renderer.setClearColor(0x000000, 0);

/*  геометрия  */
const geometry = new THREE.SphereGeometry(1, 220, 220);

/*  униформы  */
const uniforms = {
  uTime: { value: 0 },
  uPulse: { value: 0 },
  uShimmer: { value: 0 },
  uGradientShift: { value: 0 },
};

/*  vertex shader — деформация  */
const vertexShader = /* glsl */ `
  uniform float uTime;
  uniform float uPulse;
  varying vec2 vUv;
  varying vec3 vNormal;
  varying vec3 vPosition;

  /*  шум Перлина  */
  vec3 mod289(vec3 x){return x - floor(x*(1.0/289.0))*289.0;}
  vec4 mod289(vec4 x){return x - floor(x*(1.0/289.0))*289.0;}
  vec4 permute(vec4 x){return mod289(((x*34.0)+1.0)*x);}
  vec4 taylorInvSqrt(vec4 r){return 1.79284291400159 - 0.85373472095314 * r;}
  float snoise(vec3 v){
    const vec2 C = vec2(1.0/6.0, 1.0/3.0);
    const vec4 D = vec4(0.0, 0.5, 1.0, 2.0);
    vec3 i  = floor(v + dot(v, C.yyy));
    vec3 x0 = v - i + dot(i, C.xxx);
    vec3 g = step(x0.yzx, x0.xyz);
    vec3 l = 1.0 - g;
    vec3 i1 = min(g.xyz, l.zxy);
    vec3 i2 = max(g.xyz, l.zxy);
    vec3 x1 = x0 - i1 + C.xxx;
    vec3 x2 = x0 - i2 + C.yyy;
    vec3 x3 = x0 - D.yyy;
    i = mod289(i);
    vec4 p = permute(permute(permute(
              i.z + vec4(0.0, i1.z, i2.z, 1.0))
            + i.y + vec4(0.0, i1.y, i2.y, 1.0))
            + i.x + vec4(0.0, i1.x, i2.x, 1.0));
    float n_ = 0.142857142857;
    vec3 ns = n_ * D.wyz - D.xzx;
    vec4 j = p - 49.0 * floor(p * ns.z * ns.z);
    vec4 x_ = floor(j * ns.z);
    vec4 y_ = floor(j - 7.0 * x_);
    vec4 x = x_ * ns.x + ns.yyyy;
    vec4 y = y_ * ns.x + ns.yyyy;
    vec4 h = 1.0 - abs(x) - abs(y);
    vec4 b0 = vec4(x.xy, y.xy);
    vec4 b1 = vec4(x.zw, y.zw);
    vec4 s0 = floor(b0)*2.0 + 1.0;
    vec4 s1 = floor(b1)*2.0 + 1.0;
    vec4 sh = -step(h, vec4(0.0));
    vec4 a0 = b0.xzyw + s0.xzyw*sh.xxyy;
    vec4 a1 = b1.xzyw + s1.xzyw*sh.zzww;
    vec3 p0 = vec3(a0.xy, h.x);
    vec3 p1 = vec3(a0.zw, h.y);
    vec3 p2 = vec3(a1.xy, h.z);
    vec3 p3 = vec3(a1.zw, h.w);
    vec4 norm = taylorInvSqrt(vec4(dot(p0,p0), dot(p1,p1), dot(p2,p2), dot(p3,p3)));
    p0 *= norm.x; p1 *= norm.y; p2 *= norm.z; p3 *= norm.w;
    vec4 m = max(0.6 - vec4(dot(x0,x0), dot(x1,x1), dot(x2,x2), dot(x3,x3)), 0.0);
    m = m * m;
    return 42.0 * dot(m*m, vec4(dot(p0,x0), dot(p1,x1), dot(p2,x2), dot(p3,x3)));
  }

  void main() {
    vUv = uv;
    vNormal = normalize(normalMatrix * normal);

    float t = uTime * 0.28;
    float n1 = snoise(position * 2.0 + vec3(t, t * 0.6, 0.0));
    float n2 = snoise(position * 3.8 - vec3(0.0, t * 0.8, t * 0.4));
    float n3 = snoise(position * 0.8 + vec3(t * 0.35, 0.0, t * 0.5));
    float noise = n1 * 0.55 + n2 * 0.28 + n3 * 0.22;

    float pulse = uPulse * 0.05;

    vec3 displaced = position + normal * (noise * 0.22 + pulse);
    vPosition = displaced;

    gl_Position = projectionMatrix * modelViewMatrix * vec4(displaced, 1.0);
  }
`;

/*  fragment shader — градиент  */
const fragmentShader = /* glsl */ `
  uniform float uTime;
  uniform float uShimmer;
  uniform float uGradientShift;
  varying vec2 vUv;
  varying vec3 vNormal;
  varying vec3 vPosition;

  /*  градиент  */
  vec3 gradientColor(float t) {
    vec3 c1 = vec3(1.000, 0.306, 0.804);  /* #ff4ecd */
    vec3 c2 = vec3(0.910, 0.361, 0.992);  /* #e85cfd */
    vec3 c3 = vec3(0.647, 0.361, 0.969);  /* #a55cf7 */
    vec3 c4 = vec3(0.361, 0.553, 0.984);  /* #5c8dfb */
    vec3 c5 = vec3(0.361, 0.898, 0.984);  /* #5ce5fb */
    vec3 c6 = vec3(0.333, 0.980, 0.996);  /* #55fafe */
    vec3 c7 = vec3(0.910, 0.361, 0.992);  /* #e85cfd */
    vec3 c8 = vec3(1.000, 0.306, 0.804);  /* #ff4ecd */

    t = fract(t);
    float step = 1.0 / 7.0;

    if (t < step * 1.0)      return mix(c1, c2, t / step);
    else if (t < step * 2.0) return mix(c2, c3, (t - step) / step);
    else if (t < step * 3.0) return mix(c3, c4, (t - step * 2.0) / step);
    else if (t < step * 4.0) return mix(c4, c5, (t - step * 3.0) / step);
    else if (t < step * 5.0) return mix(c5, c6, (t - step * 4.0) / step);
    else if (t < step * 6.0) return mix(c6, c7, (t - step * 5.0) / step);
    else                     return mix(c7, c8, (t - step * 6.0) / step);
  }

  void main() {
    vec3 n = normalize(vNormal);
    float depth = 0.5 + 0.5 * vPosition.z;

    /*  основной градиент  */
    float gradT = vUv.x * 0.6 + vUv.y * 0.3 + uGradientShift + vPosition.x * 0.2;
    vec3 base = gradientColor(gradT);

    /*  второй слой  */
    float gradT2 = vUv.y * 0.7 + vPosition.z * 0.3 - uGradientShift * 0.6;
    vec3 tint = gradientColor(gradT2);
    base = mix(base, tint, 0.35);

    /*  мерцание  */
    float shimmer = 0.5 + 0.5 * sin(uTime * 1.4 + vPosition.x * 2.5 + vPosition.y * 2.0);
    base *= 0.85 + 0.35 * shimmer * uShimmer;

    /*  глубина  */
    vec3 warmTint = vec3(1.0, 0.4, 0.9);
    vec3 coolTint = vec3(0.4, 0.7, 1.0);
    vec3 depthTint = mix(coolTint, warmTint, depth);
    base = mix(base, base * depthTint, 0.18);

    /*  контур  */
    float rim = pow(1.0 - max(dot(n, vec3(0.0, 0.0, 1.0)), 0.0), 3.0);
    base *= (1.0 - rim * 0.25);

    /*  пульсация  */
    base *= 1.0 + 0.10 * sin(uTime * 2.0);

    gl_FragColor = vec4(base, 1.0);
  }
`;

/*  материал  */
const material = new THREE.ShaderMaterial({
  uniforms,
  vertexShader,
  fragmentShader,
  side: THREE.DoubleSide,
  transparent: true,
});

const mesh = new THREE.Mesh(geometry, material);
scene.add(mesh);

/*  анимация  */
const clock = new THREE.Clock();

function animate() {
  requestAnimationFrame(animate);
  const t = clock.getElapsedTime();

  uniforms.uTime.value = t;
  uniforms.uPulse.value = Math.sin(t * 0.85) * 0.5 + 0.5;
  uniforms.uShimmer.value = 0.55 + 0.45 * Math.sin(t * 1.35);
  uniforms.uGradientShift.value = t * 0.12;

  mesh.rotation.y = t * 0.28;
  mesh.rotation.x = Math.sin(t * 0.3) * 0.18;
  mesh.rotation.z = Math.cos(t * 0.22) * 0.1;

  renderer.render(scene, camera);
}
animate();

/*  ресайз  */
function onResize() {
  const w = container.clientWidth;
  const h = container.clientHeight;
  camera.aspect = w / h;
  camera.updateProjectionMatrix();
  renderer.setSize(w, h);
}
window.addEventListener("resize", onResize);
onResize();
