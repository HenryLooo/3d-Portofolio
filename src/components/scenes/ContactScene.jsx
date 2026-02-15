import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { useGLTF } from "@react-three/drei";

export default function ContactScene({ isMobile }) {
  const { scene } = useGLTF("./planet/scene.gltf");
  const planetRef = useRef();

  useFrame((state) => {
    if (planetRef.current) {
      planetRef.current.rotation.y = state.clock.elapsedTime * 0.1;
    }
  });

  return (
    <group position={[0, 0, -110]}>
      <group ref={planetRef} position={isMobile ? [0, -4, -3] : [6, 0, 0]}>
        <primitive object={scene} scale={isMobile ? 1.5 : 2.5} />
      </group>

      <pointLight position={[6, 3, 3]} intensity={2} color="#00d4ff" distance={20} />
      <pointLight position={[-3, 2, 0]} intensity={1} color="#ff3cac" distance={15} />
    </group>
  );
}
