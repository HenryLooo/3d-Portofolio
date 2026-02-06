# 3D Portfolio Cinematic Scroll Redesign — Implementation Plan

> **For Claude:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task.

**Goal:** Transform the 2023 static-section portfolio into a cinematic scroll-driven R3F experience where one persistent canvas fills the viewport and the camera flies through 5 themed 3D scenes as the user scrolls.

**Architecture:** Single `<Canvas>` with drei `<ScrollControls pages={5}>` manages all scroll-linked camera movement. Each "scene" is a group of 3D objects positioned at increasing Z-depth. A `<CameraRig>` component interpolates camera position/rotation based on `useScroll().offset`. HTML content overlays via drei `<Html>` or a parallel DOM layer using CSS `pointer-events: none`. Framer Motion handles 2D text entrance animations keyed to scroll progress.

**Tech Stack:** React 18, @react-three/fiber, @react-three/drei (ScrollControls, Html, Float, useScroll, useGLTF, Stars), Three.js, Framer Motion, Tailwind CSS, Vite

---

## Task 0: Dependency Updates & New Color Palette

**Files:**
- Modify: `package.json`
- Modify: `tailwind.config.js`
- Modify: `src/index.css`

**Step 1: Update dependencies**

```bash
npm install @react-three/fiber@latest @react-three/drei@latest three@latest framer-motion@latest maath@latest
npm install @react-three/postprocessing
```

We add `@react-three/postprocessing` for bloom/glow effects on the cosmic theme.

**Step 2: Update Tailwind config with Dark Cosmic palette**

Replace the colors in `tailwind.config.js`:

```js
colors: {
  primary: "#0a0a1a",       // Deep space black-blue
  secondary: "#c0bdd9",     // Soft lavender gray
  tertiary: "#12122a",      // Dark indigo
  "black-100": "#0d0d20",
  "black-200": "#07071a",
  "white-100": "#eef0f6",
  accent: "#00d4ff",        // Electric cyan
  "accent-magenta": "#ff3cac", // Neon magenta
  "accent-blue": "#2b86c5",    // Electric blue
  "glow": "#00d4ff",        // Glow color for borders/shadows
},
boxShadow: {
  card: "0px 35px 120px -15px rgba(0, 212, 255, 0.15)",
  glow: "0 0 20px rgba(0, 212, 255, 0.3), 0 0 60px rgba(0, 212, 255, 0.1)",
},
```

**Step 3: Update CSS gradients in `src/index.css`**

Replace the old gradient classes with cosmic-themed ones:

```css
.cyan-gradient {
  background: linear-gradient(135deg, #00d4ff 0%, #2b86c5 100%);
}

.magenta-cyan-gradient {
  background: linear-gradient(90.13deg, #ff3cac 1.9%, #00d4ff 97.5%);
}

.glass {
  background: rgba(10, 10, 26, 0.6);
  backdrop-filter: blur(12px);
  border: 1px solid rgba(0, 212, 255, 0.15);
}
```

Keep existing text-gradient classes but update the accent colors to match.

**Step 4: Verify dev server starts**

```bash
npm run dev
```

Expected: Dev server runs, existing site loads (may look different due to color changes).

**Step 5: Commit**

```bash
git add package.json package-lock.json tailwind.config.js src/index.css
git commit -m "chore: update deps, apply dark cosmic color palette"
```

---

## Task 1: Scaffold the Scroll-Driven Canvas Architecture

**Files:**
- Create: `src/components/ScrollExperience.jsx` (main canvas + scroll controller)
- Create: `src/components/CameraRig.jsx` (scroll-linked camera)
- Create: `src/components/scenes/HeroScene.jsx`
- Create: `src/components/scenes/AboutTechScene.jsx`
- Create: `src/components/scenes/ExperienceScene.jsx`
- Create: `src/components/scenes/WorksScene.jsx`
- Create: `src/components/scenes/ContactScene.jsx`
- Create: `src/components/scenes/index.js`
- Modify: `src/App.jsx` (replace old layout with scroll experience)

**Step 1: Create the CameraRig component**

`src/components/CameraRig.jsx`:

