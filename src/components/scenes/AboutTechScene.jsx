import { Html } from "@react-three/drei";
import TechOrbit from "./TechOrbit";
import { technologies, services } from "../../constants/constants";

export default function AboutTechScene() {
  return (
    <group position={[0, 2, -20]}>
      <TechOrbit technologies={technologies} position={[4, 0, 0]} />

      <pointLight position={[4, 0, 0]} intensity={3} color="#00d4ff" distance={15} />

      <Html
        position={[-6, 2, 0]}
        className="pointer-events-none select-none"
        style={{ width: "450px" }}
      >
        <div className="text-white">
          <p className="text-sm tracking-[0.3em] uppercase text-cyan-400 mb-2">
            About Me
          </p>
          <h2 className="text-4xl font-bold mb-4">Overview</h2>
          <p className="text-gray-400 leading-relaxed text-base">
            Hey! I'm Henry — a Computer Science undergraduate from Bina Nusantara University
            focusing on Interactive Multimedia. I build games, design interfaces, and create
            immersive web experiences.
          </p>

          <div className="mt-6 flex flex-wrap gap-3">
            {services.map((s) => (
              <div
                key={s.title}
                className="glass px-4 py-2 rounded-full text-sm text-cyan-300"
              >
                {s.title}
              </div>
            ))}
          </div>
        </div>
      </Html>
    </group>
  );
}
