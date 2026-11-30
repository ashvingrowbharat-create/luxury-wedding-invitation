
const photos = [
  {
    src: "https://maison-des-cygnes-template.thedigitalyes.com/assets/couple-3414049-CNPh8G4r.jpg",
    title: "Our Beginning",
  },
  {
    src: "https://maison-des-cygnes-template.thedigitalyes.com/assets/couple-3534500-seB219EH.jpg",
    title: "Beautiful Moments",
  },
  {
    src: "https://maison-des-cygnes-template.thedigitalyes.com/assets/couple-6507772-CypySzNU.jpg",
    title: "Together Forever",
  },
  {
    src: "https://maison-des-cygnes-template.thedigitalyes.com/assets/couple-3414048-CEYaXmWm.jpg",
    title: "A Love Story",
  },
];

export default function Gallery() {
  return (
    <section className="bg-[#e8f0f4] px-5 py-20 text-center">

      <p className="text-xs tracking-[5px] text-[#a88b68]">
        CAPTURED MOMENTS
      </p>

      <h2 className="mt-5 font-serif text-4xl italic text-[#344b60]">
        Our Gallery
      </h2>

      <p className="mx-auto mt-5 max-w-xs text-sm leading-7 text-[#8d7861]">
        A collection of moments, memories and the beginning
        of our forever.
      </p>

      {/* Photos */}
      <div className="mx-auto mt-12 grid max-w-md grid-cols-2 gap-3">

        {photos.map((photo, index) => (
          <div
            key={photo.title}
            className="overflow-hidden bg-white p-2 shadow-sm"
          >
            <img
              src={photo.src}
              alt={photo.title}
              className="aspect-[3/4] w-full object-cover"
            />

            <p className="py-3 font-serif text-sm italic text-[#344b60]">
              {photo.title}
            </p>
          </div>
        ))}

      </div>

      <div className="mt-12 text-3xl text-[#c3a77e]">❀</div>

    </section>
  );
}