```jsx
import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { useScroll } from "@react-three/drei";
import * as THREE from "three";

// Camera keyframes: [scroll%, positionXYZ, lookAtXYZ]
const keyframes = [
  { at: 0.0,  pos: [0, 2, 12],    look: [0, 0, 0]     },  // Hero
  { at: 0.15, pos: [0, 2, 0],     look: [0, 0, -10]    },  // Transition
  { at: 0.20, pos: [0, 2, -15],   look: [0, 2, -25]    },  // About+Tech
  { at: 0.35, pos: [0, 2, -30],   look: [0, 0, -40]    },  // Transition
  { at: 0.40, pos: [0, 5, -50],   look: [0, 0, -60]    },  // Experience
  { at: 0.55, pos: [0, 3, -65],   look: [0, 0, -75]    },  // Transition
  { at: 0.60, pos: [0, 2, -80],   look: [0, 2, -90]    },  // Works
  { at: 0.80, pos: [0, 3, -95],   look: [0, 0, -105]   },  // Transition
  { at: 0.85, pos: [5, 4, -110],  look: [0, 0, -115]   },  // Contact
  { at: 1.0,  pos: [5, 4, -115],  look: [0, 0, -120]   },  // End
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
```

**Step 2: Create placeholder scene files**

Create `src/components/scenes/HeroScene.jsx`:

```jsx
import { useRef } from "react";
import { Float, Html } from "@react-three/drei";

export default function HeroScene() {
  return (
    <group position={[0, 0, 0]}>
      {/* Placeholder — will add plane model and text in Task 2 */}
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
```

Create similar placeholder files for `AboutTechScene.jsx`, `ExperienceScene.jsx`, `WorksScene.jsx`, `ContactScene.jsx` — each with a simple colored wireframe box at their respective Z positions (`-20`, `-50`, `-80`, `-110`) so we can verify the camera path.

Create `src/components/scenes/index.js`:

```js
export { default as HeroScene } from "./HeroScene";
export { default as AboutTechScene } from "./AboutTechScene";
export { default as ExperienceScene } from "./ExperienceScene";
export { default as WorksScene } from "./WorksScene";
export { default as ContactScene } from "./ContactScene";
```

**Step 3: Create ScrollExperience — the main canvas**

`src/components/ScrollExperience.jsx`:

```jsx
import { Suspense } from "react";
import { Canvas } from "@react-three/fiber";
import { ScrollControls, Scroll, Stars, Preload } from "@react-three/drei";
import CameraRig from "./CameraRig";
import {
  HeroScene,
  AboutTechScene,
  ExperienceScene,
  WorksScene,
  ContactScene,
} from "./scenes";
import CanvasLoader from "./Loader";

export default function ScrollExperience() {
  return (
    <Canvas
      camera={{ position: [0, 2, 12], fov: 50, near: 0.1, far: 300 }}
      gl={{ antialias: true, alpha: false }}
      style={{ position: "fixed", top: 0, left: 0 }}
    >
      <color attach="background" args={["#0a0a1a"]} />
      <fog attach="fog" args={["#0a0a1a", 60, 150]} />

      <Suspense fallback={<CanvasLoader />}>
        <ScrollControls pages={5} damping={0.25}>
          <CameraRig />

          {/* 3D scenes positioned along Z axis */}
          <Scroll>
            <ambientLight intensity={0.4} />
            <directionalLight position={[5, 10, 5]} intensity={1} />

            <HeroScene />
            <AboutTechScene />
            <ExperienceScene />
            <WorksScene />
            <ContactScene />

            <Stars radius={100} depth={80} count={3000} factor={4} fade speed={1} />
          </Scroll>
        </ScrollControls>
      </Suspense>

      <Preload all />
    </Canvas>
  );
}
```

**Step 4: Replace App.jsx with new architecture**

`src/App.jsx`:

```jsx
import ScrollExperience from "./components/ScrollExperience";
import Navbar from "./components/Navbar";

const App = () => {
  return (
    <div className="relative w-full h-screen">
      <Navbar />
      <ScrollExperience />
    </div>
  );
};

export default App;
```

Note: We keep the Navbar as a fixed DOM overlay. The old `BrowserRouter` wrapper is removed since we no longer use hash routing — drei's ScrollControls handles navigation now.

**Step 5: Verify scroll journey works with placeholders**

```bash
npm run dev
```

Expected: Full-screen canvas with starfield. Scrolling moves camera through 5 colored wireframe cubes. Navbar visible on top.

**Step 6: Commit**

