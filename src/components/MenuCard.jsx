import { useRef, useState } from "react";
import { Canvas } from "@react-three/fiber";
import { Float } from "@react-three/drei";

function PlateIcon({ color, accent }) {
  return (
    <Canvas
      camera={{ position: [1.8, 1.6, 1.8], fov: 32 }}
      dpr={[1, 1.5]}
      gl={{ alpha: true, antialias: true }}
    >
      <ambientLight intensity={0.7} />
      <directionalLight position={[3, 4, 2]} intensity={1.2} />
      <Float speed={1.6} rotationIntensity={0.4} floatIntensity={0.8}>
        <group>
          {/* Plate */}
          <mesh position={[0, -0.15, 0]} rotation={[0, 0, 0]}>
            <cylinderGeometry args={[1.1, 1.2, 0.12, 32]} />
            <meshStandardMaterial color="#f5efe3" roughness={0.5} />
          </mesh>
          {/* Food mound */}
          <mesh position={[0, 0.05, 0]}>
            <sphereGeometry args={[0.55, 24, 24]} />
            <meshStandardMaterial color={color} roughness={0.6} />
          </mesh>
          {/* Garnish */}
          <mesh position={[0.4, 0.25, 0.2]}>
            <sphereGeometry args={[0.16, 16, 16]} />
            <meshStandardMaterial color={accent} roughness={0.5} />
          </mesh>
          <mesh position={[-0.35, 0.2, -0.25]}>
            <sphereGeometry args={[0.12, 16, 16]} />
            <meshStandardMaterial color={accent} roughness={0.5} />
          </mesh>
        </group>
      </Float>
    </Canvas>
  );
}

export default function MenuCard({ item, onAdd, qty = 0 }) {
  const cardRef = useRef(null);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e) => {
    const card = cardRef.current;
    if (!card) return;
    const rect = card.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    const rotateY = (px - 0.5) * 14;
    const rotateX = (0.5 - py) * 14;
    setTilt({ x: rotateX, y: rotateY });
  };

  const handleMouseLeave = () => {
    setTilt({ x: 0, y: 0 });
  };

  return (
    <div
      ref={cardRef}
      className="menu-card"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        transform: `perspective(800px) rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)`,
      }}
    >
      {item.popular && <span className="menu-card__badge">Popular</span>}

      <div className="menu-card__visual">
        {item.image ? (
          <img
            src={item.image}
            alt={item.name}
            className="menu-card__photo"
          />
        ) : (
          <PlateIcon color={item.color} accent={item.accent} />
        )}
      </div>

      <div className="menu-card__body">
        <h3 className="menu-card__name">{item.name}</h3>
        <p className="menu-card__desc">{item.description}</p>

        <div className="menu-card__footer">
          <span className="menu-card__price">₹{item.price}</span>

          {qty === 0 ? (
            <button className="menu-card__add" onClick={() => onAdd(item, 1)}>
              Add
            </button>
          ) : (
            <div className="menu-card__qty">
              <button onClick={() => onAdd(item, -1)} aria-label="Decrease quantity">
                −
              </button>
              <span>{qty}</span>
              <button onClick={() => onAdd(item, 1)} aria-label="Increase quantity">
                +
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
