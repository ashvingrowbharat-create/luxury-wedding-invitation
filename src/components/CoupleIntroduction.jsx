
export default function CoupleIntroduction() {
  return (
    <section className="overflow-hidden bg-[#fffaf2] px-5 py-24 text-center">

      {/* Heading */}
      <p className="text-[10px] tracking-[5px] text-[#b39772]">
        THE HAPPY COUPLE
      </p>

      <h2 className="mt-5 font-serif text-4xl italic text-[#344b60]">
        Two Souls, One Heart
      </h2>

      <p className="mx-auto mt-5 max-w-xs text-sm leading-7 text-[#8d7861]">
        Two hearts, two families and one beautiful journey.
        We are delighted to share our special day with you.
      </p>

      {/* Couple Photos */}
      <div className="mx-auto mt-16 grid max-w-md grid-cols-2 items-start gap-4">

        {/* William Photo */}
        <div className="mt-8">
          <div className="rounded-t-full border border-[#d8c5a5] bg-[#f8f1e7] p-2 shadow-lg">
            <div className="overflow-hidden rounded-t-full">
              <img
                src="https://maison-des-cygnes-template.thedigitalyes.com/assets/couple-3414049-CNPh8G4r.jpg"
                alt="William wedding portrait"
                className="h-64 w-full object-cover"
              />
            </div>
          </div>

          <h3 className="mt-6 font-serif text-2xl italic text-[#344b60]">
            William
          </h3>

          <p className="mt-2 text-[9px] tracking-[3px] text-[#b39772]">
            THE GROOM
          </p>
        </div>

        {/* Olivia Photo */}
        <div>
          <div className="rounded-t-full border border-[#d8c5a5] bg-[#f8f1e7] p-2 shadow-lg">
            <div className="overflow-hidden rounded-t-full">
              <img
                src="https://maison-des-cygnes-template.thedigitalyes.com/assets/couple-3534500-seB219EH.jpg"
                alt="Olivia wedding portrait"
                className="h-64 w-full object-cover"
              />
            </div>
          </div>

          <h3 className="mt-6 font-serif text-2xl italic text-[#344b60]">
            Olivia
          </h3>

          <p className="mt-2 text-[9px] tracking-[3px] text-[#b39772]">
            THE BRIDE
          </p>
        </div>

      </div>

      {/* Decorative Ending */}
      <div className="mt-16 flex items-center justify-center gap-4">
        <div className="h-px w-12 bg-[#c5ad8c]"></div>
        <span className="font-serif text-3xl text-[#c3a77e]">♡</span>
        <div className="h-px w-12 bg-[#c5ad8c]"></div>
      </div>

    </section>
  );
}
