import { Html } from "@react-three/drei";

export default function HeroScene() {
  return (
    <group position={[0, 0, 0]}>
      <mesh>
        <boxGeometry args={[1, 1, 1]} />
        <meshStandardMaterial color="#00d4ff" wireframe />
      </mesh>
      <Html center position={[0, 3, 0]} className="pointer-events-none">
        <div className="text-white text-center">
          <h1 className="text-6xl font-bold">Henry Liu</h1>
        </div>
      </Html>
    </group>
  );
}
