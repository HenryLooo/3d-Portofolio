import { useFrame } from "@react-three/fiber";
import { useScroll } from "@react-three/drei";
import * as THREE from "three";

const keyframes = [
  { at: 0.0,  pos: [0, 2, 12],    look: [0, 0, 0]     },
  { at: 0.15, pos: [0, 2, 0],     look: [0, 0, -10]    },
  { at: 0.20, pos: [0, 2, -15],   look: [0, 2, -25]    },
  { at: 0.35, pos: [0, 2, -30],   look: [0, 0, -40]    },
  { at: 0.40, pos: [0, 5, -50],   look: [0, 0, -60]    },
  { at: 0.55, pos: [0, 3, -65],   look: [0, 0, -75]    },
  { at: 0.60, pos: [0, 2, -80],   look: [0, 2, -90]    },
  { at: 0.80, pos: [0, 3, -95],   look: [0, 0, -105]   },
  { at: 0.85, pos: [5, 4, -110],  look: [0, 0, -115]   },
  { at: 1.0,  pos: [5, 4, -115],  look: [0, 0, -120]   },
];

function lerp3(a, b, t) {
  return a.map((v, i) => THREE.MathUtils.lerp(v, b[i], t));
}

function getInterpolated(offset, key) {
  let i = 0;
  for (; i < keyframes.length - 1; i++) {
    if (offset < keyframes[i + 1].at) break;
  }
  const a = keyframes[i];
  const b = keyframes[Math.min(i + 1, keyframes.length - 1)];
  const t = (offset - a.at) / Math.max(b.at - a.at, 0.001);
  const smoothT = THREE.MathUtils.smoothstep(t, 0, 1);
  return lerp3(a[key], b[key], smoothT);
}

const _pos = new THREE.Vector3();
const _look = new THREE.Vector3();

export default function CameraRig() {
  const scroll = useScroll();

  useFrame((state) => {
    const offset = scroll.offset;
    const pos = getInterpolated(offset, "pos");
    const look = getInterpolated(offset, "look");

    _pos.set(...pos);
    _look.set(...look);

    state.camera.position.lerp(_pos, 0.1);
    state.camera.lookAt(_look);
  });

  return null;
}
