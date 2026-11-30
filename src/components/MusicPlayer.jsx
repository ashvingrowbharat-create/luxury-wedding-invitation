
"use client";

import { useRef, useState } from "react";

export default function MusicPlayer() {
  const audioRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(false);

  async function toggleMusic() {
    const audio = audioRef.current;
    if (!audio) return;

    if (isPlaying) {
      audio.pause();
      setIsPlaying(false);
    } else {
      try {
        await audio.play();
        setIsPlaying(true);
      } catch (error) {
        console.error("Unable to play music:", error);
      }
    }
  }

  return (
    <>
    
    
<audio
  ref={audioRef}
  src="https://commons.wikimedia.org/wiki/Special:Redirect/file/Grieg%20Lyric%20Pieces%20Wedding.ogg"
  loop
  preload="none"
/>


      <button
        onClick={toggleMusic}
        aria-label={isPlaying ? "Pause music" : "Play music"}
        className="fixed bottom-5 right-5 z-50 flex h-14 w-14 items-center justify-center rounded-full border border-[#d6bd96] bg-[#344b60] text-2xl text-[#fffaf2] shadow-xl transition duration-300 hover:scale-110"
      >
        {isPlaying ? "Ⅱ" : "♫"}
      </button>
    </>
  );
}