```bash
git add src/components/ScrollExperience.jsx src/components/CameraRig.jsx src/components/scenes/ src/App.jsx
git commit -m "feat: scaffold scroll-driven canvas architecture with camera rig"
```

---

## Task 2: Hero Scene — Plane Model + Cinematic Title

**Files:**
- Modify: `src/components/scenes/HeroScene.jsx`
- Modify: `src/components/Navbar.jsx` (update for new design)

**Step 1: Implement HeroScene with plane model and title overlay**

```jsx
import { useRef, useEffect } from "react";
import { useFrame } from "@react-three/fiber";
import { useGLTF, Html, Float, useScroll } from "@react-three/drei";
import * as THREE from "three";

export default function HeroScene() {
  const { scene, animations } = useGLTF("./plane/scene.gltf");
  const mixerRef = useRef();
  const planeRef = useRef();
  const scroll = useScroll();

  useEffect(() => {
    if (animations?.length > 0) {
      mixerRef.current = new THREE.AnimationMixer(scene);
      mixerRef.current.clipAction(animations[0]).play();
    }
    return () => mixerRef.current?.stopAllAction();
  }, [scene, animations]);

  useFrame((state, delta) => {
    mixerRef.current?.update(delta);
    if (planeRef.current) {
      // Plane banks away as user scrolls past hero
      const heroProgress = Math.min(scroll.offset / 0.15, 1);
      planeRef.current.position.x = THREE.MathUtils.lerp(0, 15, heroProgress);
      planeRef.current.position.y = THREE.MathUtils.lerp(-2, 5, heroProgress);
      planeRef.current.rotation.z = THREE.MathUtils.lerp(0, -0.5, heroProgress);
    }
  });

  return (
    <group position={[0, 0, 0]}>
      {/* Plane model */}
      <group ref={planeRef}>
        <primitive
          object={scene}
          scale={1}
          position={[3, -2, -3]}
          rotation={[-0.01, -24.9, -0.1]}
        />
      </group>

      {/* Lighting for hero */}
      <hemisphereLight intensity={0.2} groundColor="#0a0a1a" />
      <pointLight position={[0, 5, 5]} intensity={2} color="#00d4ff" />
      <spotLight
        position={[0, 15, 0]}
        penumbra={1}
        intensity={1500}
        castShadow
        color="#ffffff"
      />

      {/* Title overlay */}
      <Html
        center
        position={[-3, 3, 0]}
        className="pointer-events-none select-none"
        style={{ width: "600px" }}
      >
        <div className="text-white">
          <p className="text-sm tracking-[0.3em] uppercase text-cyan-400 mb-2">
            Portfolio 2026
          </p>
          <h1 className="text-7xl font-bold leading-tight">
            Hi, I'm{" "}
            <span className="bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
              Henry Liu
            </span>
          </h1>
          <p className="text-xl text-gray-400 mt-4 max-w-md">
            Game Programmer · Front End Developer · Artist
          </p>
          <div className="mt-8 flex items-center gap-2 text-gray-500 text-sm animate-bounce">
            <span>Scroll to explore</span>
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7" />
            </svg>
          </div>
        </div>
      </Html>
    </group>
  );
}
```

**Step 2: Update Navbar for glassmorphism style**

Update `src/components/Navbar.jsx` — replace the solid background with a glass effect:

- Change background class to: `glass` (the CSS class defined in Task 0)
- Make it `fixed top-0 w-full z-50`
- Remove `react-router-dom` dependency (no longer needed)
- Keep nav links but make them call `scroll.el.scrollTo()` or use anchor behavior
- Update CV link styling to match new accent colors

**Step 3: Verify hero scene**

```bash
npm run dev
```

Expected: Plane model visible in hero, title text overlaid with gradient. Plane banks away on scroll. Navbar is glass overlay.

**Step 4: Commit**

```bash
git add src/components/scenes/HeroScene.jsx src/components/Navbar.jsx
git commit -m "feat: hero scene with plane model and cinematic title"
```

---

## Task 3: About + Tech Orbital Ring Scene

**Files:**
- Modify: `src/components/scenes/AboutTechScene.jsx`
- Create: `src/components/scenes/TechOrbit.jsx` (orbital ring of tech icons)

**Step 1: Create TechOrbit component**

`src/components/scenes/TechOrbit.jsx`:

