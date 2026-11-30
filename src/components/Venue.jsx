
export default function Venue() {
  const venueName = "The Royal Palace";
  const address = "Royal Palace Garden, Jaipur, Rajasthan";

  const mapLink = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}`;

  return (
    <section className="bg-[#fffaf2] px-5 py-24 text-center">
      <p className="text-xs tracking-[5px] text-[#a88b68]">
        WHERE TO CELEBRATE
      </p>

      <h2 className="mt-5 font-serif text-4xl italic text-[#344b60]">
        The Venue
      </h2>

      {/* Venue Illustration Placeholder */}
      <div className="mx-auto mt-10 flex h-64 max-w-md items-center justify-center border border-[#e5d8c5] bg-gradient-to-b from-[#dceaf1] via-[#f3e8d6] to-[#e9d7bd]">
        <div className="text-center">
          <div className="text-6xl text-[#9b8061]">♜</div>
          <p className="mt-4 font-serif text-xl italic text-[#344b60]">
            A Place of Beautiful Memories
          </p>
        </div>
      </div>

      <h3 className="mt-9 font-serif text-3xl text-[#344b60]">
        {venueName}
      </h3>

      <p className="mx-auto mt-4 max-w-xs text-sm leading-7 text-[#8d7861]">
        {address}
      </p>

      <p className="mt-5 font-serif text-lg italic text-[#9b8061]">
        We look forward to welcoming you.
      </p>

      <a
        href={mapLink}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-8 inline-flex items-center justify-center border border-[#c5ad8c] bg-[#344b60] px-8 py-4 text-xs tracking-[3px] text-white transition hover:bg-[#49647a]"
      >
        VIEW ON GOOGLE MAPS ↗
      </a>

      <div className="mt-10 text-3xl text-[#c3a77e]">❀</div>
    </section>
  );
}
