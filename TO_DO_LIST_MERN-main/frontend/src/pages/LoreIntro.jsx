import React, { useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { gsap } from "gsap";
import "./LoreIntro.css";

const LoreIntro = () => {
  const titleRef = useRef(null);
  const subtitleRef = useRef(null);
  const buttonRef = useRef(null);
  const fogRef = useRef(null);
  const navigate = useNavigate();

  useEffect(() => {
    const tl = gsap.timeline({ defaults: { ease: "power3.out", duration: 1.2 } });

    tl.fromTo(fogRef.current, { opacity: 0 }, { opacity: 1, duration: 2 })
      .fromTo(titleRef.current, { y: 60, opacity: 0 }, { y: 0, opacity: 1 }, "-=1")
      .fromTo(subtitleRef.current, { y: 40, opacity: 0 }, { y: 0, opacity: 1 }, "-=0.8")
      .fromTo(buttonRef.current, { scale: 0.9, opacity: 0 }, { scale: 1, opacity: 1 }, "-=0.6");
  }, []);

  const handleEnter = () => {
    gsap.to(".lore-intro", {
      opacity: 0,
      duration: 1,
      onComplete: () => navigate("/login"),
    });
  };

  return (
    <div className="lore-intro">
      <div className="fog" ref={fogRef}></div>

      <div className="content">
        <h1 ref={titleRef} className="lore-title">
          Smart Todo Manager
        </h1>

        <p ref={subtitleRef} className="lore-subtitle">
          Plan your day, stay organized, and boost productivity effortlessly ✨
        </p>

        <button ref={buttonRef} className="enter-btn" onClick={handleEnter}>
          Get Started
        </button>
      </div>
    </div>
  );
};

export default LoreIntro;