```jsx
import { useRef, useMemo } from "react";
import { useFrame } from "@react-three/fiber";
import { useTexture, Billboard, Text } from "@react-three/drei";
import * as THREE from "three";

function TechIcon({ icon, name, angle, radius = 6, speed = 0.15 }) {
  const ref = useRef();
  const texture = useTexture(icon);

  useFrame((state) => {
    const t = state.clock.elapsedTime * speed + angle;
    ref.current.position.x = Math.cos(t) * radius;
    ref.current.position.z = Math.sin(t) * radius;
    ref.current.position.y = Math.sin(t * 2) * 0.5; // gentle bob
  });

  return (
    <group ref={ref}>
      <Billboard>
        <mesh>
          <planeGeometry args={[1.2, 1.2]} />
          <meshBasicMaterial map={texture} transparent opacity={0.9} />
        </mesh>
      </Billboard>
    </group>
  );
}

export default function TechOrbit({ technologies, position = [0, 0, 0] }) {
  const groupRef = useRef();
  const angleStep = (Math.PI * 2) / technologies.length;

  useFrame((state) => {
    groupRef.current.rotation.y = state.clock.elapsedTime * 0.05;
  });

  return (
    <group ref={groupRef} position={position}>
      {/* Orbit ring visual */}
      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <ringGeometry args={[5.8, 6.2, 64]} />
        <meshBasicMaterial color="#00d4ff" transparent opacity={0.15} side={THREE.DoubleSide} />
      </mesh>

      {technologies.map((tech, i) => (
        <TechIcon
          key={tech.name}
          icon={tech.icon}
          name={tech.name}
          angle={angleStep * i}
        />
      ))}
    </group>
  );
}
```

**Step 2: Implement AboutTechScene**

```jsx
import { Html } from "@react-three/drei";
import TechOrbit from "./TechOrbit";
import { technologies, services } from "../../constants/constants";

export default function AboutTechScene() {
  return (
    <group position={[0, 2, -20]}>
      {/* Tech orbital ring */}
      <TechOrbit technologies={technologies} position={[4, 0, 0]} />

      {/* Point light in center of ring */}
      <pointLight position={[4, 0, 0]} intensity={3} color="#00d4ff" distance={15} />

      {/* About text overlay on the left */}
      <Html
        position={[-6, 2, 0]}
        className="pointer-events-none select-none"
        style={{ width: "450px" }}
      >
        <div className="text-white">
          <p className="text-sm tracking-[0.3em] uppercase text-cyan-400 mb-2">
            About Me
          </p>
          <h2 className="text-4xl font-bold mb-4">Overview</h2>
          <p className="text-gray-400 leading-relaxed text-base">
            Hey! I'm Henry — a Computer Science undergraduate from Bina Nusantara University
            focusing on Interactive Multimedia. I build games, design interfaces, and create
            immersive web experiences.
          </p>

          {/* Service chips */}
          <div className="mt-6 flex flex-wrap gap-3">
            {services.map((s) => (
              <div
                key={s.title}
                className="glass px-4 py-2 rounded-full text-sm text-cyan-300"
              >
                {s.title}
              </div>
            ))}
          </div>
        </div>
      </Html>
    </group>
  );
}
```

**Step 3: Verify orbital ring**

```bash
npm run dev
```

Expected: Scrolling past hero reveals tech icons orbiting in a ring on the right, about text on the left.

**Step 4: Commit**

```bash
git add src/components/scenes/AboutTechScene.jsx src/components/scenes/TechOrbit.jsx
git commit -m "feat: about section with tech orbital ring"
```

---

## Task 4: Experience Scene — Glowing Timeline Path

**Files:**
- Modify: `src/components/scenes/ExperienceScene.jsx`

**Step 1: Implement the 3D timeline**

The experience timeline becomes a spatial path: glowing nodes connected by light tubes, positioned along a gentle curve in 3D space. Each node has an `<Html>` overlay that fades in as the camera approaches.

