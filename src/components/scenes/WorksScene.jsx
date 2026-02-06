import { Html } from "@react-three/drei";

export default function WorksScene() {
  return (
    <group position={[0, 2, -80]}>
      <mesh>
        <boxGeometry args={[1, 1, 1]} />
        <meshStandardMaterial color="#f5af19" wireframe />
      </mesh>
      <Html center position={[0, 3, 0]} className="pointer-events-none">
        <div className="text-white text-center">
          <h2 className="text-4xl font-bold">Projects</h2>
        </div>
      </Html>
    </group>
  );
}
