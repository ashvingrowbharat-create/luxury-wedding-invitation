
"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const REVEAL_Y = 40;
const REVEAL_DURATION = 1.4;
const TRIGGER_START = "top 88%";

export default function ScrollReveal({ children }) {
  const containerRef = useRef(null);

  useEffect(() => {
    // Respect reduced motion preference
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    const ctx = gsap.context(() => {
      // Find main sections and footer
      // Exclude sections containing their own data-reveal animation
      const targets = Array.from(
        containerRef.current.querySelectorAll("section, footer")
      ).filter(
        (el) =>
          !el.parentElement.closest("section, footer") &&
          !el.querySelector("[data-reveal]")
      );

      // Animate each section
      targets.forEach((el) => {
        gsap.fromTo(
          el,
          {
            opacity: 0,
            y: REVEAL_Y,
          },
          {
            opacity: 1,
            y: 0,
            duration: REVEAL_DURATION,
            ease: "power3.out",
            clearProps: "transform,opacity",

            scrollTrigger: {
              trigger: el,
              start: TRIGGER_START,
              once: true,
            },
          }
        );
      });
    }, containerRef);

    ScrollTrigger.refresh();

    // Cleanup animations
    return () => {
      ctx.revert();
    };
  }, []);

  return <div ref={containerRef}>{children}</div>;
}
