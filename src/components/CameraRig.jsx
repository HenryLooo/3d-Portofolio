import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { scrollState } from "../stores/scrollStore";

// Camera path keyframes aligned to scene positions:
//   Hero z=0, About z=-30, Experience z=-55, Works z=-85, Contact z=-110
const keyframes = [
  // HERO (scroll 0.0 – 0.15)
  { at: 0.0,  pos: [0, 2, 10],    look: [0, 0, 0]     },
  { at: 0.15, pos: [0, 2, 5],     look: [0, 0, -5]    },

  // ABOUT (scroll 0.20 – 0.38)
  { at: 0.22, pos: [-2, 3, -22],  look: [0, 2, -30]   },
  { at: 0.38, pos: [-2, 3, -24],  look: [0, 2, -30]   },

  // EXPERIENCE (scroll 0.42 – 0.58) – nodes at y=8→0, z=-50→-60
  { at: 0.42, pos: [0, 6, -44],   look: [0, 4, -55]   },
  { at: 0.58, pos: [0, 4, -50],   look: [0, 2, -60]   },

  // WORKS (scroll 0.62 – 0.78) – panels at z≈-85
  { at: 0.62, pos: [0, 3, -73],   look: [0, 2, -85]   },
  { at: 0.78, pos: [0, 3, -76],   look: [0, 2, -87]   },

  // CONTACT (scroll 0.84 – 1.0) – scene at z=-110
  { at: 0.84, pos: [3, 2, -100],  look: [0, 0, -110]  },
  { at: 1.0,  pos: [3, 2, -103],  look: [0, 0, -110]  },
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
  useFrame((state) => {
    // Apply damping: offset smoothly follows target
    scrollState.offset += (scrollState.target - scrollState.offset) * 0.08;

    const offset = scrollState.offset;
    const pos = getInterpolated(offset, "pos");
    const look = getInterpolated(offset, "look");

    _pos.set(...pos);
    _look.set(...look);

    state.camera.position.copy(_pos);
    state.camera.lookAt(_look);
  });

  return null;
}
