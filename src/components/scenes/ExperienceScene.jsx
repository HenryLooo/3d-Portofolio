import { useRef, useMemo } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { experiences } from "../../constants/constants";
import { scrollState } from "../../stores/scrollStore";

function TimelineNode({ position, index }) {
  const ref = useRef();

  useFrame(() => {
    const progress = scrollState.offset;
    const nodeTarget = 0.42 + (index / experiences.length) * 0.16;
    const dist = Math.abs(progress - nodeTarget);
    const glow = Math.max(0, 1 - dist * 10);
    if (ref.current) {
      ref.current.material.emissiveIntensity = 0.5 + glow * 2;
      ref.current.scale.setScalar(0.3 + glow * 0.15);
    }
  });

  return (
    <group position={position}>
      <mesh ref={ref}>
        <sphereGeometry args={[0.3, 16, 16]} />
        <meshStandardMaterial
          color="#00d4ff"
          emissive="#00d4ff"
          emissiveIntensity={0.5}
          transparent
          opacity={0.9}
        />
      </mesh>
      <pointLight position={[0, 0, 0]} intensity={1} color="#00d4ff" distance={5} />
    </group>
  );
}

function TimelinePath({ nodes }) {
  const curve = useMemo(() => {
    const points = nodes.map((n) => new THREE.Vector3(...n));
    return new THREE.CatmullRomCurve3(points);
  }, [nodes]);

  const tubeGeometry = useMemo(() => {
    return new THREE.TubeGeometry(curve, 64, 0.03, 8, false);
  }, [curve]);

  return (
    <mesh geometry={tubeGeometry}>
      <meshStandardMaterial color="#00d4ff" emissive="#00d4ff" emissiveIntensity={1} transparent opacity={0.4} />
    </mesh>
  );
}

export default function ExperienceScene() {
  const nodePositions = experiences.map((_, i) => {
    const t = i / (experiences.length - 1);
    return [
      Math.sin(t * Math.PI) * 3,
      -t * 8,
      -50 - t * 10,
    ];
  });

  return (
    <group position={[0, 8, 0]}>
      <TimelinePath nodes={nodePositions} />

      {experiences.map((_, i) => (
        <TimelineNode
          key={i}
          position={nodePositions[i]}
          index={i}
        />
      ))}
    </group>
  );
}
