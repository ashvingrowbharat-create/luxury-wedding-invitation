"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { Cormorant_Garamond, Pinyon_Script } from "next/font/google";
import ScrollReveal from "./ScrollReveal";

const scriptFont = Pinyon_Script({
  subsets: ["latin"],
  weight: "400",
});

const serifFont = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "500"],
});

const CROSSFADE_START = 0.7;
const CROSSFADE_TIME = 1.4;
const SCROLL_DURATION = 2.5; // arrow click par scroll ketla sec ma thay (vadharo to vadhare slow)

export default function Opening({ children }) {
  const video1Ref = useRef(null);
  const video2Ref = useRef(null);
  const glowRef = useRef(null);
  const hintRef = useRef(null);
  const detailsRef = useRef(null);
  const arrowRef = useRef(null);

  const transitionStarted = useRef(false);
  const detailsShown = useRef(false);
  const scrollTween = useRef(null);
  const scrollLocked = useRef(true); // true = user scroll na kari shake

  const [stage, setStage] = useState("idle");

  // Page khule tyare scroll lock karo (intro puru thay tyare sudhi)
  useEffect(() => {
    // Refresh karya pachhi browser junu scroll position na yaad rakhe
    if ("scrollRestoration" in window.history) {
      window.history.scrollRestoration = "manual";
    }
    window.scrollTo(0, 0);

    const html = document.documentElement;
    const body = document.body;

    html.style.overflow = "hidden";
    body.style.overflow = "hidden";

    // Mouse wheel ane touch scroll roko
    const blockScroll = (event) => {
      if (scrollLocked.current) event.preventDefault();
    };

    // Keyboard thi scroll (space, arrows, page up/down) roko
    const blockKeys = (event) => {
      if (!scrollLocked.current) return;

      const keys = [
        " ",
        "ArrowDown",
        "ArrowUp",
        "PageDown",
        "PageUp",
        "Home",
        "End",
      ];

      if (keys.includes(event.key)) event.preventDefault();
    };

    window.addEventListener("wheel", blockScroll, { passive: false });
    window.addEventListener("touchmove", blockScroll, { passive: false });
    window.addEventListener("keydown", blockKeys);

    // Cleanup: component hatay to badhu pacha normal
    return () => {
      window.removeEventListener("wheel", blockScroll);
      window.removeEventListener("touchmove", blockScroll);
      window.removeEventListener("keydown", blockKeys);
      html.style.overflow = "";
      body.style.overflow = "";
    };
  }, []);

  // Scroll pacho chalu karo
  function unlockScroll() {
    scrollLocked.current = false;
    document.documentElement.style.overflow = "";
    document.body.style.overflow = "";
  }

  // Start opening when the user taps
  async function startOpening() {
    if (stage !== "idle") return;

    setStage("video1");

    gsap.to(hintRef.current, {
      opacity: 0,
      duration: 0.3,
    });

    try {
      await video1Ref.current.play();
    } catch (error) {
      console.error("Video 1 playback error:", error);
      setStage("idle");

      gsap.to(hintRef.current, {
        opacity: 1,
        duration: 0.3,
      });
    }
  }

  // Start transition shortly before video 1 ends
  function handleVideo1TimeUpdate() {
    const video = video1Ref.current;

    if (!video || transitionStarted.current) return;
    if (!video.duration) return;

    if (video.duration - video.currentTime <= CROSSFADE_START) {
      startCrossfade();
    }
  }

  // Curtains video -> Envelope video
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
        {
          opacity: 0,
          scale: 1.08,
        },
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
        {
          opacity: 0.55,
          duration: CROSSFADE_TIME / 2,
          ease: "sine.in",
        },
        0
      )
      .to(
        glowRef.current,
        {
          opacity: 0,
          duration: CROSSFADE_TIME / 2,
          ease: "sine.out",
        },
        CROSSFADE_TIME / 2
      );
  }

  // Show couple details after envelope video ends
  function handleVideo2End() {
    if (detailsShown.current) return;

    detailsShown.current = true;
    setStage("details");

    const items = detailsRef.current.children;

    gsap
      .timeline({
        // Couple names ane arrow puru dekhay pachhi j scroll unlock
        onComplete: unlockScroll,
      })
      .set(detailsRef.current, {
        opacity: 1,
      })
      .fromTo(
        items,
        {
          opacity: 0,
          y: 18,
        },
        {
          opacity: 1,
          y: 0,
          duration: 1,
          stagger: 0.3,
          ease: "power3.out",
        }
      )
      .fromTo(
        arrowRef.current,
        {
          opacity: 0,
          y: -8,
        },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
        },
        "-=0.2"
      );
  }

  // Arrow click -> slow smooth scroll to invitation
  function scrollToInvitation(event) {
    event.preventDefault();
    event.stopPropagation();

    const target = document.getElementById("invitation-content");
    if (!target) return;

    const html = document.documentElement;
    const position = { y: window.scrollY };
    const endY = target.getBoundingClientRect().top + window.scrollY;

    // CSS smooth-scroll hoy to GSAP sathe takrav na thay
    html.style.scrollBehavior = "auto";

    scrollTween.current?.kill();
    scrollTween.current = gsap.to(position, {
      y: endY,
      duration: SCROLL_DURATION,
      ease: "power2.inOut",
      onUpdate: () => window.scrollTo(0, position.y),
      onComplete: () => {
        html.style.scrollBehavior = "";
      },
    });

    // User potani rite scroll kare to animation band thai jay
    const stop = () => {
      scrollTween.current?.kill();
      html.style.scrollBehavior = "";
    };
    window.addEventListener("wheel", stop, { once: true, passive: true });
    window.addEventListener("touchstart", stop, { once: true, passive: true });
  }

  return (
    <main className="min-h-screen bg-[#f8f1e7]">
      {/* Opening Screen */}
      <div
        onClick={startOpening}
        className="relative flex min-h-[100svh] w-full cursor-pointer justify-center overflow-hidden bg-[#f8f1e7]"
      >
        {/* Left Watermark Background - Desktop */}
        <aside className="pointer-events-none absolute inset-y-0 left-0 z-0 hidden w-[calc((100%-474px)/2)] flex-col justify-around overflow-hidden px-5 lg:flex">
          {Array.from({ length: 7 }).map((_, index) => (
            <p
              key={index}
              className="rotate-[-20deg] whitespace-nowrap text-center font-serif text-[15px] tracking-[5px] text-[#d8ccc3]"
            ></p>
          ))}
        </aside>

        {/* Right Watermark Background - Desktop */}
        <aside className="pointer-events-none absolute inset-y-0 right-0 z-0 hidden w-[calc((100%-474px)/2)] flex-col justify-around overflow-hidden px-5 lg:flex">
          {Array.from({ length: 7 }).map((_, index) => (
            <p
              key={index}
              className="rotate-[-20deg] whitespace-nowrap text-center font-serif text-[15px] tracking-[5px] text-[#d8ccc3]"
            ></p>
          ))}
        </aside>

        {/* VIDEO 1: Curtains (FULL WIDTH, aakhi screen) */}
        <video
          ref={video1Ref}
          src="/images/backgrounds/curtains-open.mp4"
          className="pointer-events-none absolute inset-0 z-[5] h-full w-full object-cover object-center"
          playsInline
          muted
          preload="auto"
          onTimeUpdate={handleVideo1TimeUpdate}
          onEnded={startCrossfade}
          onError={unlockScroll}
        />

        {/* Soft Glow (full width, jethi transition smooth lage) */}
        <div
          ref={glowRef}
          className="pointer-events-none absolute inset-0 z-[30] bg-[radial-gradient(circle_at_center,#fffdf8_0%,#f8f1e7_70%)] opacity-0"
        />

        {/* Center Invitation column (envelope video + details) */}
        <section className="relative z-10 h-[100svh] w-full max-w-[474px] shrink-0 overflow-hidden">
          {/* VIDEO 2: Envelope */}
          <video
            ref={video2Ref}
            src="/images/backgrounds/envelope-open.mp4"
            className="absolute inset-0 h-full w-full object-cover object-center opacity-0"
            playsInline
            muted
            preload="auto"
            onEnded={handleVideo2End}
            onError={unlockScroll}
          />

          {/* Couple Details */}
          <div
            ref={detailsRef}
            className="pointer-events-none absolute inset-0 z-40 flex translate-y-[3%] flex-col items-center justify-center px-5 text-center text-[#4f6378] opacity-0"
          >
            {/* Wedding Message */}
            <p
              className={`${scriptFont.className} text-[clamp(22px,7vw,34px)] leading-none text-[#5d7084]`}
            >
              We are getting married
            </p>

            {/* Couple Names */}
            <div className={`${serifFont.className} mt-5`}>
              <h1 className="text-[clamp(44px,14vw,76px)] font-light leading-[0.95] tracking-tight">
                William
              </h1>

              <p className="my-2 text-[13px] font-medium tracking-[3px] text-[#6b7c8f]">
                AND
              </p>

              <h1 className="text-[clamp(44px,14vw,76px)] font-light leading-[0.95] tracking-tight">
                Olivia
              </h1>
            </div>

            {/* Wedding Date */}
            <p
              className={`${serifFont.className} mt-8 text-[clamp(20px,6vw,28px)] font-light`}
            >
              December 20, 2026
            </p>

            {/* Venue */}
            <p
              className={`${serifFont.className} mt-4 text-[11px] font-medium uppercase leading-relaxed tracking-[3px] text-[#6b7c8f]`}
            >
              Your Venue Name
              <br />
              City, Country
            </p>
          </div>

          {/* Tap to Open */}
          {stage === "idle" && (
            <p
              ref={hintRef}
              className="pointer-events-none absolute bottom-8 left-0 z-50 w-full text-center text-xs tracking-[4px] text-[#8d7861]"
            >
              TAP TO OPEN
            </p>
          )}

          {/* Scroll Down Arrow */}
          <a
            ref={arrowRef}
            href="#invitation-content"
            onClick={scrollToInvitation}
            className="absolute bottom-7 left-1/2 z-50 -translate-x-1/2 text-[#4f6378] opacity-0"
            aria-label="Scroll to invitation"
          >
            <span className="text-3xl">⌄</span>
          </a>
        </section>
      </div>

      {/* Remaining Invitation Sections */}
      <div id="invitation-content" className="mx-auto w-full max-w-[474px]">
        <ScrollReveal>{children}</ScrollReveal>
      </div>
    </main>
  );
}