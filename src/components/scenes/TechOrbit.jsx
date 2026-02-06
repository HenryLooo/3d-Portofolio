import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { useTexture, Billboard } from "@react-three/drei";
import * as THREE from "three";

function TechIcon({ icon, name, angle, radius = 6, speed = 0.15 }) {
  const ref = useRef();
  const texture = useTexture(icon);

  useFrame((state) => {
    const t = state.clock.elapsedTime * speed + angle;
    ref.current.position.x = Math.cos(t) * radius;
    ref.current.position.z = Math.sin(t) * radius;
    ref.current.position.y = Math.sin(t * 2) * 0.5;
  });

  return (
    <group ref={ref}>
      <Billboard>
        <mesh>
          <planeGeometry args={[1.2, 1.2]} />
          <meshBasicMaterial map={texture} transparent opacity={0.9} />
        </mesh>
      </Billboard>
    </group>
  );
}

export default function TechOrbit({ technologies, position = [0, 0, 0], radius = 6 }) {
  const groupRef = useRef();
  const angleStep = (Math.PI * 2) / technologies.length;

  useFrame((state) => {
    groupRef.current.rotation.y = state.clock.elapsedTime * 0.05;
  });

  return (
    <group ref={groupRef} position={position}>
      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <ringGeometry args={[radius - 0.2, radius + 0.2, 64]} />
        <meshBasicMaterial color="#00d4ff" transparent opacity={0.15} side={THREE.DoubleSide} />
      </mesh>

      {technologies.map((tech, i) => (
        <TechIcon
          key={tech.name}
          icon={tech.icon}
          name={tech.name}
          angle={angleStep * i}
          radius={radius}
        />
      ))}
    </group>
  );
}
