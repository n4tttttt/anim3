import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const LayeredCardsSection = () => {
  const containerRef = useRef(null);
  const cardsRef = useRef([]);

  useEffect(() => {
    const container = containerRef.current;
    const cards = cardsRef.current;

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: container,
        start: 'top top',
        end: `+=${cards.length * 100}%`, 
        pin: true, 
        scrub: 1, 
      }
    });

    cards.forEach((card, index) => {
      if (index === 0) {
        gsap.set(card, { scale: 1.05, opacity: 1, zIndex: 1 });
        return;
      }

      tl.to(cards[index - 1], {
        scale: 0.95,
        opacity: 0.5,
        duration: 1
      }, `card-${index}`) 
      .fromTo(card, 
        { 
          yPercent: 100, 
          scale: 0.9, 
          opacity: 0,
          zIndex: index + 1 
        },
        { 
          yPercent: 0, 
          scale: 1.05, 
          opacity: 1, 
          duration: 1 
        }, 
        `card-${index}`
      );
    });

    return () => {
      ScrollTrigger.getAll().forEach(trigger => trigger.kill());
    };
  }, []);

  const cardsData = [
    { title: '1', text: '🦜' },
    { title: '2', text: '🦩' },
    { title: '3', text: '🐔' }
  ];

  

  return (
    <div ref={containerRef} style={{margin: '30px'}}>
      <div>
        {cardsData.map((data, index) => (
          <div
            key={index}
            ref={(el) => (cardsRef.current[index] = el)}
            
          >
            <h2>{data.title}</h2>
            <p>{data.text}</p>
            <button>Button</button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default LayeredCardsSection;
