import React, { useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';

gsap.registerPlugin(ScrollTrigger);

const ParallaxImage = ({ src, alt, className = "", scale = 1.2 }) => {
  const containerRef = useRef(null);
  const imageRef = useRef(null);

  useGSAP(() => {
    gsap.fromTo(imageRef.current, 
      { 
        yPercent: -15, 
        scale: scale 
      }, 
      {
        yPercent: 15,
        scale: 1,
        ease: "none",
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top bottom",
          end: "bottom top",
          scrub: true,
        }
      }
    );
  }, { scope: containerRef });

  return (
    <div ref={containerRef} className={`overflow-hidden ${className}`}>
      <img 
        ref={imageRef} 
        src={src} 
        alt={alt} 
        className="w-full h-full object-cover will-change-transform"
      />
    </div>
  );
};

export default ParallaxImage;
