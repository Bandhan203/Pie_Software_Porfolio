import React, { useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';

gsap.registerPlugin(ScrollTrigger);

const StaggeredEntry = ({ children, className = "", stagger = 0.2, delay = 0 }) => {
  const containerRef = useRef(null);

  useGSAP(() => {
    const elements = containerRef.current.children;
    
    gsap.from(elements, {
      y: 60,
      opacity: 0,
      duration: 1,
      stagger: stagger,
      delay: delay,
      ease: "power2.out",
      scrollTrigger: {
        trigger: containerRef.current,
        start: "top 90%", // Start earlier
        toggleActions: "play none none none",
        // markers: true, // Uncomment for debugging if space is still empty
      }
    });
  }, { scope: containerRef });

  return (
    <div ref={containerRef} className={className}>
      {children}
    </div>
  );
};

export default StaggeredEntry;
