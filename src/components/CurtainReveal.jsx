
"use client";

import { useRef, useState } from "react";
import gsap from "gsap";

export default function CurtainReveal() {
  const leftCurtain = useRef(null);
  const rightCurtain = useRef(null);
  const invitationContent = useRef(null);

  const [isOpen, setIsOpen] = useState(false);

  function openCurtain() {
    if (isOpen) return;

    setIsOpen(true);

    const timeline = gsap.timeline();

    timeline.to(leftCurtain.current, {
      xPercent: -100,
      duration: 1.5,
      ease: "power3.inOut",
    });

    timeline.to(
      rightCurtain.current,
      {
        xPercent: 100,
        duration: 1.5,
        ease: "power3.inOut",
      },
      "<"
    );

    timeline.fromTo(
      invitationContent.current,
      { opacity: 0, y: 40 },
      {
        opacity: 1,
        y: 0,
        duration: 1,
        ease: "power2.out",
      },
      "-=0.5"
    );
  }

  return (
    <section className="relative flex min-h-[650px] items-center justify-center overflow-hidden bg-[#f8f1e7]">

      {/* Invitation Content */}
      <div
        ref={invitationContent}
        className="relative z-0 px-6 py-24 text-center opacity-0"
      >
        <p className="text-sm tracking-[6px] text-[#a88b68]">
          TOGETHER WITH THEIR FAMILIES
        </p>

        <h2 className="mt-8 font-serif text-5xl italic text-[#344b60]">
          A Beautiful Beginning
        </h2>

        <p className="mt-6 text-lg text-[#8d7861]">
          We invite you to celebrate our special day
        </p>

        <div className="mt-8 text-4xl text-[#c3a77e]">❀</div>
      </div>

      {/* Left Curtain */}
      <div
        ref={leftCurtain}
        className="absolute inset-y-0 left-0 z-10 w-1/2 bg-gradient-to-r from-[#9bbbd0] to-[#c8dce9] shadow-xl"
      >
        <div className="absolute right-3 top-0 h-full w-2 border-r border-white/40"></div>
      </div>

      {/* Right Curtain */}
      <div
        ref={rightCurtain}
        className="absolute inset-y-0 right-0 z-10 w-1/2 bg-gradient-to-l from-[#9bbbd0] to-[#c8dce9] shadow-xl"
      >
        <div className="absolute left-3 top-0 h-full w-2 border-l border-white/40"></div>
      </div>

      {/* Open Button */}
      {!isOpen && (
        <button
          onClick={openCurtain}
          className="absolute z-20 rounded-full border border-white bg-[#fffaf0] px-8 py-4 font-serif text-sm tracking-[3px] text-[#536f83] shadow-lg transition hover:bg-white"
        >
          OPEN INVITATION
        </button>
      )}

    </section>
  );
}
