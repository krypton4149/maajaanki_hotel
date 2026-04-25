"use client";

import Image from "next/image";
import { useMemo, useState } from "react";

const galleryFilters = [
  { id: "all", label: "All Collections" },
  { id: "rooms", label: "Rooms" },
  { id: "banquet", label: "Banquet Hall" },
  { id: "decoration", label: "Decoration" },
  { id: "dining", label: "Dining" },
] as const;

type GalleryFilterId = (typeof galleryFilters)[number]["id"];

type GalleryImage = { src: string; alt: string };

const roomGalleryImages: GalleryImage[] = [
  {
    src: "/images/Deluxe.png",
    alt: "Deluxe room with sage green headboard, seating area, and large window",
  },
  {
    src: "/images/Standard.png",
    alt: "Standard guest room with comfortable bed and warm lighting",
  },
  {
    src: "/images/Room1.png",
    alt: "Guest room interior with comfortable bed and warm lighting",
  },
  {
    src: "/images/Room2.png",
    alt: "Hotel room with refined décor and seating area",
  },
  {
    src: "/images/Room3.png",
    alt: "Guest suite with thoughtful layout and amenities",
  },
  {
    src: "/images/Room4.png",
    alt: "Bright guest room with modern furnishings",
  },
  {
    src: "/images/Room5.png",
    alt: "Spacious room designed for rest and relaxation",
  },
];

const banquetGalleryImages: GalleryImage[] = [
  {
    src: "/images/Grand2.png",
    alt: "Grand ballroom with crystal chandeliers and polished floor",
  },
  {
    src: "/images/Grand3.png",
    alt: "Banquet hall with elegant décor, stage, and guest seating",
  },
  {
    src: "/images/Hall1.png",
    alt: "Banquet hall interior with spacious layout and elegant lighting",
  },
  {
    src: "/images/Hall2.png",
    alt: "Grand hall prepared for receptions and celebrations",
  },
];

const decorationGalleryImages: GalleryImage[] = [
  {
    src: "/images/Banquet1.png",
    alt: "Grand banquet hall with chandeliers, drapery, and polished marble floor",
  },
  {
    src: "/images/Banquet.png",
    alt: "Banquet hall set for a celebration with elegant lighting and décor",
  },
  {
    src: "/images/Event.png",
    alt: "Event stage with floral arch, warm lighting, and refined styling",
  },
  {
    src: "/images/Grand1.png",
    alt: "Ornate decorated stage with florals, drapery, and ceremonial seating",
  },
  {
    src: "/images/Hero-venue1.png",
    alt: "Hotel venue interior showcasing premium finishes and ambience",
  },
  {
    src: "/images/Hero-venue2.png",
    alt: "Sophisticated lobby and reception area with warm accent lighting",
  },
  {
    src: "/images/Venue3.png",
    alt: "Elegant venue space with architectural details and soft lighting",
  },
  {
    src: "/images/Venue1.png",
    alt: "Hotel Jaanki Mahal exterior entrance with floral and lighting décor",
  },
];

/** Files in repo: `Dinne1.png` … `Dinne3.png` */
const diningGalleryImages: GalleryImage[] = [
  {
    src: "/images/Dinne1.png",
    alt: "Dining experience — curated dishes and elegant presentation",
  },
  {
    src: "/images/Dinne2.png",
    alt: "Restaurant and dining setting with refined table service",
  },
  {
    src: "/images/Dinne3.png",
    alt: "Gourmet dining selection at Maa Jaanki",
  },
];

/** Curated mix: last 2 Decoration, last 1 Dining, first 2 Rooms, last 1 Banquet */
const allCollectionsImages: GalleryImage[] = [
  ...decorationGalleryImages.slice(-2),
  ...diningGalleryImages.slice(-1),
  ...roomGalleryImages.slice(0, 2),
  ...banquetGalleryImages.slice(-1),
];

const imagesByFilter: Record<GalleryFilterId, GalleryImage[]> = {
  all: allCollectionsImages,
  rooms: roomGalleryImages,
  banquet: banquetGalleryImages,
  decoration: decorationGalleryImages,
  dining: diningGalleryImages,
};

export function GallerySectionIntro() {
  const [activeId, setActiveId] = useState<GalleryFilterId>("all");

  const visibleImages = useMemo(
    () => imagesByFilter[activeId],
    [activeId],
  );

  return (
    <section
      className="bg-[#fdf8f5] px-5 pb-12 pt-16 text-center sm:px-8 sm:pb-14 sm:pt-20 lg:px-10 lg:pb-16 lg:pt-24"
      aria-labelledby="gallery-intro-heading"
    >
      <div className="mx-auto max-w-3xl">
        <p className="font-sans text-[0.6875rem] font-semibold uppercase tracking-[0.28em] text-primary-700 sm:text-xs">
          A visual journey
        </p>
        <h1
          id="gallery-intro-heading"
          className="mt-4 font-serif text-3xl font-bold leading-tight tracking-tight text-neutral-900 sm:text-4xl lg:text-[2.5rem] lg:leading-snug"
        >
          Capturing Timeless Elegance
        </h1>
        <p className="mx-auto mt-5 max-w-2xl font-sans text-sm leading-relaxed text-neutral-600 sm:mt-6 sm:text-[0.9375rem]">
          Step into the world of Maa Jaanki, where heritage meets modern luxury.
          Explore our curated spaces designed for comfort and celebration.
        </p>

        <div
          className="mt-10 flex flex-wrap items-center justify-center gap-2.5 sm:mt-12 sm:gap-3"
          role="group"
          aria-label="Gallery categories"
        >
          {galleryFilters.map(({ id, label }) => {
            const isActive = activeId === id;
            return (
              <button
                key={id}
                type="button"
                aria-pressed={isActive}
                onClick={() => setActiveId(id)}
                className={
                  isActive
                    ? "rounded-full bg-[#5c4d38] px-4 py-2.5 font-sans text-[0.6875rem] font-semibold uppercase tracking-[0.12em] text-white shadow-md ring-2 ring-blue-600 ring-offset-2 ring-offset-[#fdf8f5] transition-shadow sm:px-5 sm:text-xs"
                    : "rounded-full bg-[#f2ede9] px-4 py-2.5 font-sans text-[0.6875rem] font-semibold uppercase tracking-[0.12em] text-neutral-900 transition-colors hover:bg-[#e8e1da] sm:px-5 sm:text-xs"
                }
              >
                {label}
              </button>
            );
          })}
        </div>
      </div>

      <div className="mx-auto mt-12 max-w-6xl sm:mt-14" aria-live="polite">
        {visibleImages.length > 0 ? (
          <ul className="grid grid-cols-1 gap-6 sm:grid-cols-2 sm:gap-7 lg:grid-cols-3 lg:gap-8">
            {visibleImages.map(({ src, alt }) => (
              <li key={src} className="text-left">
                <figure className="overflow-hidden rounded-2xl bg-neutral-200/60 shadow-sm ring-1 ring-black/[0.04]">
                  <div className="relative aspect-[4/3] w-full">
                    <Image
                      src={src}
                      alt={alt}
                      fill
                      className="object-cover"
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    />
                  </div>
                </figure>
              </li>
            ))}
          </ul>
        ) : (
          <p className="mx-auto max-w-md font-sans text-sm text-neutral-500">
            More photography for this collection is coming soon.
          </p>
        )}
      </div>
    </section>
  );
}
