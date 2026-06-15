import React, { useRef, useMemo, useEffect } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls, ContactShadows, Float } from "@react-three/drei";
import * as THREE from "three";

// --- Procedural Noise Functions ---
function noise2D(x, y) {
  const X = Math.floor(x);
  const Y = Math.floor(y);
  const fx = x - X;
  const fy = y - Y;
  
  const hash = (u, v) => {
    const h = Math.sin(u * 12.9898 + v * 78.233) * 43758.5453123;
    return h - Math.floor(h);
  };
  
  const fade = t => t * t * (3 - 2 * t);
  const u = fade(fx);
  const v = fade(fy);
  
  const a = hash(X, Y);
  const b = hash(X + 1, Y);
  const c = hash(X, Y + 1);
  const d = hash(X + 1, Y + 1);
  
  return (1 - u) * (1 - v) * a + u * (1 - v) * b + (1 - u) * v * c + u * v * d;
}

function fbm(x, y, octaves = 4) {
  let value = 0;
  let amplitude = 0.5;
  let frequency = 1.0;
  for (let i = 0; i < octaves; i++) {
    value += amplitude * noise2D(x * frequency, y * frequency);
    frequency *= 2.0;
    amplitude *= 0.5;
  }
  return value;
}

function createNoiseTexture(type, size = 256) {
  if (typeof document === "undefined") return null;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d");
  const imgData = ctx.createImageData(size, size);
  const data = imgData.data;

  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const idx = (y * size + x) * 4;
      if (type === "crust") {
        const nCrust = fbm(x * 0.06, y * 0.06, 4);
        let r, g, b;
        if (nCrust > 0.65) {
          r = 100 + (nCrust - 0.65) * 100;
          g = 50 + (nCrust - 0.65) * 50;
          b = 20;
        } else if (nCrust < 0.35) {
          r = 230 - (0.35 - nCrust) * 100;
          g = 180 - (0.35 - nCrust) * 100;
          b = 100;
        } else {
          r = 223;
          g = 152;
          b = 69;
        }
        const hf = (Math.random() - 0.5) * 15;
        data[idx] = Math.min(255, Math.max(0, r + hf));
        data[idx + 1] = Math.min(255, Math.max(0, g + hf));
        data[idx + 2] = Math.min(255, Math.max(0, b + hf));
        data[idx + 3] = 255;
      } else if (type === "cheese") {
        const nCheese = fbm(x * 0.05, y * 0.05, 4);
        const nSauce = fbm(x * 0.07 + 50, y * 0.07 + 50, 3);
        let r, g, b;
        if (nSauce > 0.65) {
          r = 160 + (nSauce - 0.65) * 60;
          g = 35 + (nSauce - 0.65) * 30;
          b = 15;
        } else if (nCheese > 0.6) {
          r = 210 + (nCheese - 0.6) * 100;
          g = 140 + (nCheese - 0.6) * 80;
          b = 50;
        } else {
          r = 255 - (0.6 - nCheese) * 20;
          g = 235 - (0.6 - nCheese) * 30;
          b = 150 - (0.6 - nCheese) * 55;
        }
        const hfC = (Math.random() - 0.5) * 8;
        data[idx] = Math.min(255, Math.max(0, r + hfC));
        data[idx + 1] = Math.min(255, Math.max(0, g + hfC));
        data[idx + 2] = Math.min(255, Math.max(0, b + hfC));
        data[idx + 3] = 255;
      } else if (type === "bump") {
        const nBump = fbm(x * 0.1, y * 0.1, 3);
        const grey = Math.floor(nBump * 255);
        data[idx] = grey;
        data[idx + 1] = grey;
        data[idx + 2] = grey;
        data[idx + 3] = 255;
      }
    }
  }

  ctx.putImageData(imgData, 0, 0);
  const texture = new THREE.CanvasTexture(canvas);
  texture.wrapS = THREE.RepeatWrapping;
  texture.wrapT = THREE.RepeatWrapping;
  return texture;
}

