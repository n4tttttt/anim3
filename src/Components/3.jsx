import React, { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

// Register ScrollTrigger plugin
gsap.registerPlugin(ScrollTrigger);

export default function PinnedHorizontalGallery() {
  const containerRef = useRef(null);
  const panelsContainerRef = useRef(null);
  const panelRefs = useRef([]);

  // Mock data for 5 horizontal panels
  const panelsData = [
    { id: 1, title: "1", desc: "a" },
    { id: 2, title: "2", desc: "b" },
    { id: 3, title: "3", desc: "c" },
    { id: 4, title: "4", desc: "d" },
    { id: 5, title: "5", desc: "e" },
  ];

  useEffect(() => {
    const panels = panelRefs.current;
    const totalPanels = panels.length;

    // Create a master timeline with scrub and pinning
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: containerRef.current,
        pin: true,
        scrub: true,
        start: "top top",
        end: () => `+=${panelsContainerRef.current.offsetWidth}`,
        invalidateOnRefresh: true,
      },
    });

    tl.to(panelsContainerRef.current, {
      xPercent: -100 * (totalPanels - 1),
      ease: "none",
    });
    panels.forEach((panel, index) => {
      const content = panel.querySelector(".panel-content");
      const isLast = index === totalPanels - 1;

      if (index > 0) {
        gsap.set(content, { opacity: 0 });
        gsap.set(panel, { opacity: 0.3 });
      }
      let panelTl = gsap.timeline({
        scrollTrigger: {
          trigger: panel,
          containerAnimation: tl, 
          start: "left center",
          end: "right center",
          toggleActions: "play reverse play reverse",
          scrub: true,
        },
      });

      panelTl.to(panel, { opacity: 1, duration: 0.2 }, 0);
      if (content) {
        panelTl.to(content, { opacity: 1, duration: 0.2 }, 0);
      }

      if (isLast) {
        panelTl.to(panel, { scale: 1.1, duration: 0.3 }, ">");
      }
    });

    return () => {
      ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
    };
  }, []);

  return (
    <div>
      <p style={{ textAlign: "center" }}></p>
      
      <div ref={containerRef} style={{ width: "100vw", height: "100vh", overflow: "hidden" }}>
        
        <div
          ref={panelsContainerRef}
          style={{ display: "flex", width: "500vw", height: "100%" }}
        >
          {panelsData.map((data, index) => (
            <div
              key={data.id}
              ref={(el) => (panelRefs.current[index] = el)}
              style={{
                width: "100vw",
                height: "25vh",
                display: "flex",
                flexDirection: "column",
                flexShrink: 0,
                border: "2px solid black",
                boxSizing: "border-box",
              }}
            >
              {/* Wrapped panel components for independent fade animations */}
              <div className="panel-content">
                <h2>{data.title}</h2>
                <p>{data.desc}</p>
                <img src="/" alt="Placeholder"/>
              </div>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
}
