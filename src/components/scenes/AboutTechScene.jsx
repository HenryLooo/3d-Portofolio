import { Html } from "@react-three/drei";

export default function AboutTechScene() {
  return (
    <group position={[0, 2, -20]}>
      <mesh>
        <boxGeometry args={[1, 1, 1]} />
        <meshStandardMaterial color="#ff3cac" wireframe />
      </mesh>
      <Html center position={[0, 3, 0]} className="pointer-events-none">
        <div className="text-white text-center">
          <h2 className="text-4xl font-bold">About + Tech</h2>
        </div>
      </Html>
    </group>
  );
}