// --- RealisticPizza 3D Model Component ---
function RealisticPizza() {
  const groupRef = useRef();

  // Generate procedural textures once
  const crustTexture = useMemo(() => createNoiseTexture("crust", 256), []);
  const cheeseTexture = useMemo(() => createNoiseTexture("cheese", 256), []);
  const bumpTexture = useMemo(() => createNoiseTexture("bump", 256), []);

  useEffect(() => {
    return () => {
      crustTexture?.dispose();
      cheeseTexture?.dispose();
      bumpTexture?.dispose();
    };
  }, [crustTexture, cheeseTexture, bumpTexture]);

  // Pre-instantiated geometries and materials for performance
  const geometries = useMemo(() => ({
    crust: new THREE.TorusGeometry(3, 0.35, 16, 64),
    cheese: new THREE.CylinderGeometry(3, 3, 0.15, 32),
    pepperoni: new THREE.CylinderGeometry(0.35, 0.35, 0.06, 16),
    herb: new THREE.BoxGeometry(0.04, 0.01, 0.15)
  }), []);

  const materials = useMemo(() => ({
    crust: new THREE.MeshStandardMaterial({
      color: "#df9845",
      bumpMap: bumpTexture,
      bumpScale: 0.04,
      roughness: 0.8,
      metalness: 0.1
    }),
    cheese: new THREE.MeshStandardMaterial({
      map: cheeseTexture,
      bumpMap: bumpTexture,
      bumpScale: 0.02,
      roughness: 0.3,
      metalness: 0.05
    }),
    pepperoni: new THREE.MeshStandardMaterial({
      color: "#a62c11",
      bumpMap: bumpTexture,
      bumpScale: 0.01,
      roughness: 0.4
    }),
    herb: new THREE.MeshStandardMaterial({
      color: "#3b5e2b",
      roughness: 0.9
    })
  }), [cheeseTexture, bumpTexture]);

  // Clean up geometries/materials on unmount
  useEffect(() => {
    return () => {
      Object.values(geometries).forEach(g => g.dispose());
      Object.values(materials).forEach(m => m.dispose());
    };
  }, [geometries, materials]);

  // Stable random topping layout generated once
  const toppings = useMemo(() => {
    const list = [];
    const radiusMax = 2.2;
    const count = 18;
    
    for (let i = 0; i < count; i++) {
      const theta = Math.random() * Math.PI * 2;
      const r = (0.2 + 0.8 * Math.sqrt(Math.random())) * radiusMax;
      const px = Math.cos(theta) * r;
      const pz = Math.sin(theta) * r;
      
      const rotY = Math.random() * Math.PI * 2;
      const tiltX = (Math.random() - 0.5) * 0.12;
      const tiltZ = (Math.random() - 0.5) * 0.12;
      
      const herbs = [];
      for (let j = 0; j < 2; j++) {
        const angle = Math.random() * Math.PI * 2;
        const dist = 0.2 + Math.random() * 0.25;
        const hx = px + Math.cos(angle) * dist;
        const hz = pz + Math.sin(angle) * dist;
        const hy = 0.055;
        const hRotY = Math.random() * Math.PI * 2;
        const hRotX = (Math.random() - 0.5) * 0.2;
        const hRotZ = (Math.random() - 0.5) * 0.2;
        herbs.push({
          pos: [hx, hy, hz],
          rot: [hRotX, hRotY, hRotZ]
        });
      }
      
      list.push({
        id: i,
        pepperoni: {
          pos: [px, 0.045, pz],
          rot: [tiltX, rotY, tiltZ]
        },
        herbs
      });
    }
    return list;
  }, []);

  // Idle slow auto-rotation (paused when active dragging in OrbitControls is detected)
  useFrame((state, delta) => {
    if (groupRef.current) {
      const controls = state.controls;
      const isDragging = controls && typeof controls.state === "number" && controls.state !== -1;
      if (!isDragging) {
        groupRef.current.rotation.y += delta * 0.18;
      }
    }
  });

  return (
    <group ref={groupRef}>
      {/* Crust */}
      <mesh
        geometry={geometries.crust}
        material={materials.crust}
        rotation={[Math.PI / 2, 0, 0]}
        scale={[1, 1, 0.6]}
      />
      
      {/* Cheese */}
      <mesh
        geometry={geometries.cheese}
        material={materials.cheese}
        position={[0, -0.05, 0]}
      />

      {/* Toppings (Pepperoni + Herbs) */}
      {toppings.map((t) => (
        <group key={t.id}>
          <mesh
            geometry={geometries.pepperoni}
            material={materials.pepperoni}
            position={t.pepperoni.pos}
            rotation={t.pepperoni.rot}
          />
          {t.herbs.map((h, j) => (
            <mesh
              key={j}
              geometry={geometries.herb}
              material={materials.herb}
              position={h.pos}
              rotation={h.rot}
            />
          ))}
        </group>
      ))}
    </group>
  );
}

