import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import '../App.css'

export default function HeroSection() {
  const containerRef = useRef(null);
  const headingRef = useRef(null);
  const subtitleRef = useRef(null);
  const shapesRef = useRef([]);

  const addToShapesRef = (el) => {
    if (el && !shapesRef.current.includes(el)) {
      shapesRef.current.push(el);
    }
  };

  useEffect(() => {
    const tl = gsap.timeline();

    gsap.set(headingRef.current, { y: 100, opacity: 0 });
    gsap.set(subtitleRef.current, { opacity: 0 });
    
    const startPositions = [
      { x: -200, y: -200, rotation: -45 }, 
      { x: 200, y: -200, rotation: 45 }, 
      { x: -200, y: 200, rotation: -90 }, 
      { x: 200, y: 200, rotation: 90 },    
    ];
    
    shapesRef.current.forEach((shape, index) => {
      gsap.set(shape, { 
        opacity: 0, 
        x: startPositions[index]?.x || 0, 
        y: startPositions[index]?.y || 0,
        rotation: startPositions[index]?.rotation || 0
      });
    });

    tl.to(headingRef.current, {
      y: 0,
      opacity: 1,
      duration: 1,
      ease: 'power3.out',
    })
    .to(subtitleRef.current, {
      opacity: 1,
      duration: 0.8,
      ease: 'power2.out',
    }, '-=0.3') 
    .to(shapesRef.current, {
      x: 0,
      y: 0,
      rotation: 0,
      opacity: 1,
      duration: 1.2,
      ease: 'power4.out',
      stagger: 0.1, 
      onComplete: () => {
       
        triggerIdleAnimation();
      }
    }, '-=0.5');

    const triggerIdleAnimation = () => {
      shapesRef.current.forEach((shape, index) => {
        const directionY = index % 2 === 0 ? 15 : -15;
        const directionRot = index % 2 === 0 ? 8 : -8;

        gsap.to(shape, {
          y: `+=${directionY}`,
          rotation: `+=${directionRot}`,
          duration: 2 + index * 0.3, 
          repeat: -1,                
          yoyo: true,                
          ease: 'sine.inOut',        
        });
      });
    };

    
  }, []);

  return (
    <div ref={containerRef} >
      
      <div>
        <h1 ref={headingRef}>insert Title</h1>
        <p ref={subtitleRef}>insert Subtitle</p>
      </div>

      <div ref={addToShapesRef} className='s a' >a</div>
      <div ref={addToShapesRef} className='s b'>a</div>
      <div ref={addToShapesRef} className='s c'>a</div>
      <div ref={addToShapesRef} className='s d'>a</div>

    </div>
  );
}
