import React, { useRef, useEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import mockupImg from '../assets/mockup.png';
import '../scss/AnimatedFeatures.scss';

// Register the ScrollTrigger plugin
gsap.registerPlugin(ScrollTrigger);

const AnimatedFeatures = () => {
  const containerRef = useRef(null);
  const headlineRef = useRef(null);
  const featureRef = useRef(null);

  useEffect(() => {
    const timeline = gsap.timeline({
      scrollTrigger: {
        trigger: containerRef.current,
        start: "top top",
        end: "bottom bottom",
        scrub: true,
        pin: true,
      }
    });

    // Add animations to the timeline
    timeline
      .from(headlineRef.current, { opacity: 0, y: 50, duration: 1 })
      .from(featureRef.current, { opacity: 0, scale: 0.5, duration: 1 }, "<");
  }, []);

  return (
    <div className="animated-container" ref={containerRef}>
      <h1 className="headline" ref={headlineRef}>
        The browser built to be yours
      </h1>
      <div className="feature" ref={featureRef}>
        <div className="mockup">
          <img src={mockupImg} alt="Mockup" />
        </div>
      </div>
    </div>
  );
};

export default AnimatedFeatures;
