import React, { useRef, useState } from "react";
import "./style.css";

const images = [
  "./flags/usa.jpg",
  "./flags/india.jpg",
  "./flags/suriname.jpg",
  "./flags/south-africa.jpg",
  "./flags/eng.jpg",
];

// const CARD_COUNT = images.length;

export default function ThreeDCarousel() {
  const [angle, setAngle] = useState(0);
  const dragging = useRef(false);
  const lastX = useRef(0);

  // Mouse drag handlers
  const onMouseDown = (e: React.MouseEvent) => {
    dragging.current = true;
    lastX.current = e.clientX;
  };
  const onMouseMove = (e: React.MouseEvent) => {
    if (dragging.current) {
      const delta = e.clientX - lastX.current;
      setAngle((a) => a + delta * 0.5);
      lastX.current = e.clientX;
    }
  };
  const onMouseUp = () => {
    dragging.current = false;
  };

  // Mouse wheel handler
  const onWheel = (e: React.WheelEvent) => {
    setAngle((a) => a + e.deltaY * 0.5);
  };

  return (
    <div
      className="carousel-3d-container"
      onMouseDown={onMouseDown}
      onMouseMove={onMouseMove}
      onMouseUp={onMouseUp}
      onMouseLeave={onMouseUp}
      onWheel={onWheel}
      style={{ cursor: dragging.current ? "grabbing" : "grab" }}
    >
      <div
        className="carousel-3d"
        style={{
          transform: `translateZ(-300px) rotateY(${angle}deg)`,
        }}
      >
        {images.map((src, i) => (
          <div
            className="carousel-card"
            key={i}
            style={{
              transform: `
              rotateY(${30 * i}deg)
              translateZ(${180 * i - 90}px)
            `,
            }}
          >
            <img src={src} alt={`flag${i + 1}`} />
          </div>
        ))}
      </div>
    </div>
  );
}
