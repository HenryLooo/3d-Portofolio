import { Html } from "@react-three/drei";

export default function ContactScene() {
  return (
    <group position={[0, 0, -110]}>
      <mesh>
        <boxGeometry args={[1, 1, 1]} />
        <meshStandardMaterial color="#ec008c" wireframe />
      </mesh>
      <Html center position={[0, 3, 0]} className="pointer-events-none">
        <div className="text-white text-center">
          <h2 className="text-4xl font-bold">Contact</h2>
        </div>
      </Html>
    </group>
  );
}
