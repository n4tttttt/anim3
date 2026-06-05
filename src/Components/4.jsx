import React, { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

// Register the ScrollTrigger plugin
gsap.registerPlugin(ScrollTrigger);

export default function AnimatedStats() {
  const sectionRef = useRef(null);
  const cardsRef = useRef([]);

  // State to hold the changing counts for the 3 statistics
  const [stats, setStats] = useState({ proj: 0, clients: 0, awards: 0 });

  useEffect(() => {
    const targets = { proj: 999999, clients: 999999, awards: 999999 };
    const currentValues = { proj: 0, clients: 0, awards: 0 };

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: sectionRef.current,
        start: 'top 80%', 
        toggleActions: 'play none none none',
      },
    });

    tl.to(sectionRef.current, { duration: 3, ease: 'linear' }, 0);

    tl.to(currentValues, {
      proj: targets.proj,
      clients: targets.clients,
      awards: targets.awards,
      duration: 2,
      ease: 'power1.out',
      onUpdate: () => {
        setStats({
          proj: Math.floor(currentValues.proj),
          clients: Math.floor(currentValues.clients),
          awards: Math.floor(currentValues.awards),
        });
      },
    }, 0);

    tl.fromTo(
      cardsRef.current,
      { opacity: 0, y: 30 },
      { opacity: 1, y: 0, duration: 1, stagger: 0.2, ease: 'power2.out' },
      0.2 
    );

    return () => {
      ScrollTrigger.getAll().forEach(trigger => trigger.kill());
    };
  }, []);

  return (
    <section ref={sectionRef}>
      <div>
        <div ref={(el) => (cardsRef.current[0] = el)}>
          <h1>{stats.proj}+</h1>
          <h1>🐔</h1>
        </div>

        <div ref={(el) => (cardsRef.current[1] = el)}>
          <h1>{stats.clients}+</h1>
          <h1>🦩</h1>
        </div>

        <div ref={(el) => (cardsRef.current[2] = el)}>
          <h1>{stats.awards}+</h1>
          <h1>🦜</h1>
        </div>
      </div>

      <button type="button"><h1>🦅</h1></button>
    </section>
  );
}
