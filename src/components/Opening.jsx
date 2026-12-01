"use client";

import { useRef, useState } from "react";
import gsap from "gsap";
import { Cormorant_Garamond, Pinyon_Script } from "next/font/google";

const scriptFont = Pinyon_Script({ subsets: ["latin"], weight: "400" });
const serifFont = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "500"],
});

const CROSSFADE_START = 0.7; // video 1 puro thava na ketla sec pehla transition chalu thay
const CROSSFADE_TIME = 1.4; // transition ni duration
const HOLD_TIME = 4.5; // details ketla sec dekhay pachhi reveal thay

export default function Opening({ children }) {
  const overlayRef = useRef(null);
  const video1Ref = useRef(null);
  const video2Ref = useRef(null);
  const glowRef = useRef(null);
  const hintRef = useRef(null);
  const detailsRef = useRef(null);
  const contentRef = useRef(null);
  const transitionStarted = useRef(false);

  // idle -> video1 -> video2 -> done
  const [stage, setStage] = useState("idle");

  // Video 1 (curtains) starts when user taps
  async function startOpening() {
    if (stage !== "idle") return;

    setStage("video1");

    gsap.to(hintRef.current, { opacity: 0, duration: 0.3 });

    try {
      await video1Ref.current.play();
    } catch (error) {
      console.error("Video 1 playback error:", error);
      setStage("idle");
      gsap.to(hintRef.current, { opacity: 1, duration: 0.3 });
    }
  }

  // Video 1 puro thava aave tyare smooth crossfade chalu karo
  function handleVideo1TimeUpdate() {
    const video = video1Ref.current;
    if (!video || transitionStarted.current) return;
    if (!video.duration) return;

    if (video.duration - video.currentTime <= CROSSFADE_START) {
      startCrossfade();
    }
  }

  // Curtains video -> soft glow + crossfade -> Envelope video
  function startCrossfade() {
    if (transitionStarted.current) return;
    transitionStarted.current = true;

    setStage("video2");

    const video2 = video2Ref.current;
    video2.currentTime = 0;

    gsap
      .timeline()
      .add(() => {
        video2.play().catch((error) => {
          console.error("Video 2 playback error:", error);
        });
      }, 0)
      .to(
        video1Ref.current,
        {
          opacity: 0,
          scale: 1.06,
          duration: CROSSFADE_TIME,
          ease: "power2.inOut",
        },
        0
      )
      .fromTo(
        video2,
        { opacity: 0, scale: 1.08 },
        {
          opacity: 1,
          scale: 1,
          duration: CROSSFADE_TIME,
          ease: "power2.inOut",
        },
        0
      )
      .to(
        glowRef.current,
        { opacity: 0.55, duration: CROSSFADE_TIME / 2, ease: "sine.in" },
        0
      )
      .to(
        glowRef.current,
        { opacity: 0, duration: CROSSFADE_TIME / 2, ease: "sine.out" },
        CROSSFADE_TIME / 2
      );
  }

  // Video 2 (envelope) puro thaya pachhi -> text ek pachhi ek aave -> reveal invitation
  function handleVideo2End() {
    const items = detailsRef.current.children;

    gsap
      .timeline({ onComplete: () => setStage("done") })
      // 1. Container visible, pachhi text ek pachhi ek fade-in
      .set(detailsRef.current, { opacity: 1 })
      .fromTo(
        items,
        { opacity: 0, y: 18 },
        {
          opacity: 1,
          y: 0,
          duration: 1,
          stagger: 0.3,
          ease: "power3.out",
        }
      )
      // 2. Thodi vaar rahe, pachhi overlay fade out
      .to(
        overlayRef.current,
        { opacity: 0, duration: 1, ease: "power2.inOut" },
        `+=${HOLD_TIME}`
      )
      // 3. Baki invitation reveal
      .fromTo(
        contentRef.current,
        { opacity: 0, y: 40 },
        { opacity: 1, y: 0, duration: 1, ease: "power3.out" },
        "-=0.5"
      );
  }

  return (
    <main className="relative min-h-screen bg-[#f8f1e7]">
      {/* Remaining invitation sections */}
      <div ref={contentRef} className="opacity-0">
        {children}
      </div>

      {/* Opening video overlay */}
      {stage !== "done" && (
        <div
          ref={overlayRef}
          onClick={startOpening}
          className="fixed inset-0 z-50 cursor-pointer overflow-hidden bg-[#f8f1e7]"
        >
          {/* VIDEO 1: Curtains (plays first) */}
          <video
            ref={video1Ref}
            src="/images/backgrounds/curtains-open.mp4"
            className="absolute inset-0 h-full w-full object-cover"
            playsInline
            muted
            preload="auto"
            onTimeUpdate={handleVideo1TimeUpdate}
            onEnded={startCrossfade}
          />

          {/* VIDEO 2: Envelope (plays second) */}
          <video
            ref={video2Ref}
            src="/images/backgrounds/envelope-open.mp4"
            className="absolute inset-0 h-full w-full object-cover opacity-0"
            playsInline
            muted
            preload="auto"
            onEnded={handleVideo2End}
          />

          {/* Soft glow for smooth transition */}
          <div
            ref={glowRef}
            className="pointer-events-none absolute inset-0 z-30 bg-[radial-gradient(circle_at_center,#fffdf8_0%,#f8f1e7_70%)] opacity-0"
          />

          {/* Details: direct video upar, koi box nathi (video 2 puro thaya pachhi dekhay) */}
          <div
            ref={detailsRef}
            className="pointer-events-none absolute inset-0 z-40 flex translate-y-[4%] flex-col items-center justify-center px-[17%] text-center text-[#4f6378] opacity-0"
          >
            {/* Script line */}
            <p
              className={`${scriptFont.className} text-[clamp(20px,6vw,30px)] leading-none text-[#5d7084]`}
            >
              We are getting married
            </p>

            {/* Names */}
            <div className={`${serifFont.className} mt-5`}>
              <h1 className="text-[clamp(38px,12vw,58px)] font-light leading-[1.05] tracking-tight">
                William
              </h1>

              <p className="my-2 text-[11px] font-medium tracking-[3px] text-[#6b7c8f]">
                AND
              </p>

              <h1 className="text-[clamp(38px,12vw,58px)] font-light leading-[1.05] tracking-tight">
                Olivia
              </h1>
            </div>

            {/* Date */}
            <p
              className={`${serifFont.className} mt-6 text-[clamp(18px,5.5vw,26px)] font-light`}
            >
              December 20, 2026
            </p>

            {/* Venue */}
            <p
              className={`${serifFont.className} mt-4 text-[10px] font-medium uppercase leading-relaxed tracking-[3px] text-[#6b7c8f]`}
            >
              Your Venue Name
              <br />
              City, Country
            </p>
          </div>

          {/* Tap to open */}
          <p
            ref={hintRef}
            className="pointer-events-none absolute bottom-8 left-0 z-50 w-full text-center text-xs tracking-[4px] text-[#8d7861]"
          >
            TAP TO OPEN
          </p>
        </div>
      )}
    </main>
  );
}