```jsx
import { useRef, useMemo } from "react";
import { useFrame } from "@react-three/fiber";
import { Html, useScroll } from "@react-three/drei";
import * as THREE from "three";
import { experiences } from "../../constants/constants";

function TimelineNode({ experience, position, index }) {
  const ref = useRef();
  const scroll = useScroll();

  useFrame(() => {
    // Pulse the node glow based on proximity
    const progress = scroll.offset;
    const nodeTarget = 0.40 + (index / experiences.length) * 0.15;
    const dist = Math.abs(progress - nodeTarget);
    const glow = Math.max(0, 1 - dist * 10);
    if (ref.current) {
      ref.current.material.emissiveIntensity = 0.5 + glow * 2;
      ref.current.scale.setScalar(0.3 + glow * 0.15);
    }
  });

  return (
    <group position={position}>
      {/* Glowing sphere node */}
      <mesh ref={ref}>
        <sphereGeometry args={[0.3, 16, 16]} />
        <meshStandardMaterial
          color="#00d4ff"
          emissive="#00d4ff"
          emissiveIntensity={0.5}
          transparent
          opacity={0.9}
        />
      </mesh>
      <pointLight position={[0, 0, 0]} intensity={1} color="#00d4ff" distance={5} />

      {/* Experience details */}
      <Html
        position={[2, 0.5, 0]}
        className="pointer-events-none select-none"
        style={{ width: "350px" }}
        distanceFactor={8}
      >
        <div className="glass rounded-xl p-4">
          <div className="flex items-center gap-3 mb-2">
            <img
              src={experience.icon}
              alt={experience.company_name}
              className="w-8 h-8 rounded-full bg-white p-1"
            />
            <div>
              <h3 className="text-white font-semibold text-sm">{experience.title}</h3>
              <p className="text-cyan-400 text-xs">{experience.company_name} · {experience.date}</p>
            </div>
          </div>
          <ul className="text-gray-400 text-xs space-y-1 mt-2">
            {experience.points.slice(0, 2).map((p, i) => (
              <li key={i}>• {p}</li>
            ))}
          </ul>
        </div>
      </Html>
    </group>
  );
}

function TimelinePath({ nodes }) {
  const curve = useMemo(() => {
    const points = nodes.map((n) => new THREE.Vector3(...n));
    return new THREE.CatmullRomCurve3(points);
  }, [nodes]);

  const tubeGeometry = useMemo(() => {
    return new THREE.TubeGeometry(curve, 64, 0.03, 8, false);
  }, [curve]);

  return (
    <mesh geometry={tubeGeometry}>
      <meshStandardMaterial color="#00d4ff" emissive="#00d4ff" emissiveIntensity={1} transparent opacity={0.4} />
    </mesh>
  );
}

export default function ExperienceScene() {
  // Position nodes along a gentle S-curve
  const nodePositions = experiences.map((_, i) => {
    const t = i / (experiences.length - 1);
    return [
      Math.sin(t * Math.PI) * 3,    // gentle X wave
      -t * 8,                         // descend in Y
      -50 - t * 10,                   // progress in Z
    ];
  });

  return (
    <group position={[0, 8, 0]}>
      {/* Section title */}
      <Html
        position={[-5, 2, -48]}
        className="pointer-events-none select-none"
        style={{ width: "300px" }}
      >
        <div className="text-white">
          <p className="text-sm tracking-[0.3em] uppercase text-cyan-400 mb-2">
            Where I've Been
          </p>
          <h2 className="text-4xl font-bold">Experience</h2>
        </div>
      </Html>

      <TimelinePath nodes={nodePositions} />

      {experiences.map((exp, i) => (
        <TimelineNode
          key={i}
          experience={exp}
          position={nodePositions[i]}
          index={i}
        />
      ))}
    </group>
  );
}
```

**Step 2: Verify**

```bash
npm run dev
```

Expected: Scrolling to 40-55% reveals glowing nodes connected by a light trail. Each node shows experience details in glass cards. Nodes pulse as camera approaches.

**Step 3: Commit**

```bash
git add src/components/scenes/ExperienceScene.jsx
git commit -m "feat: experience scene with 3D glowing timeline path"
```

---

## Task 5: Works/Projects Scene — Floating Arc Gallery

**Files:**
- Modify: `src/components/scenes/WorksScene.jsx`

**Step 1: Implement the floating project gallery**

Projects arranged in a gentle arc. Each card is a 3D plane with the project screenshot as texture, plus an `<Html>` overlay for details.

