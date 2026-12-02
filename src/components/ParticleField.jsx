import { useEffect, useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";

const vert = /* glsl */ `
  uniform float uTime; uniform vec2 uMouse; uniform float uScroll; uniform float uPx;
  attribute float aRand;
  varying vec3 vColor; varying float vAlpha;
  void main() {
    vec3 p = position;
    float r = length(p);
    float ang = uTime * (0.05 + 0.1 * aRand) / (0.5 + r * 0.25);
    float c = cos(ang), s = sin(ang);
    p.xz = mat2(c, -s, s, c) * p.xz;                                   // swirl
    p += normalize(position) * sin(uTime * 0.7 + aRand * 6.2831) * 0.14; // breathing
    p *= 1.0 + uScroll * 2.4;                                          // burst on scroll
    vec2 d = p.xy - uMouse * vec2(4.2, 2.6);                           // cursor push
    float m = smoothstep(1.7, 0.0, length(d));
    p.xy += normalize(d + 1e-4) * m * 1.0; p.z += m * 0.7;
    vec4 mv = modelViewMatrix * vec4(p, 1.0);
    gl_PointSize = (1.4 + aRand * 2.8) * uPx * (8.0 / -mv.z);
    gl_Position = projectionMatrix * mv;
    vec3 cool = mix(vec3(0.30, 0.42, 1.0), vec3(0.62, 0.42, 1.0), aRand);
    vColor = mix(vec3(1.0), cool, step(0.72, aRand) * 0.9 + smoothstep(1.5, 3.8, r) * 0.4);
    vAlpha = 0.35 + aRand * 0.65;
  }`;
const frag = /* glsl */ `
  varying vec3 vColor; varying float vAlpha;
  void main() {
    float d = length(gl_PointCoord - 0.5);
    if (d > 0.5) discard;
    gl_FragColor = vec4(vColor, smoothstep(0.5, 0.0, d) * vAlpha);
  }`;

function Particles() {
  const ref = useRef();
  const mouse = useRef({ x: 0, y: 0, tx: 0, ty: 0 });
  const N = window.innerWidth < 700 ? 3500 : 7000;
  const { positions, rand } = useMemo(() => {
    const positions = new Float32Array(N * 3), rand = new Float32Array(N);
    for (let i = 0; i < N; i++) {
      const u = Math.random() * 2 - 1, t = Math.random() * Math.PI * 2, k = Math.sqrt(1 - u * u);
      const rad = 1.2 + Math.pow(Math.random(), 0.6) * 2.7;
      positions.set([k * Math.cos(t) * rad, u * rad, k * Math.sin(t) * rad], i * 3);
      rand[i] = Math.random();
    }
    return { positions, rand };
  }, []);
  const uniforms = useMemo(() => ({ uTime: { value: 0 }, uMouse: { value: new THREE.Vector2() }, uScroll: { value: 0 }, uPx: { value: Math.min(window.devicePixelRatio, 2) } }), []);

  useEffect(() => {
    const move = (e) => { mouse.current.tx = (e.clientX / innerWidth) * 2 - 1; mouse.current.ty = -((e.clientY / innerHeight) * 2 - 1); };
    addEventListener("pointermove", move);
    return () => removeEventListener("pointermove", move);
  }, []);

  useFrame((_, dt) => {
    const m = mouse.current;
    m.x += (m.tx - m.x) * 0.05; m.y += (m.ty - m.y) * 0.05;       // smooth follow
    uniforms.uMouse.value.set(m.x, m.y);
    uniforms.uTime.value += dt;
    const sc = Math.min(scrollY / innerHeight, 1.5);
    uniforms.uScroll.value += (sc - uniforms.uScroll.value) * 0.06;
    ref.current.rotation.x = m.y * 0.15; ref.current.rotation.y = m.x * 0.2;
  });

  return (
    <points ref={ref} frustumCulled={false}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" count={N} array={positions} itemSize={3} />
        <bufferAttribute attach="attributes-aRand" count={N} array={rand} itemSize={1} />
      </bufferGeometry>
      <shaderMaterial vertexShader={vert} fragmentShader={frag} uniforms={uniforms} transparent depthWrite={false} blending={THREE.AdditiveBlending} />
    </points>
  );
}

export default function ParticleField() {
  return (
    <div style={{ position: "fixed", inset: 0, zIndex: 0, pointerEvents: "none" }}>
      <Canvas dpr={[1, 1.5]} camera={{ position: [0, 0, 6], fov: 55 }} gl={{ antialias: true, alpha: true }}>
        <Particles />
      </Canvas>
    </div>
  );
}