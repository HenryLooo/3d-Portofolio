import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { Html, useScroll } from "@react-three/drei";
import * as THREE from "three";
import { projects } from "../../constants/constants";

function ProjectPanel({ project, position, rotation, index }) {
  const ref = useRef();
  const scroll = useScroll();

  useFrame(() => {
    const progress = scroll.offset;
    const cardTarget = 0.60 + (index / projects.length) * 0.20;
    const dist = Math.abs(progress - cardTarget);
    const active = dist < 0.04;
    const scale = active ? 1.1 : 1.0;
    ref.current.scale.lerp(new THREE.Vector3(scale, scale, scale), 0.1);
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

      <Html
        position={[0, 0, 0.01]}
        center
        className="pointer-events-auto select-none"
        style={{ width: "320px" }}
        distanceFactor={5}
      >
        <div className="glass rounded-xl p-5 cursor-pointer hover:border-cyan-400/50 transition-all"
             onClick={() => window.open(project.source_code_link, "_blank")}>
          <img
            src={project.image}
            alt={project.name}
            className="w-full h-36 object-cover rounded-lg mb-3"
          />
          <h3 className="text-white font-bold text-lg">{project.name}</h3>
          <p className="text-gray-400 text-sm mt-1 line-clamp-2">{project.description}</p>
          <div className="mt-3 flex flex-wrap gap-2">
            {project.tags.map((tag) => (
              <span key={tag.name} className="text-xs text-cyan-400 bg-cyan-400/10 px-2 py-0.5 rounded-full">
                {tag.name}
              </span>
            ))}
          </div>
        </div>
      </Html>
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
      <Html
        position={[0, 5, -80]}
        center
        className="pointer-events-none select-none"
        style={{ width: "400px" }}
      >
        <div className="text-white text-center">
          <p className="text-sm tracking-[0.3em] uppercase text-cyan-400 mb-2">My Work</p>
          <h2 className="text-4xl font-bold">Projects</h2>
        </div>
      </Html>

      <pointLight position={[0, 5, -80]} intensity={3} color="#00d4ff" distance={25} />

      {projects.map((project, i) => (
        <ProjectPanel
          key={project.name}
          project={project}
          position={panels[i].position}
          rotation={panels[i].rotation}
          index={i}
        />
      ))}
    </group>
  );
}