```jsx
import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { Html, useTexture, useScroll } from "@react-three/drei";
import * as THREE from "three";
import { projects } from "../../constants/constants";

function ProjectPanel({ project, position, rotation, index }) {
  const ref = useRef();
  const scroll = useScroll();

  useFrame(() => {
    const progress = scroll.offset;
    const cardTarget = 0.60 + (index / projects.length) * 0.20;
    const dist = Math.abs(progress - cardTarget);
    const active = dist < 0.04;
    const scale = active ? 1.1 : 1.0;
    ref.current.scale.lerp(new THREE.Vector3(scale, scale, scale), 0.1);
  });

  return (
    <group ref={ref} position={position} rotation={rotation}>
      {/* Glass card backing */}
      <mesh>
        <planeGeometry args={[4, 3]} />
        <meshStandardMaterial
          color="#12122a"
          transparent
          opacity={0.7}
          side={THREE.DoubleSide}
        />
      </mesh>

      {/* Glow border */}
      <mesh position={[0, 0, -0.01]}>
        <planeGeometry args={[4.1, 3.1]} />
        <meshBasicMaterial color="#00d4ff" transparent opacity={0.1} side={THREE.DoubleSide} />
      </mesh>

      {/* Project info overlay */}
      <Html
        position={[0, 0, 0.01]}
        center
        className="pointer-events-auto select-none"
        style={{ width: "320px" }}
        distanceFactor={5}
      >
        <div className="glass rounded-xl p-5 cursor-pointer hover:border-cyan-400/50 transition-all"
             onClick={() => window.open(project.source_code_link, "_blank")}>
          <img
            src={project.image}
            alt={project.name}
            className="w-full h-36 object-cover rounded-lg mb-3"
          />
          <h3 className="text-white font-bold text-lg">{project.name}</h3>
          <p className="text-gray-400 text-sm mt-1 line-clamp-2">{project.description}</p>
          <div className="mt-3 flex flex-wrap gap-2">
            {project.tags.map((tag) => (
              <span key={tag.name} className="text-xs text-cyan-400 bg-cyan-400/10 px-2 py-0.5 rounded-full">
                {tag.name}
              </span>
            ))}
          </div>
        </div>
      </Html>
    </group>
  );
}

export default function WorksScene() {
  // Arrange projects in a gentle arc
  const panels = projects.map((_, i) => {
    const angle = ((i - (projects.length - 1) / 2) * Math.PI) / 8;
    const radius = 12;
    return {
      position: [
        Math.sin(angle) * radius,
        0,
        -80 + Math.cos(angle) * radius - radius,
      ],
      rotation: [0, -angle, 0],
    };
  });

  return (
    <group position={[0, 2, 0]}>
      {/* Section title */}
      <Html
        position={[0, 5, -80]}
        center
        className="pointer-events-none select-none"
        style={{ width: "400px" }}
      >
        <div className="text-white text-center">
          <p className="text-sm tracking-[0.3em] uppercase text-cyan-400 mb-2">My Work</p>
          <h2 className="text-4xl font-bold">Projects</h2>
        </div>
      </Html>

      {/* Ambient scene light */}
      <pointLight position={[0, 5, -80]} intensity={3} color="#00d4ff" distance={25} />

      {projects.map((project, i) => (
        <ProjectPanel
          key={project.name}
          project={project}
          position={panels[i].position}
          rotation={panels[i].rotation}
          index={i}
        />
      ))}
    </group>
  );
}
```

**Step 2: Verify**

```bash
npm run dev
```

Expected: Scrolling to 60-80% shows project cards arranged in an arc. Cards scale up when centered by scroll position. Clicking opens project links.

**Step 3: Commit**

```bash
git add src/components/scenes/WorksScene.jsx
git commit -m "feat: works scene with floating arc gallery"
```

---

## Task 6: Contact Scene — Planet + Contact Form

**Files:**
- Modify: `src/components/scenes/ContactScene.jsx`
- Modify: `src/components/Contact.jsx` (extract form logic, reuse)

**Step 1: Implement contact scene with planet model**