// --- Visual Accents SVG Helpers ---
function LeafSVG({ color }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      style={{ width: "100%", height: "100%" }}
    >
      <path
        d="M21 3C21 3 16 3 12 7C8 11 7 16 7 16C7 16 5 15 3 17C1 19 1 22 1 22C1 22 4 22 6 20C8 18 7 16 7 16C7 16 12 15 16 11C20 7 21 3 21 3Z"
        fill={color}
      />
      <path
        d="M7 16L14 9"
        stroke="#ffffff"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
    </svg>
  );
}

function SparkleSVG({ color }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      style={{ width: "100%", height: "100%" }}
    >
      <path
        d="M12 2L14.5 9.5L22 12L14.5 14.5L12 22L9.5 14.5L2 12L9.5 9.5L12 2Z"
        fill={color}
      />
    </svg>
  );
}

// --- Main HeroScene Component ---
export default function HeroScene() {
  return (
    <div className="hero-pizza-wrapper">
      {/* Floating Leaves Accents */}
      <div className="hero-leaf hero-leaf--1" aria-hidden="true">
        <LeafSVG color="#7C9A6A" />
      </div>
      <div className="hero-leaf hero-leaf--2" aria-hidden="true">
        <LeafSVG color="#A8B89A" />
      </div>
      <div className="hero-leaf hero-leaf--3" aria-hidden="true">
        <LeafSVG color="#E8B86D" />
      </div>

      {/* Staggered Sparkle Accents */}
      <div className="hero-sparkle hero-sparkle--1" aria-hidden="true">
        <SparkleSVG color="#E8B86D" />
      </div>
      <div className="hero-sparkle hero-sparkle--2" aria-hidden="true">
        <SparkleSVG color="#D97D54" />
      </div>
      <div className="hero-sparkle hero-sparkle--3" aria-hidden="true">
        <SparkleSVG color="#E8B86D" />
      </div>

      {/* 3D WebGL Pizza Canvas */}
      <div className="hero-pizza-canvas-container">
        <Canvas
          camera={{ position: [0, 4.2, 5.8], fov: 44 }}
          dpr={[1, 1.5]}
          gl={{ alpha: true, antialias: true }}
          shadows
        >
          <ambientLight intensity={0.6} />
          <directionalLight
            position={[5, 10, 7]}
            color="#fff5e6"
            intensity={1.5}
            castShadow
            shadow-mapSize-width={1024}
            shadow-mapSize-height={1024}
          />
          <directionalLight position={[-5, 5, -5]} intensity={0.8} />

          <Float speed={1.5} floatIntensity={0.3} rotationIntensity={0.05}>
            <RealisticPizza />
          </Float>

          <ContactShadows
            position={[0, -0.4, 0]}
            opacity={0.45}
            scale={10}
            blur={2.5}
            far={1.5}
          />

          <OrbitControls
            enableZoom={false}
            enablePan={false}
            maxPolarAngle={Math.PI / 2.1}
            enableDamping
            dampingFactor={0.05}
          />
        </Canvas>
      </div>

      {/* Interactive Hint */}
      <div className="hero-pizza-hint">
        <span>Drag to spin the pizza 🍕</span>
      </div>
    </div>
  );
}
