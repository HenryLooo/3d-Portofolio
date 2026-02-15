import { useRef, useEffect } from "react";
import { useFrame } from "@react-three/fiber";
import { useGLTF } from "@react-three/drei";
import * as THREE from "three";
import { scrollState } from "../../stores/scrollStore";

export default function HeroScene({ isMobile }) {
  const { scene, animations } = useGLTF("./plane/scene.gltf");
  const mixerRef = useRef();
  const planeRef = useRef();

  useEffect(() => {
    if (animations?.length > 0) {
      mixerRef.current = new THREE.AnimationMixer(scene);
      mixerRef.current.clipAction(animations[0]).play();
    }
    return () => mixerRef.current?.stopAllAction();
  }, [scene, animations]);

  useFrame((_state, delta) => {
    mixerRef.current?.update(delta);
    if (planeRef.current) {
      const heroProgress = Math.min(scrollState.offset / 0.15, 1);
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
    </group>
  );
}
