import { useRef, useEffect } from "react";
import { useFrame } from "@react-three/fiber";
import { useGLTF, Html, useScroll } from "@react-three/drei";
import * as THREE from "three";

export default function HeroScene({ isMobile }) {
  const { scene, animations } = useGLTF("./plane/scene.gltf");
  const mixerRef = useRef();
  const planeRef = useRef();
  const scroll = useScroll();

  useEffect(() => {
    if (animations?.length > 0) {
      mixerRef.current = new THREE.AnimationMixer(scene);
      mixerRef.current.clipAction(animations[0]).play();
    }
    return () => mixerRef.current?.stopAllAction();
  }, [scene, animations]);

  useFrame((state, delta) => {
    mixerRef.current?.update(delta);
    if (planeRef.current) {
      const heroProgress = Math.min(scroll.offset / 0.15, 1);
      planeRef.current.position.x = THREE.MathUtils.lerp(0, 15, heroProgress);
      planeRef.current.position.y = THREE.MathUtils.lerp(-2, 5, heroProgress);
      planeRef.current.rotation.z = THREE.MathUtils.lerp(0, -0.5, heroProgress);
    }
  });

  return (
    <group position={[0, 0, 0]}>
      <group ref={planeRef}>
        <primitive
          object={scene}
          scale={isMobile ? 0.6 : 1}
          position={isMobile ? [1, -2, -2] : [3, -2, -3]}
          rotation={[-0.01, -24.9, -0.1]}
        />
      </group>

      <hemisphereLight intensity={0.2} groundColor="#0a0a1a" />
      <pointLight position={[0, 5, 5]} intensity={2} color="#00d4ff" />
      <spotLight
        position={[0, 15, 0]}
        penumbra={1}
        intensity={1500}
        castShadow
        color="#ffffff"
      />

      <Html
        center
        position={isMobile ? [0, 4, 0] : [-3, 3, 0]}
        className="pointer-events-none select-none"
        style={{ width: isMobile ? "340px" : "600px" }}
      >
        <div className={`text-white ${isMobile ? "text-center" : ""}`}>
          <p className="text-sm tracking-[0.3em] uppercase text-cyan-400 mb-2">
            Portfolio 2026
          </p>
          <h1 className={`${isMobile ? "text-4xl" : "text-7xl"} font-bold leading-tight`}>
            Hi, I'm{" "}
            <span className="bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
              Henry Liu
            </span>
          </h1>
          <p className={`${isMobile ? "text-base" : "text-xl"} text-gray-400 mt-4 max-w-md`}>
            Game Programmer · Front End Developer · Artist
          </p>
          <div className="mt-8 flex items-center gap-2 text-gray-500 text-sm animate-bounce">
            <span>Scroll to explore</span>
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7" />
            </svg>
          </div>
        </div>
      </Html>
    </group>
  );
}
