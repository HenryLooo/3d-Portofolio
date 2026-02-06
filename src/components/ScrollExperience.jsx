import { Suspense } from "react";
import { Canvas } from "@react-three/fiber";
import { ScrollControls, Scroll, Stars, Preload } from "@react-three/drei";
import { EffectComposer, Bloom, Vignette } from "@react-three/postprocessing";
import CameraRig from "./CameraRig";
import {
  HeroScene,
  AboutTechScene,
  ExperienceScene,
  WorksScene,
  ContactScene,
} from "./scenes";
import CanvasLoader from "./Loader";
import useMobile from "../hooks/useMobile";

export default function ScrollExperience() {
  const isMobile = useMobile();

  return (
    <Canvas
      camera={{ position: [0, 2, 12], fov: isMobile ? 60 : 50, near: 0.1, far: 300 }}
      gl={{ antialias: !isMobile, alpha: false }}
      dpr={isMobile ? [1, 1.5] : [1, 2]}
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

            <HeroScene isMobile={isMobile} />
            <AboutTechScene isMobile={isMobile} />
            <ExperienceScene />
            <WorksScene />
            <ContactScene isMobile={isMobile} />

            <Stars radius={100} depth={80} count={isMobile ? 1000 : 3000} factor={4} fade speed={1} />
          </Scroll>
        </ScrollControls>
      </Suspense>

      {!isMobile && (
        <EffectComposer>
          <Bloom
            luminanceThreshold={0.6}
            luminanceSmoothing={0.9}
            intensity={0.5}
          />
          <Vignette eskil={false} offset={0.1} darkness={0.8} />
        </EffectComposer>
      )}

      <Preload all />
    </Canvas>
  );
}
