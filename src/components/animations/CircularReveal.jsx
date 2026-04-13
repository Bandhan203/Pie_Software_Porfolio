import React, { useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';

gsap.registerPlugin(ScrollTrigger);

const CircularReveal = ({ children, className = "" }) => {
  const containerRef = useRef(null);
  const maskRef = useRef(null);

  useGSAP(() => {
    gsap.fromTo(maskRef.current,
      { clipPath: 'circle(0% at 50% 50%)' },
      {
        clipPath: 'circle(150% at 50% 50%)',
        ease: "none",
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top bottom",
          end: "top top",
          scrub: 1,
        }
      }
    );
  }, { scope: containerRef });

  return (
    <div ref={containerRef} className={`relative ${className}`}>
      <div ref={maskRef} className="w-full h-full">
        {children}
      </div>
    </div>
  );
};

export default CircularReveal;
