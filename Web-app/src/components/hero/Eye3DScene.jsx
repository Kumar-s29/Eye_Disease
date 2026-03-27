import { Float } from "@react-three/drei";
import { Canvas, useFrame } from "@react-three/fiber";
import { useMemo, useRef } from "react";
import * as THREE from "three";

function EyeModel() {
  const eyeRef = useRef(null);
  const irisRef = useRef(null);
  const ringRef = useRef(null);
  const smoothRotation = useRef({ x: 0, y: 0 });

  useFrame(({ clock, pointer }) => {
    const t = clock.getElapsedTime();

    const targetX = -pointer.y * 0.35 + Math.sin(t * 0.5) * 0.08;
    const targetY = pointer.x * 0.45 + Math.sin(t * 0.3) * 0.05;

    smoothRotation.current.x = THREE.MathUtils.lerp(
      smoothRotation.current.x,
      targetX,
      0.08,
    );
    smoothRotation.current.y = THREE.MathUtils.lerp(
      smoothRotation.current.y,
      targetY,
      0.08,
    );

    if (eyeRef.current) {
      eyeRef.current.rotation.x = smoothRotation.current.x;
      eyeRef.current.rotation.y = smoothRotation.current.y;
    }

    if (irisRef.current) {
      irisRef.current.position.x = pointer.x * 0.05;
      irisRef.current.position.y = -pointer.y * 0.05;
      irisRef.current.position.z = 1.01 + Math.sin(t * 2) * 0.02;
    }

    if (ringRef.current) {
      ringRef.current.rotation.z = t * 0.9;
      ringRef.current.scale.setScalar(1 + Math.sin(t * 1.8) * 0.03);
    }
  });

  const irisGradient = useMemo(
    () => new THREE.Color().setHSL(0.58, 0.65, 0.42),
    [],
  );

  return (
    <Float speed={1.2} rotationIntensity={0.3} floatIntensity={0.45}>
      <group ref={eyeRef}>
        <mesh>
          <sphereGeometry args={[1, 64, 64]} />
          <meshPhysicalMaterial
            color="#f8fafc"
            roughness={0.18}
            transmission={0.15}
            clearcoat={0.65}
          />
        </mesh>

        <mesh ref={irisRef} position={[0, 0, 1.02]}>
          <circleGeometry args={[0.42, 64]} />
          <meshStandardMaterial
            color={irisGradient}
            emissive="#164e63"
            emissiveIntensity={0.32}
          />
        </mesh>

        <mesh position={[0, 0, 1.04]}>
          <circleGeometry args={[0.2, 64]} />
          <meshStandardMaterial color="#020617" />
        </mesh>

        <mesh ref={ringRef} rotation={[0, 0, 0.5]}>
          <torusGeometry args={[1.25, 0.02, 16, 120]} />
          <meshStandardMaterial
            color="#14b8a6"
            emissive="#14b8a6"
            emissiveIntensity={0.68}
          />
        </mesh>
      </group>
    </Float>
  );
}

export default function Eye3DScene() {
  return (
    <div className="h-[360px] w-full rounded-[2rem] bg-gradient-to-b from-slate-950/95 to-slate-900/92 shadow-2xl md:h-[430px]">
      <Canvas
        camera={{ position: [0, 0, 3.2], fov: 42 }}
        dpr={[1, 1.35]}
        gl={{ antialias: true, powerPreference: "high-performance", alpha: true }}
      >
        <ambientLight intensity={0.8} />
        <directionalLight position={[2, 2, 4]} intensity={1.6} />
        <pointLight position={[-3, 1, 2]} intensity={1.4} color="#60a5fa" />
        <pointLight position={[2, -1, 3]} intensity={1.1} color="#2dd4bf" />
        <EyeModel />
      </Canvas>
    </div>
  );
}
