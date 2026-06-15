import React from "react";
import heroPizzaBoxImg from "../assets/hero-pizza-box.png";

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

export default function HeroScene() {
  return (
    <div className="hero-pizza-wrapper">
      {/* Floating Leaves */}
      <div className="hero-leaf hero-leaf--1" aria-hidden="true">
        <LeafSVG color="#7C9A6A" />
      </div>
      <div className="hero-leaf hero-leaf--2" aria-hidden="true">
        <LeafSVG color="#A8B89A" />
      </div>
      <div className="hero-leaf hero-leaf--3" aria-hidden="true">
        <LeafSVG color="#E8B86D" />
      </div>

      {/* Pizza box container with float animation */}
      <div className="hero-pizza-float-container">
        {/* Pizza box with spin animation */}
        <div className="hero-pizza-box-container">
          <img
            src={heroPizzaBoxImg}
            alt="Nature's Cafe Pizza Delivery Box"
            className="hero-pizza-image"
          />
          {/* Branded stamped text overlay */}
          <div className="hero-pizza-box-brand">
            <span className="hero-pizza-box-brand-emoji" aria-hidden="true">🌿</span>
            <span className="hero-pizza-box-brand-title">Nature's Cafe</span>
          </div>
        </div>
      </div>
    </div>
  );
}
