import { Component, useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";
import BrandMark from "./BrandMark";

class SceneBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { failed: false };
  }

  static getDerivedStateFromError() {
    return { failed: true };
  }

  render() {
    if (this.state.failed) return <FallbackMark />;
    return this.props.children;
  }
}

function FallbackMark() {
  return (
    <div className="hero-fallback" aria-hidden="true">
      <BrandMark className="hero-fallback-mark" />
    </div>
  );
}

function Frost({ count }) {
  const geometry = useMemo(() => {
    const positions = new Float32Array(count * 3);
    for (let index = 0; index < count; index += 1) {
      const angle = index * 0.72;
      const radius = 0.18 + (index % 6) * 0.09;
      positions[index * 3] = Math.cos(angle) * radius;
      positions[index * 3 + 1] = (index / count - 0.5) * 4.4;
      positions[index * 3 + 2] = Math.sin(angle) * radius;
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    return geo;
  }, [count]);

  useEffect(() => () => geometry.dispose(), [geometry]);

  return (
    <points geometry={geometry}>
      <pointsMaterial color="#d5e4ff" size={0.018} sizeAttenuation transparent opacity={0.75} toneMapped={false} />
    </points>
  );
}

function Shell({ radius, color, wire, emissive = "#000000", intensity = 0 }) {
  return (
    <mesh>
      <octahedronGeometry args={[radius, wire ? 0 : 1]} />
      {wire ? (
        <meshBasicMaterial color={color} wireframe transparent opacity={0.9} toneMapped={false} />
      ) : (
        <meshStandardMaterial
          color="#140910"
          emissive={emissive}
          emissiveIntensity={intensity}
          roughness={0.42}
          metalness={0.18}
          toneMapped={false}
        />
      )}
    </mesh>
  );
}

function Isotherm({ scroll, simple }) {
  const group = useRef(null);
  const spin = useRef(0);
  const mouse = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const onMove = (event) => {
      mouse.current.x = event.clientX / window.innerWidth - 0.5;
      mouse.current.y = event.clientY / window.innerHeight - 0.5;
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, []);

  useFrame((_, delta) => {
    if (!group.current) return;
    spin.current += delta * 0.16;
    group.current.rotation.y = spin.current + mouse.current.x * 0.5 + scroll * 0.9;
    group.current.rotation.x = mouse.current.y * -0.22;
    group.current.position.y = Math.sin(spin.current * 1.4) * 0.08;
  });

  return (
    <group ref={group} position={[0.95, 0, 0]} scale={[1, 1.34, 1]}>
      <Shell radius={1.62} color="#4c8dff" wire />
      <Shell radius={1.16} color="#8a5cff" wire />
      <Shell radius={0.74} color="#ff5b73" wire />
      <Shell radius={0.34} wire={false} emissive="#ff5b73" intensity={0.7} />
      <mesh rotation={[Math.PI / 2.35, 0.2, 0.5]}>
        <torusGeometry args={[1.95, 0.007, 12, 96]} />
        <meshBasicMaterial color="#4c8dff" transparent opacity={0.55} toneMapped={false} />
      </mesh>
      {simple ? null : (
        <mesh rotation={[1.1, 0.4, -0.3]}>
          <torusGeometry args={[1.35, 0.006, 12, 80]} />
          <meshBasicMaterial color="#ff5b73" transparent opacity={0.4} toneMapped={false} />
        </mesh>
      )}
      <Frost count={simple ? 24 : 56} />
    </group>
  );
}

function Scene({ scroll, active }) {
  const [simple, setSimple] = useState(false);

  useEffect(() => {
    setSimple(window.matchMedia("(max-width: 800px)").matches);
  }, []);

  return (
    <Canvas
      camera={{ position: [0.2, 0.05, 6.5], fov: 32 }}
      dpr={simple ? 1 : [1, 1.5]}
      gl={{ antialias: true, alpha: false, powerPreference: "high-performance" }}
      frameloop={active ? "always" : "never"}
      onCreated={({ gl }) => gl.setClearColor("#07090d", 1)}
      style={{ pointerEvents: "none" }}
    >
      <ambientLight intensity={0.35} />
      <pointLight position={[-4, 2, 4]} color="#4c8dff" intensity={18} />
      <pointLight position={[4, -1, 3]} color="#ff5b73" intensity={12} />
      <pointLight position={[0, 3, -2]} color="#8a5cff" intensity={8} />
      <Isotherm scroll={scroll} simple={simple} />
    </Canvas>
  );
}

export default function ThermalField({ scroll = 0, active = true }) {
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    setReduced(window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  }, []);

  if (reduced) return <FallbackMark />;

  return (
    <SceneBoundary>
      <Scene scroll={scroll} active={active} />
    </SceneBoundary>
  );
}
