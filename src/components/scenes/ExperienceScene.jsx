import { useRef, useMemo } from "react";
import { useFrame } from "@react-three/fiber";
import { Html, useScroll } from "@react-three/drei";
import * as THREE from "three";
import { experiences } from "../../constants/constants";

function TimelineNode({ experience, position, index }) {
  const ref = useRef();
  const scroll = useScroll();

  useFrame(() => {
    const progress = scroll.offset;
    const nodeTarget = 0.40 + (index / experiences.length) * 0.15;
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

      <Html
        position={[2, 0.5, 0]}
        className="pointer-events-none select-none"
        style={{ width: "350px" }}
        distanceFactor={8}
      >
        <div className="glass rounded-xl p-4">
          <div className="flex items-center gap-3 mb-2">
            <img
              src={experience.icon}
              alt={experience.company_name}
              className="w-8 h-8 rounded-full bg-white p-1"
            />
            <div>
              <h3 className="text-white font-semibold text-sm">{experience.title}</h3>
              <p className="text-cyan-400 text-xs">{experience.company_name} · {experience.date}</p>
            </div>
          </div>
          <ul className="text-gray-400 text-xs space-y-1 mt-2">
            {experience.points.slice(0, 2).map((p, i) => (
              <li key={i}>• {p}</li>
            ))}
          </ul>
        </div>
      </Html>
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
      <Html
        position={[-5, 2, -48]}
        className="pointer-events-none select-none"
        style={{ width: "300px" }}
      >
        <div className="text-white">
          <p className="text-sm tracking-[0.3em] uppercase text-cyan-400 mb-2">
            Where I've Been
          </p>
          <h2 className="text-4xl font-bold">Experience</h2>
        </div>
      </Html>

      <TimelinePath nodes={nodePositions} />

      {experiences.map((exp, i) => (
        <TimelineNode
          key={i}
          experience={exp}
          position={nodePositions[i]}
          index={i}
        />
      ))}
    </group>
  );
}
