// src/components/ParticlesBackground.jsx
import React, { useEffect, useRef } from "react";
import { gsap } from "gsap";

const ParticlesBackground = () => {
  const containerRef = useRef(null);

  useEffect(() => {
    const container = containerRef.current;
    const particles = [];

    for (let i = 0; i < 25; i++) {
      const div = document.createElement("div");
      div.className = "particle";
      div.style.top = `${Math.random() * 100}%`;
      div.style.left = `${Math.random() * 100}%`;
      container.appendChild(div);
      particles.push(div);

      gsap.to(div, {
        y: "+=20",
        x: "+=15",
        rotation: Math.random() * 360,
        duration: 3 + Math.random() * 3,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
      });
    }

    return () => {
      particles.forEach((p) => container.removeChild(p));
    };
  }, []);

  return <div className="particles-bg" ref={containerRef}></div>;
};

export default ParticlesBackground;
