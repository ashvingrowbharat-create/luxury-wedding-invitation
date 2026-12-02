"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const events = [
  {
    name: "Haldi Ceremony",
    date: "19 December 2026",
    time: "10:00 AM",
    icon: "☀",
    description: "A beautiful morning filled with turmeric, blessings and laughter.",
    color: "#f5e8c8",
    location: "Royal Palace Garden, Jaipur, Rajasthan", // potano address lakho
  },
  {
    name: "Mehndi Ceremony",
    date: "19 December 2026",
    time: "4:00 PM",
    icon: "❀",
    description: "An afternoon of intricate mehndi, music and joyful moments.",
    color: "#e8eee0",
    location: "Royal Palace Garden, Jaipur, Rajasthan",
  },
  {
    name: "Sangeet Night",
    date: "19 December 2026",
    time: "7:00 PM",
    icon: "♫",
    description: "An evening of dance, music and unforgettable celebrations.",
    color: "#e6dff0",
    location: "Royal Palace Garden, Jaipur, Rajasthan",
  },
  {
    name: "Wedding Ceremony",
    date: "20 December 2026",
    time: "4:00 PM",
    icon: "♡",
    description: "Join us as we begin our forever together.",
    color: "#dceaf1",
    location: "Royal Palace Garden, Jaipur, Rajasthan",
  },
];

const REVEAL_Y = 20; // details ketla px niche thi upar aave
const REVEAL_DURATION = 0.9; // darek item ni animation duration
const REVEAL_STAGGER = 0.15; // ek pachhi ek vache gap (sec)
const TRIGGER_START = "top 80%"; // card no top screen na 80% par aave tyare chalu

// Google Maps link banavo (address thi)
function getMapLink(location) {
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    location
  )}`;
}

export default function WeddingEvents() {
  const sectionRef = useRef(null);

  useEffect(() => {
    // Jena phone ma "reduce motion" on hoy temne animation nahi
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = gsap.context(() => {
      const cards = gsap.utils.toArray(".event-card");

      cards.forEach((card) => {
        // Aa card ni andar na badha [data-reveal] elements
        const items = card.querySelectorAll("[data-reveal]");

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
              trigger: card,
              start: TRIGGER_START,
              once: true,
            },
          }
        );
      });
    }, sectionRef);

    // Cleanup
    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="bg-[#e8f0f4] px-5 py-24 text-center"
    >
      <p className="text-xs tracking-[5px] text-[#a88b68]">
        CELEBRATE WITH US
      </p>

      <h2 className="mt-5 font-serif text-4xl italic text-[#344b60]">
        Wedding Events
      </h2>

      <p className="mx-auto mt-4 max-w-xs text-sm leading-7 text-[#8d7861]">
        Every moment is special. We would love to have you
        with us throughout our celebrations.
      </p>

      {/* Event Cards */}
      <div className="mx-auto mt-12 flex max-w-md flex-col gap-6">
        {events.map((event, index) => (
          <div
            key={event.name}
            className="event-card relative overflow-hidden border border-[#e5d8c5] bg-[#fffaf2] px-6 py-9 shadow-sm transition duration-300 hover:shadow-md"
          >
            {/* Decorative Icon */}
            <div
              data-reveal
              className="mx-auto flex h-14 w-14 items-center justify-center rounded-full text-2xl text-[#9b8061]"
              style={{ backgroundColor: event.color }}
            >
              {event.icon}
            </div>

            <p
              data-reveal
              className="mt-5 text-[10px] tracking-[4px] text-[#b39772]"
            >
              EVENT {String(index + 1).padStart(2, "0")}
            </p>

            <h3
              data-reveal
              className="mt-3 font-serif text-3xl italic text-[#344b60]"
            >
              {event.name}
            </h3>

            <div
              data-reveal
              className="mx-auto my-5 h-px w-16 bg-[#c5ad8c]"
            ></div>

            <p data-reveal className="text-sm text-[#9b8061]">
              {event.date}
            </p>

            <p
              data-reveal
              className="mt-2 font-serif text-xl text-[#344b60]"
            >
              {event.time}
            </p>

            <p
              data-reveal
              className="mx-auto mt-5 max-w-xs text-sm leading-7 text-[#8d7861]"
            >
              {event.description}
            </p>

            {/* Location Button */}
            <a
              data-reveal
              href={getMapLink(event.location)}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex items-center justify-center border border-[#c5ad8c] bg-[#344b60] px-6 py-3 text-[10px] tracking-[3px] text-white transition hover:bg-[#49647a]"
            >
              VIEW LOCATION ↗
            </a>
          </div>
        ))}
      </div>

      <div className="mt-12 font-serif text-3xl text-[#c3a77e]">❀</div>
    </section>
  );
}