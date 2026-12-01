"use client";

import { Cormorant_Garamond } from "next/font/google";

const serifFont = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "500"],
});

export default function SaveTheDate() {
  const calendarLink =
    "https://calendar.google.com/calendar/render?action=TEMPLATE&text=William+%26+Olivia+Wedding&dates=20261220/20261221&details=Celebrate+the+wedding+of+William+and+Olivia&location=Your+Venue+Name";

  return (
    <section className="relative overflow-hidden bg-[#FBEDE0] px-5 py-12 text-center">

      {/* Top Decoration */}
      <img
        src="/images/gallery/save-date.webp"
        alt="Blue ornamental decoration"
        className="mx-auto mb-4 w-full max-w-[340px] object-contain"
      />

      {/* Save the Date Frame */}
      <div className="relative mx-auto w-full max-w-[340px]">

        <img
          src="https://maison-des-cygnes-template.thedigitalyes.com/assets/cartela-acanto-azul-vtvBPUE1.png"
          alt="Save the date decorative frame"
          className="block w-full object-contain"
        />

        {/* Text inside frame */}
        <h2
          className={`${serifFont.className} absolute inset-0 flex items-center justify-center text-[clamp(28px,8vw,38px)] font-light text-[#344b60]`}
        >
          Save the date
        </h2>

      </div>

      {/* Wedding Date */}
      <p
        className={`${serifFont.className} mt-3 text-2xl font-light text-[#8d7861]`}
      >
        December 20, 2026
      </p>

      {/* Invitation Text */}
      <p className="mx-auto mt-8 max-w-[260px] text-sm leading-relaxed text-[#77716a]">
        The countdown to our favourite
        <br />
        day has begun.
      </p>

      {/* Add to Calendar Button */}
      <a
        href={calendarLink}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-6 inline-block border border-[#c6b39c] px-7 py-3 text-[10px] tracking-[2px] text-[#8d7861] transition-colors duration-300 hover:bg-[#dce6ed]"
      >
        ADD TO CALENDAR
      </a>

    </section>
  );
}