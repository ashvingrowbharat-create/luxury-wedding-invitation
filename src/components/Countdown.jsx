
"use client";

import { useEffect, useState } from "react";

export default function Countdown() {
  const weddingDate = new Date("2026-12-20T00:00:00").getTime();

  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });

  useEffect(() => {
    function updateCountdown() {
      const now = new Date().getTime();
      const difference = weddingDate - now;

      if (difference <= 0) {
        setTimeLeft({
          days: 0,
          hours: 0,
          minutes: 0,
          seconds: 0,
        });
        return;
      }

      setTimeLeft({
        days: Math.floor(difference / (1000 * 60 * 60 * 24)),
        hours: Math.floor(
          (difference / (1000 * 60 * 60)) % 24
        ),
        minutes: Math.floor(
          (difference / (1000 * 60)) % 60
        ),
        seconds: Math.floor(
          (difference / 1000) % 60
        ),
      });
    }

    updateCountdown();

    const timer = setInterval(updateCountdown, 1000);

    return () => clearInterval(timer);
  }, [weddingDate]);

  const items = [
    { label: "DAYS", value: timeLeft.days },
    { label: "HOURS", value: timeLeft.hours },
    { label: "MINUTES", value: timeLeft.minutes },
    { label: "SECONDS", value: timeLeft.seconds },
  ];

  return (
    <section className="bg-[#FBEDE0] px-4 py-20 text-center">

      <p className="text-xs tracking-[5px] text-[#a88b68]">
        THE CELEBRATION BEGINS IN
      </p>

      <h2 className="mt-5 font-serif text-4xl italic text-[#344b60]">
        Counting Every Moment
      </h2>

      <div className="mx-auto mt-10 grid max-w-md grid-cols-4 gap-2">

        {items.map((item) => (
          <div
            key={item.label}
            className="rounded-lg border border-[#e3d5c1] bg-[#f8f1e7] px-1 py-5"
          >
            <p className="font-serif text-2xl text-[#344b60] sm:text-3xl">
              {String(item.value).padStart(2, "0")}
            </p>

            <p className="mt-2 text-[9px] tracking-[1px] text-[#9b8061] sm:text-xs">
              {item.label}
            </p>
          </div>
        ))}

      </div>

      <p className="mt-8 font-serif text-lg italic text-[#9b8061]">
        We can't wait to celebrate with you!
      </p>

      <div className="mt-7 text-3xl text-[#b9a17e]">❀</div>

    </section>
  );
}
