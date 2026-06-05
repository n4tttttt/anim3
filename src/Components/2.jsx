import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function FeaturesReveal() {
  const containerRef = useRef(null);

  useEffect(() => {
    
    const cards = containerRef.current.querySelectorAll('.feature-card');

    gsap.fromTo(
      cards,
      { 
        opacity: 0, 
        y: 50 
      },
      {
        opacity: 1,
        y: 0,
        duration: 0.8,
        stagger: 0.2, 
        scrollTrigger: {
          trigger: containerRef.current, 
          start: 'top 80%',             
          toggleActions: 'play none none reverse', 
        },
      }
    );

    return () => {
      ScrollTrigger.getAll().forEach(trigger => trigger.kill());
    };
  }, []);

  return (
    <div>
      {/* Spacer to allow scrolling on the page to reach the section */}
      <div style={{ height: '100vh' }}>
      </div>

      {/* Features Section */}
      <div ref={containerRef}>
        <div className="feature-card">
          <h3>a</h3>
        </div>
        <div className="feature-card">
          <h3>a</h3>
        </div>
        <div className="feature-card">
          <h3>a</h3>
        </div>
        <div className="feature-card">
          <h3>a</h3>
        </div>
      </div>

      {/* Extra spacer at the bottom */}
      <div style={{ height: '50vh' }} />
    </div>
  );
}
