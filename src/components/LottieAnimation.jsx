
"use client";

import { Lottie } from "lottie-react";

export default function LottieAnimation() {
  return (
    <div className="w-28 mx-auto">
      <Lottie
        src="/animations/weddingfloral.json"
        autoplay
        loop
      />
    </div>
  );
}
