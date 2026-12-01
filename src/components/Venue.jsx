import { Cormorant_Garamond, Pinyon_Script } from "next/font/google";

const titleFont = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400"],
});
const scriptFont = Pinyon_Script({ subsets: ["latin"], weight: "400" });

// Title curtain ni andar kya thi chalu thay (container width ni %)
const TOP_SPACE = 24;

const TOP_IMG = "/images/gallery/venue-1.png";
const BOTTOM_IMG = "/images/gallery/venue-2.png";

export default function Venue() {
  const venueName = "The Royal Palace";
  const place = "Jaipur, Rajasthan";
  const address = "Royal Palace Garden, Jaipur, Rajasthan";

  const mapLink = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    address
  )}`;

  return (
    <section className="bg-[#fbede0] py-10">
      <div className="mx-auto max-w-[480px] [container-type:inline-size]">
        {/* Top part: background column + content, banne ek j cell ma */}
        <div className="grid grid-cols-1">
          {/* Background: curtain image + stretched pillar */}
          <div
            aria-hidden="true"
            className="pointer-events-none col-start-1 row-start-1 flex select-none flex-col"
          >
            <img src={TOP_IMG} alt="" className="block w-full" />

            {/* Pillar: image ni last row ne stretch karyu chhe */}
            <div className="relative -mt-px flex-1">
              <img
                src={TOP_IMG}
                alt=""
                className="absolute inset-0 h-full w-full [object-fit:fill] [object-view-box:inset(99.6%_0_0_0)]"
              />
            </div>
          </div>

          {/* Content */}
          <div
            className="relative z-10 col-start-1 row-start-1 px-[17cqw] pb-[8cqw] text-center"
            style={{ paddingTop: `${TOP_SPACE}cqw` }}
          >
            <h2
              className={`${titleFont.className} text-[clamp(44px,14cqw,64px)] font-light leading-none tracking-tight text-[#344b60]`}
            >
              The Venue
            </h2>

            <p
              className={`${scriptFont.className} mt-2 text-[clamp(26px,8cqw,36px)] leading-none text-[#a88b68]`}
            >
              {venueName}
            </p>

            <p className="mt-7 text-[13px] leading-[1.9] text-[#4f6378]">
              Surrounded by a magnificent park, the palace brings together
              historic grandeur and the beauty of nature. Its graceful
              architecture, ornate interiors and peaceful gardens create a
              romantic setting for a celebration filled with love and meaning.
            </p>

            <p
              className={`${scriptFont.className} mt-9 text-[clamp(20px,6cqw,26px)] leading-none text-[#6b7c8f]`}
            >
              {place}
            </p>

            <p className="mt-4 text-[13px] leading-[1.9] text-[#6b7c8f]">
              Our wedding day will begin with a ceremony in the gardens,
              followed by welcome drinks and an evening of dinner and dancing
              inside the palace. We cannot wait to share this special place
              with you and fill it with laughter, heartfelt moments and
              memories we will cherish forever.
            </p>

            <a
              href={mapLink}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-8 inline-flex items-center justify-center border border-[#c5ad8c] bg-[#344b60] px-7 py-3 text-[10px] tracking-[3px] text-white transition hover:bg-[#49647a]"
            >
              VIEW ON GOOGLE MAPS ↗
            </a>
          </div>
        </div>

        {/* Bottom image: palace + swans */}
        <img
          src={BOTTOM_IMG}
          alt=""
          aria-hidden="true"
          className="pointer-events-none -mt-px block w-full select-none"
        />
      </div>
    </section>
  );
}