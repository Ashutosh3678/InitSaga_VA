import React, { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import "./FloatingShape.css";

const FloatingShape = () => {
  const shapesRef = useRef([]);
  const [isMobile, setIsMobile] = useState(window.innerWidth <= 768);
  const [isLowPerformance, setIsLowPerformance] = useState(false);

  useEffect(() => {
    // Check device performance
    const checkPerformance = () => {
      const ua = navigator.userAgent;
      const isOldDevice = /iPhone|iPad|iPod|Android/.test(ua) && 
                         (/OS [1-9]_/.test(ua) || /Android [1-4]/.test(ua));
      
      // Check if device has limited memory
      if ('deviceMemory' in navigator) {
        setIsLowPerformance(navigator.deviceMemory < 4 || isOldDevice);
      } else {
        setIsLowPerformance(isOldDevice);
      }
    };

    checkPerformance();

    // Update screen width on resize
    const handleResize = () => {
      setIsMobile(window.innerWidth <= 768);
    };

    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  useEffect(() => {
    if (isMobile || isLowPerformance) return; // Disable animations on mobile/low-performance devices

    const shapes = shapesRef.current;
    const timeline = gsap.timeline();

    shapes.forEach((shape, index) => {
      // Reduce animation complexity
      const duration = 10 + index * 2; // Reduced from 15 + index * 3
      const delay = index * 0.5; // Reduced from index * 1

      timeline.to(shape, {
        duration: duration,
        x: () => Math.random() * 200 - 100, // Reduced range
        y: () => Math.random() * 200 - 100, // Reduced range
        rotation: 180, // Reduced from 360
        scale: 1.1, // Reduced from 1.2
        opacity: 0.6, // Reduced from 0.7
        ease: "power1.inOut",
        repeat: -1,
        yoyo: true,
        delay: delay,
      }, 0);
    });

    // Pause animations when tab is not visible
    const handleVisibilityChange = () => {
      if (document.hidden) {
        timeline.pause();
      } else {
        timeline.resume();
      }
    };

    document.addEventListener('visibilitychange', handleVisibilityChange);
    return () => {
      document.removeEventListener('visibilitychange', handleVisibilityChange);
      timeline.kill();
    };
  }, [isMobile, isLowPerformance]);

  // Reduce number of shapes on mobile/low-performance devices
  const numShapes = isMobile || isLowPerformance ? 3 : 5;

  return (
    <div>
      <div id="backGround" className="floating-shapes">
        {Array.from({ length: numShapes }).map((_, i) => (
          <div 
            key={i} 
            className="shape" 
            ref={(el) => (shapesRef.current[i] = el)}
            style={{
              transform: 'translateZ(0)', // Force GPU acceleration
              willChange: 'transform',
              opacity: isLowPerformance ? 0.4 : 0.7
            }}
          />
        ))}
      </div>
    </div>
  );
};

export default FloatingShape;
