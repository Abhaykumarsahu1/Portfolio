import { useMemo, useRef } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import { motion, useInView } from "framer-motion";
import "./chain.css";

const COLORS = ["#34d399", "#8b5cf6", "#38bdf8", "#f472b6", "#f59e0b", "#6b8bff", "#22d3ee"];
const N = COLORS.length, GAP = 1.9;

function Block({ i, visible }) {
  const g = useRef();
  const start = useRef(0);
  const geo = useMemo(() => new THREE.BoxGeometry(1, 1, 1), []);
  const edges = useMemo(() => new THREE.EdgesGeometry(geo), [geo]);
  useFrame((s, dt) => {
    const t = s.clock.elapsedTime;
    if (visible && !start.current) start.current = t;
    if (!visible) start.current = 0;
    const target = visible && t - start.current > i * 0.14 ? 1 : 0;        // blocks pop in one by one
    const k = g.current;
    k.scale.setScalar(THREE.MathUtils.lerp(k.scale.x, target, Math.min(1, dt * 5)));
    k.rotation.x = t * 0.3 + i; k.rotation.y = t * 0.4 + i * 0.5;
    k.position.y = Math.sin(t * 1.1 + i) * 0.28;
  });
  return (
    <group ref={g} position={[(i - (N - 1) / 2) * GAP, 0, 0]} scale={0}>
      <mesh geometry={geo}><meshStandardMaterial color="#0a0c20" metalness={0.6} roughness={0.25} emissive={COLORS[i]} emissiveIntensity={0.35} /></mesh>
      <lineSegments geometry={edges}><lineBasicMaterial color={COLORS[i]} /></lineSegments>
    </group>
  );
}

function Scene({ visible }) {
  const g = useRef();
  const { viewport } = useThree();
  useFrame((s) => {
    g.current.rotation.y += (s.pointer.x * 0.5 - g.current.rotation.y) * 0.05;   // follows your cursor
    g.current.rotation.x += (-s.pointer.y * 0.25 - g.current.rotation.x) * 0.05;
  });
  const fit = Math.min(1, viewport.width / (N * GAP + 1));
  return (
    <group ref={g} scale={fit}>
      <ambientLight intensity={0.7} />
      <pointLight position={[4, 3, 4]} intensity={60} color="#6b8bff" />
      <pointLight position={[-4, -2, 3]} intensity={50} color="#c084fc" />
      <mesh><boxGeometry args={[N * GAP, 0.025, 0.025]} /><meshBasicMaterial color="#6b7bff" transparent opacity={0.55} /></mesh>
      {COLORS.map((_, i) => <Block key={i} i={i} visible={visible} />)}
    </group>
  );
}

export default function Chain() {
  const ref = useRef(null);
  const inView = useInView(ref, { margin: "-15% 0px" });
  return (
    <section id="chain" className="sec chain">
      <motion.h2 className="title" initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.8 }}>Block by block</motion.h2>
      <p className="lead">Every contract I ship is one more block in the chain. Move your cursor over it.</p>
      <div ref={ref} className="chain-canvas">
        <Canvas dpr={[1, 2]} camera={{ position: [0, 0, 9], fov: 50 }} gl={{ antialias: true, alpha: true }}>
          <Scene visible={inView} />
        </Canvas>
      </div>
    </section>
  );
}