```jsx
import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { useGLTF, Html } from "@react-three/drei";
import { socials } from "../../constants/constants";

export default function ContactScene() {
  const { scene } = useGLTF("./planet/scene.gltf");
  const planetRef = useRef();

  useFrame((state) => {
    if (planetRef.current) {
      planetRef.current.rotation.y = state.clock.elapsedTime * 0.1;
    }
  });

  return (
    <group position={[0, 0, -110]}>
      {/* Planet */}
      <group ref={planetRef} position={[6, 0, 0]}>
        <primitive object={scene} scale={2.5} />
      </group>

      {/* Planet lighting */}
      <pointLight position={[6, 3, 3]} intensity={2} color="#00d4ff" distance={20} />
      <pointLight position={[-3, 2, 0]} intensity={1} color="#ff3cac" distance={15} />

      {/* Contact form overlay */}
      <Html
        position={[-4, 2, 0]}
        className="pointer-events-auto select-none"
        style={{ width: "420px" }}
      >
        <div className="glass rounded-2xl p-8">
          <p className="text-sm tracking-[0.3em] uppercase text-cyan-400 mb-2">Get In Touch</p>
          <h2 className="text-3xl font-bold text-white mb-6">Contact</h2>

          <form className="space-y-4">
            <input
              type="text"
              placeholder="Your Name"
              className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white placeholder-gray-500 outline-none focus:border-cyan-400/50 transition-colors"
            />
            <input
              type="email"
              placeholder="Your Email"
              className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white placeholder-gray-500 outline-none focus:border-cyan-400/50 transition-colors"
            />
            <textarea
              rows={4}
              placeholder="Your Message"
              className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white placeholder-gray-500 outline-none focus:border-cyan-400/50 transition-colors resize-none"
            />
            <button
              type="submit"
              className="w-full py-3 rounded-lg bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-semibold hover:opacity-90 transition-opacity"
            >
              Send Message
            </button>
          </form>

          {/* Social links */}
          <div className="mt-6 flex justify-center gap-4">
            <a href="https://www.linkedin.com/in/henry-arthur-zhongsan-liu/" target="_blank" className="text-gray-400 hover:text-cyan-400 transition-colors text-sm">LinkedIn</a>
            <a href="https://instagram.com/henryarthurr" target="_blank" className="text-gray-400 hover:text-cyan-400 transition-colors text-sm">Instagram</a>
            <a href="https://github.com/HenryLooo" target="_blank" className="text-gray-400 hover:text-cyan-400 transition-colors text-sm">GitHub</a>
          </div>

          <p className="text-gray-600 text-xs text-center mt-6">© 2026 Henry Liu</p>
        </div>
      </Html>
    </group>
  );
}
```

**Step 2: Wire up EmailJS in the form**

Reuse the existing EmailJS configuration from the old `Contact.jsx`:
- Service ID: `service_2m45sf2`
- Template ID: `template_syyv6k5`
- Add `useState` for form fields and loading state
- Add `emailjs.send()` on submit

**Step 3: Verify**

```bash
npm run dev
```

Expected: Scrolling to 85-100% reveals rotating planet on the right, glassmorphism contact form on the left with working email submission.

**Step 4: Commit**

```bash
git add src/components/scenes/ContactScene.jsx
git commit -m "feat: contact scene with planet and glassmorphism form"
```

---

## Task 7: Post-Processing & Visual Polish

**Files:**
- Modify: `src/components/ScrollExperience.jsx` (add post-processing)
- Modify: `src/index.css` (add scroll-hide, glass refinements)

**Step 1: Add bloom post-processing**

In `ScrollExperience.jsx`, wrap the canvas content with bloom:

```jsx
import { EffectComposer, Bloom, Vignette } from "@react-three/postprocessing";

// Add inside <Canvas> after </ScrollControls>:
<EffectComposer>
  <Bloom
    luminanceThreshold={0.6}
    luminanceSmoothing={0.9}
    intensity={0.5}
  />
  <Vignette eskil={false} offset={0.1} darkness={0.8} />
</EffectComposer>
```

This gives the cyan/magenta lights a subtle glow halo, enhancing the cosmic feel.

**Step 2: Add CSS refinements**

Add to `src/index.css`:

```css
/* Hide scrollbar but keep scroll functional */
::-webkit-scrollbar { display: none; }
html { scrollbar-width: none; }

/* Glass card hover */
.glass:hover {
  border-color: rgba(0, 212, 255, 0.3);
  box-shadow: 0 0 30px rgba(0, 212, 255, 0.1);
}

/* Smooth transitions on all glass elements */
.glass { transition: all 0.3s ease; }
```

**Step 3: Verify**

```bash
npm run dev
```

Expected: Subtle bloom glow on cyan/magenta lights. Vignette darkens edges for cinematic feel. Scrollbar hidden.

**Step 4: Commit**

```bash
git add src/components/ScrollExperience.jsx src/index.css
git commit -m "feat: add bloom post-processing and visual polish"
```

---

