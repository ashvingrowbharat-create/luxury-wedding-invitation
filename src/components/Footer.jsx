
import LottieAnimation from "../components/LottieAnimation";

export default function Footer() {
  return (
    <footer className="relative overflow-hidden bg-[#344b60] px-5 py-20 text-center">

      <div className="text-3xl text-[#c3a77e]">
        ❀
      </div>

      <p className="mt-7 text-[10px] tracking-[5px] text-[#d8c4a4]">
        WITH LOVE & GRATITUDE
      </p>

      <h2 className="mt-8 font-serif text-4xl italic leading-relaxed text-[#fffaf2]">
        Thank You
      </h2>

      <p className="mx-auto mt-6 max-w-xs text-sm leading-8 text-[#d9e1e7]">
        Thank you for being a part of our story.
        Your love, blessings and presence mean the world to us.
      </p>

      <div className="mx-auto my-10 h-px w-20 bg-[#c3a77e]"></div>

      <h3 className="font-serif text-3xl italic text-[#fffaf2]">
        William & Olivia
      </h3>

      <p className="mt-5 text-xs tracking-[4px] text-[#d8c4a4]">
        20 . 12 . 2026
      </p>

      <div className="mt-12 text-3xl text-[#c3a77e]">
        ♡
      </div>

      <p className="mt-8 text-[9px] tracking-[3px] text-white/50">
        MADE WITH LOVE
      </p>

      {/* Lottie Flower Animation */}
      <div className="mx-auto mt-8 w-28">
        <LottieAnimation />
      </div>

    </footer>
  );
}
