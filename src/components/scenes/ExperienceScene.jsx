import { Html } from "@react-three/drei";

export default function ExperienceScene() {
  return (
    <group position={[0, 5, -50]}>
      <mesh>
        <boxGeometry args={[1, 1, 1]} />
        <meshStandardMaterial color="#38ef7d" wireframe />
      </mesh>
      <Html center position={[0, 3, 0]} className="pointer-events-none">
        <div className="text-white text-center">
          <h2 className="text-4xl font-bold">Experience</h2>
        </div>
      </Html>
    </group>
  );
}