## Task 8: Responsive Design & Mobile Fallback

**Files:**
- Modify: `src/components/CameraRig.jsx` (mobile camera positions)
- Modify: `src/components/scenes/HeroScene.jsx` (mobile scaling)
- Modify: `src/components/scenes/AboutTechScene.jsx` (mobile layout)
- Modify: `src/components/scenes/WorksScene.jsx` (mobile card layout)
- Modify: `src/components/ScrollExperience.jsx` (reduce star count, disable bloom on mobile)

**Step 1: Add mobile detection hook**

Create a shared hook or detect via `window.innerWidth < 768` inside each scene. Adjust:
- Reduce star count from 3000 to 1000 on mobile
- Disable bloom on mobile (performance)
- Scale down 3D models by 0.6x on mobile
- Reposition `<Html>` overlays to center instead of side-by-side
- Reduce `ScrollControls pages` from 5 to 5 (keep same, just adjust damping)

**Step 2: Test on mobile viewport**

Use browser DevTools to test at 375px and 768px widths.

**Step 3: Commit**

```bash
git add -A
git commit -m "feat: responsive design and mobile performance optimizations"
```

---

## Task 9: Cleanup Old Components & Final Build

**Files:**
- Delete: `src/components/canvas/Ball.jsx`
- Delete: `src/components/canvas/Computers.jsx`
- Delete: `src/components/canvas/Earth.jsx`
- Delete: `src/components/canvas/Stars.jsx`
- Delete: `src/components/canvas/index.js`
- Delete: `src/components/About.jsx`
- Delete: `src/components/Contact.jsx`
- Delete: `src/components/Experience.jsx`
- Delete: `src/components/ExpTitle.jsx`
- Delete: `src/components/Feedbacks.jsx`
- Delete: `src/components/Hero.jsx`
- Delete: `src/components/Tech.jsx`
- Delete: `src/components/Works.jsx`
- Delete: `src/components/Footer.jsx`
- Delete: `src/hoc/SectionWrapper.jsx`
- Delete: `src/hoc/index.js`
- Modify: `src/components/index.js` (update exports)
- Remove: `react-parallax-tilt`, `react-vertical-timeline-component`, `react-router-dom` from package.json

**Step 1: Remove old components**

Delete all files listed above. These are fully replaced by the new scene architecture.

**Step 2: Remove unused dependencies**

```bash
npm uninstall react-parallax-tilt react-vertical-timeline-component react-router-dom
```

**Step 3: Update component index**

`src/components/index.js`:

```js
export { default as Navbar } from "./Navbar";
export { default as ScrollExperience } from "./ScrollExperience";
export { default as CameraRig } from "./CameraRig";
export { default as Loader } from "./Loader";
```

**Step 4: Run production build**

```bash
npm run build
```

Expected: Build succeeds with no errors. Check for unused import warnings.

**Step 5: Run preview**

```bash
npm run preview
```

Expected: Production build runs cleanly, all 5 scenes work, scroll journey is smooth.

**Step 6: Commit**

```bash
git add -A
git commit -m "chore: remove old components, clean up unused deps, production build"
```

---

## Summary of New File Structure

```
src/
├── components/
│   ├── scenes/
│   │   ├── HeroScene.jsx          # Plane model + title
│   │   ├── AboutTechScene.jsx     # About text + tech orbital ring
│   │   ├── TechOrbit.jsx          # Orbital ring of tech icons
│   │   ├── ExperienceScene.jsx    # 3D timeline with glowing nodes
│   │   ├── WorksScene.jsx         # Floating arc gallery
│   │   ├── ContactScene.jsx       # Planet + contact form
│   │   └── index.js
│   ├── CameraRig.jsx              # Scroll-linked camera controller
│   ├── ScrollExperience.jsx       # Main canvas + scroll controls
│   ├── Navbar.jsx                 # Fixed glass navbar overlay
│   ├── Loader.jsx                 # Canvas loading spinner
│   └── index.js
├── constants/
│   └── constants.js               # All portfolio data (unchanged)
├── assets/                        # Images, icons (unchanged)
├── utils/
│   └── motion.js                  # Framer Motion variants (can keep for navbar)
├── styles.js                      # Tailwind style objects
├── App.jsx                        # Minimal: Navbar + ScrollExperience
├── main.jsx                       # Entry point
└── index.css                      # Updated cosmic theme styles
```
