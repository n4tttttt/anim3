import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

// Register the ScrollTrigger plugin
gsap.registerPlugin(ScrollTrigger);

export default function FinalCTA() {
  const containerRef = useRef(null);
  const headingRef = useRef(null);
  const subtitleRef = useRef(null);
  const buttonRef = useRef(null);
  const glowRef = useRef(null);

  useEffect(() => {
    const container = containerRef.current;
    const heading = headingRef.current;
    const subtitle = subtitleRef.current;
    const button = buttonRef.current;
    const glow = glowRef.current;

    // Create a scroll-controlled timeline
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: container,
        start: 'top top',     // Starts when container hits top of viewport
        end: '+=100%',        // Pin duration equal to 100vh scrolling
        scrub: true,          // Smoothly links animation progress to scrollbar
        pin: true,            // Locks the section in place while animating
      }
    });

    
    tl.to(container, { backgroundColor: '#000000', duration: 1 }, 0)
      
      .to(heading, { scale: 0.8, y: -50,x: -128, color: '#ffffff', duration: 1 }, 0)
      
      .to(subtitle, { opacity: 1, y: 0, color: '#ffffff', duration: 0.6 }, 0.4)
      
      .to(button, { opacity: 1, scale: 1, duration: 0.6 }, 0.6)
      
      .to(glow, { opacity: 0.6, scale: 1.2, filter: 'blur(30px)', duration: 0.6 }, 0.8);

    return () => {
      ScrollTrigger.getAll().forEach(trigger => trigger.kill());
    };
  }, []);

  const containerStyle = {
    height: '100vh',
    display: 'flex',
    flexDirection: 'column',
    position: 'relative',
    overflow: 'hidden',
  };

  return (
    <div ref={containerRef} style={containerStyle}>
      <h1 ref={headingRef} style={{ margin: '100px 0', zIndex: 2 }}>
        Title goes here
      </h1>

      <p 
        ref={subtitleRef} 
        style={{ opacity: 0, y: 20, margin: '-150px 0 20px 0', zIndex: 2 }}
      >
        Subtitle goes here
      </p>

      <div style={{ position: 'relative', zIndex: 2, marginTop: '20px' }}>
        
        <div 
          ref={glowRef} 
          style={{
            position: 'absolute',
            top: '50%',
            left: '50px',
            transform: 'translate(-50%, -50%) scale(0.5)',
            width: '120px',
            height: '50px',
            backgroundColor: '#ffff00',
            borderRadius: '25px',
            opacity: 0,
            zIndex: -1
          }}
        />
        
        <button 
          ref={buttonRef} 
          style={{
            opacity: 0,
            transform: 'scale(0.5)',
          }}
        >
          This is a Button
        </button>
      </div>
    </div>
  );
}
