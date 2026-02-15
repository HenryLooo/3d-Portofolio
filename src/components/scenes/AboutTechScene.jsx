import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import TechOrbit from "./TechOrbit";
import { technologies } from "../../constants/constants";
import { sectionOpacity } from "../../utils/scrollUtils";
import { scrollState } from "../../stores/scrollStore";

export default function AboutTechScene({ isMobile }) {
  const orbitRef = useRef();

  useFrame(() => {
    if (orbitRef.current) {
      const opacity = sectionOpacity(scrollState.offset, 0.12, 0.42);
      orbitRef.current.visible = opacity > 0;
    }
  });

  return (
    <group position={[0, 2, -30]}>
      <group ref={orbitRef}>
        <TechOrbit
          technologies={technologies}
          position={isMobile ? [0, -3, 0] : [4, 0, 0]}
          radius={isMobile ? 4 : 6}
        />
      </group>

      <pointLight position={isMobile ? [0, -3, 0] : [4, 0, 0]} intensity={3} color="#00d4ff" distance={15} />
    </group>
  );
}
