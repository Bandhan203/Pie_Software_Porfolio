import React, { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import SplitType from 'split-type';

const HeroReveal = ({ children, className = "" }) => {
  const containerRef = useRef(null);

  useGSAP(() => {
    const text = new SplitType(containerRef.current, { types: 'lines,words' });
    
    // Wrap each line in a div with overflow hidden
    text.lines.forEach(line => {
      const wrapper = document.createElement('div');
      wrapper.style.overflow = 'hidden';
      line.parentNode.insertBefore(wrapper, line);
      wrapper.appendChild(line);
    });

    gsap.from(text.words, {
      y: '120%',
      rotationZ: 5,
      duration: 1.5,
      stagger: 0.02,
      ease: "power4.out",
      delay: 0.5
    });

    return () => text.revert();
  }, { scope: containerRef });

  return (
    <div ref={containerRef} className={className}>
      {children}
    </div>
  );
};

export default HeroReveal;
