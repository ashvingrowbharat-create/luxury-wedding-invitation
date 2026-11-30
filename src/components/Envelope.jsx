
"use client";

import { useRef, useState } from "react";
import gsap from "gsap";

export default function Envelope() {
  const paperRef = useRef(null);
  const envelopeRef = useRef(null);
  const sealRef = useRef(null);
  const tasselRef = useRef(null);
  const cardRef = useRef(null);

  const [opened, setOpened] = useState(false);

  function openEnvelope() {
    if (opened) return;

    setOpened(true);

    const animation = gsap.timeline();

    // 1. Wax seal disappears
    animation.to(sealRef.current, {
      scale: 0,
      rotation: 180,
      opacity: 0,
      duration: 0.7,
      ease: "back.in(1.7)",
    });

    // 2. Tassel moves away
    animation.to(
      tasselRef.current,
      {
        y: 200,
        opacity: 0,
        duration: 0.7,
        ease: "power2.in",
      },
      "<"
    );

    // 3. Entire envelope moves upward
    animation.to(
      envelopeRef.current,
      {
        yPercent: -110,
        opacity: 0,
        duration: 1.4,
        ease: "power3.inOut",
      },
      "-=0.1"
    );

    // 4. Welcome invitation appears
    animation.fromTo(
      cardRef.current,
      {
        opacity: 0,
        y: 50,
        scale: 0.96,
      },
      {
        opacity: 1,
        y: 0,
        scale: 1,
        duration: 1.3,
        ease: "power3.out",
      },
      "-=0.4"
    );
  }

  return (
    <main className="invitation">
      <div className="paper" ref={paperRef}>

        {/* Welcome Invitation */}
        <div
          ref={cardRef}
          className="welcome-card absolute inset-0 z-0 flex flex-col items-center justify-center px-6 py-12 text-center opacity-0"
        >
          <p className="text-[10px] tracking-[4px] text-[#a88b68]">
            TOGETHER WITH THEIR FAMILIES
          </p>

          <div className="my-8 text-3xl text-[#c3a77e]">
            ❦
          </div>

          <h2 className="font-serif text-3xl italic text-[#344b60]">
            You Are Invited
          </h2>

          <p className="mt-5 text-[10px] tracking-[4px] text-[#a88b68]">
            TO CELEBRATE THE WEDDING OF
          </p>

          <h1 className="mt-10 font-serif text-5xl italic text-[#344b60]">
            William
          </h1>

          <p className="my-4 font-serif text-3xl italic text-[#c3a77e]">
            &
          </p>

          <h1 className="font-serif text-5xl italic text-[#344b60]">
            Olivia
          </h1>

          <div className="my-10 h-px w-24 bg-[#c5ad8c]"></div>

          <p className="text-[10px] tracking-[3px] text-[#a88b68]">
            REQUEST THE PLEASURE OF YOUR COMPANY
          </p>

          <p className="mt-6 font-serif text-2xl text-[#344b60]">
            20 December 2026
          </p>

          <p className="mt-3 text-xs tracking-[4px] text-[#8d7861]">
            SUNDAY
          </p>

          <div className="mt-10 text-sm italic text-[#9b8061]">
            We can't wait to celebrate with you
          </div>

          <p className="mt-8 text-2xl text-[#c3a77e]">
            ♡
          </p>
        </div>

        {/* Envelope */}
        <div
          ref={envelopeRef}
          className="blue-envelope z-10"
        >
          <div className="blue-pattern"></div>

          {/* Dotted lace line removed */}

          <div
            ref={sealRef}
            className="wax-seal cursor-pointer"
            onClick={openEnvelope}
          >
            <div className="seal-inner">
              <span>W</span>
              <small>✿</small>
            </div>
          </div>
        </div>

        {/* Tassel */}
        <div ref={tasselRef} className="tassel">
          <div className="tassel-knot"></div>
          <div className="tassel-string"></div>
          <div className="tassel-fringe"></div>
        </div>

        {/* Click Message */}
        {!opened && (
          <p className="absolute bottom-20 left-0 z-20 w-full text-center text-xs tracking-[3px] text-[#8d7861]">
            CLICK THE SEAL TO OPEN
          </p>
        )}

      </div>
    </main>
  );
}
