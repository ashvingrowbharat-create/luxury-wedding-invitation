export default function Gift() {
  return (
    <section className="overflow-hidden bg-[#e8f0f4] px-5 py-20 text-center">

      <p className="text-xs tracking-[5px] text-[#a88b68]">
        A TOKEN OF LOVE
      </p>

      <h2 className="mt-5 font-serif text-4xl italic text-[#344b60]">
        Wedding Gifts
      </h2>

      <p className="mx-auto mt-5 max-w-xs text-sm leading-7 text-[#8d7861]">
        Your presence and blessings are the greatest gifts
        we could ever ask for.
      </p>

      {/* Gift Image with Text Overlay */}
      <div className="relative mx-auto mt-8 w-full max-w-[380px]">

        <img
          src="https://maison-des-cygnes-template.thedigitalyes.com/assets/marco-nenufares-local-CXRJ8xPJ.png"
          alt="Decorative wedding gift frame"
          className="w-full object-contain"
        />

        {/* Text inside the image */}
        <div className="absolute inset-0 flex flex-col items-center justify-center px-[18%] text-center">

          <h3 className="font-serif text-xl italic text-[#344b60] sm:text-2xl">
            Your Love <br />Is Our Gift
          </h3>

          <p className="mt-3 text-[10px] leading-5 text-[#8d7861] sm:text-xs sm:leading-6">
            If you wish to honor us with a gift,
            a contribution towards our new <br /> journey
            would be truly appreciated.
          </p>

        </div>

      </div>

      <div className="mt-10 text-3xl text-[#c3a77e]">♡</div>

    </section>
  );
}