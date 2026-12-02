"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const REVEAL_Y = 40; // ketla px niche thi upar aave (nano rakho, mobile mate saru)
const REVEAL_DURATION = 1.4; // vadharo to vadhare slow
const TRIGGER_START = "top 88%"; // section no top screen na 88% par pahonche tyare chalu

export default function ScrollReveal({ children }) {
  const containerRef = useRef(null);

  useEffect(() => {
    // Jena phone ma "reduce motion" on hoy temne animation nahi
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = gsap.context(() => {
      // Badha section/footer shodho, pan section ni andar na section chhodo
      const targets = Array.from(
        containerRef.current.querySelectorAll("section, footer")
      ).filter((el) => !el.parentElement.closest("section, footer"));

      targets.forEach((el) => {
        gsap.fromTo(
          el,
          { opacity: 0, y: REVEAL_Y },
          {
            opacity: 1,
            y: 0,
            duration: REVEAL_DURATION,
            ease: "power3.out",
            clearProps: "transform,opacity", // animation pachhi inline styles saaf
            scrollTrigger: {
              trigger: el,
              start: TRIGGER_START,
              once: true, // ek j vaar chale
            },
          }
        );
      });
    }, containerRef);

    // Cleanup: component hatay ke dev mode ma re-run thay tyare animations kadhi nakhe
    return () => ctx.revert();
  }, []);

  return <div ref={containerRef}>{children}</div>;
}