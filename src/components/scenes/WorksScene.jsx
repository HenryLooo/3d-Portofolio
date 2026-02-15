import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { projects } from "../../constants/constants";
import { scrollState } from "../../stores/scrollStore";

function ProjectPanel({ position, rotation, index }) {
  const ref = useRef();

  useFrame(() => {
    const progress = scrollState.offset;
    const cardTarget = 0.62 + (index / projects.length) * 0.16;
    const dist = Math.abs(progress - cardTarget);
    const active = dist < 0.04;
    const scale = active ? 1.1 : 1.0;
    if (ref.current) {
      ref.current.scale.lerp(new THREE.Vector3(scale, scale, scale), 0.1);
    }
  });

  return (
    <group ref={ref} position={position} rotation={rotation}>
      <mesh>
        <planeGeometry args={[4, 3]} />
        <meshStandardMaterial
          color="#12122a"
          transparent
          opacity={0.7}
          side={THREE.DoubleSide}
        />
      </mesh>

      <mesh position={[0, 0, -0.01]}>
        <planeGeometry args={[4.1, 3.1]} />
        <meshBasicMaterial color="#00d4ff" transparent opacity={0.1} side={THREE.DoubleSide} />
      </mesh>
    </group>
  );
}

export default function WorksScene() {
  const panels = projects.map((_, i) => {
    const angle = ((i - (projects.length - 1) / 2) * Math.PI) / 8;
    const radius = 12;
    return {
      position: [
        Math.sin(angle) * radius,
        0,
        -80 + Math.cos(angle) * radius - radius,
      ],
      rotation: [0, -angle, 0],
    };
  });

  return (
    <group position={[0, 2, 0]}>
      <pointLight position={[0, 5, -80]} intensity={3} color="#00d4ff" distance={25} />

      {projects.map((project, i) => (
        <ProjectPanel
          key={project.name}
          position={panels[i].position}
          rotation={panels[i].rotation}
          index={i}
        />
      ))}
    </group>
  );
}
