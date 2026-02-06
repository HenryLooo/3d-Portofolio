import { Suspense } from "react";
import { Canvas } from "@react-three/fiber";
import { ScrollControls, Scroll, Stars, Preload } from "@react-three/drei";
import CameraRig from "./CameraRig";
import {
  HeroScene,
  AboutTechScene,
  ExperienceScene,
  WorksScene,
  ContactScene,
} from "./scenes";
import CanvasLoader from "./Loader";

export default function ScrollExperience() {
  return (
    <Canvas
      camera={{ position: [0, 2, 12], fov: 50, near: 0.1, far: 300 }}
      gl={{ antialias: true, alpha: false }}
      style={{ position: "fixed", top: 0, left: 0 }}
    >
      <color attach="background" args={["#0a0a1a"]} />
      <fog attach="fog" args={["#0a0a1a", 60, 150]} />

      <Suspense fallback={<CanvasLoader />}>
        <ScrollControls pages={5} damping={0.25}>
          <CameraRig />

          <Scroll>
            <ambientLight intensity={0.4} />
            <directionalLight position={[5, 10, 5]} intensity={1} />

            <HeroScene />
            <AboutTechScene />
            <ExperienceScene />
            <WorksScene />
            <ContactScene />

            <Stars radius={100} depth={80} count={3000} factor={4} fade speed={1} />
          </Scroll>
        </ScrollControls>
      </Suspense>

      <Preload all />
    </Canvas>
  );
}
