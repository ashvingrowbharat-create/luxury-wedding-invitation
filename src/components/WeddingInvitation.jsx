
"use client";

import { Suspense, useEffect, useRef } from "react";
import { useSearchParams } from "next/navigation";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const GUEST_BG = "/images/gallery/guest_bg.png";

const REVEAL_Y = 24;
const REVEAL_DURATION = 1;
const REVEAL_STAGGER = 0.25;
const TRIGGER_START = "top 75%";

function cleanGuestName(value) {
  if (!value) return "";

  return value
    .trim()
    .slice(0, 60)
    .split(/\s+/)
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
}

function GuestCardContent() {
  const sectionRef = useRef(null);
  const searchParams = useSearchParams();

  const guestName =
    cleanGuestName(searchParams.get("guest")) || "Our Dear Guest";

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    const ctx = gsap.context(() => {
      const items =
        sectionRef.current.querySelectorAll("[data-reveal]");

      gsap.fromTo(
        items,
        { opacity: 0, y: REVEAL_Y },
        {
          opacity: 1,
          y: 0,
          duration: REVEAL_DURATION,
          stagger: REVEAL_STAGGER,
          ease: "power3.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: TRIGGER_START,
            once: true,
          },
        }
      );
    }, sectionRef);

    ScrollTrigger.refresh();

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative mx-auto w-full max-w-[620px] min-h-[850px] overflow-hidden bg-[#f8f1e7] text-center"
    >
      {/* Background Image */}
      <img
        src={GUEST_BG}
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full select-none object-fill"
      />

      {/* Content */}
      <div className="relative z-10 mx-auto flex min-h-[850px] max-w-md flex-col items-center justify-center px-8 py-24">

        <p
          data-reveal
          className="text-[10px] tracking-[5px] text-[#a88b68]"
        >
          A SPECIAL INVITATION FOR
        </p>

        <div
          data-reveal
          className="my-5 text-2xl text-[#c3a77e]"
        >
          ❦
        </div>

        <h2
          data-reveal
          className="break-words font-serif text-4xl italic leading-tight text-[#344b60]"
        >
          {guestName}
        </h2>

        <div
          data-reveal
          className="mx-auto my-6 h-px w-16 bg-[#c5ad8c]"
        ></div>

        <p
          data-reveal
          className="mx-auto max-w-xs text-sm leading-7 text-[#6f5f4c]"
        >
          William &amp; Olivia request the honour of your presence at
          their wedding celebration.
        </p>

        <p
          data-reveal
          className="mt-6 font-serif text-lg italic text-[#8d7457]"
        >
          With love and blessings
        </p>

        <div
          data-reveal
          className="mt-6 flex items-center justify-center gap-3"
        >
          <div className="h-px w-10 bg-[#c5ad8c]"></div>

          <span className="font-serif text-2xl text-[#c3a77e]">
            ♡
          </span>

          <div className="h-px w-10 bg-[#c5ad8c]"></div>
        </div>

      </div>
    </section>
  );
}

export default function GuestCard() {
  return (
    <Suspense fallback={null}>
      <GuestCardContent />
    </Suspense>
  );
}
