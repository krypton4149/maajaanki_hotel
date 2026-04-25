import Link from "next/link";

/**
 * Brochure: point `href` at a PDF in `/public` when available, e.g. `/Maa-Jaanki-brochure.pdf`.
 * Until then, contact is the natural place to request one.
 */
const BROCHURE_HREF = "/contact";

export function GalleryPlanEventCta() {
  return (
    <section
      className="bg-[#fdf8f5] px-5 pb-16 pt-4 sm:px-8 sm:pb-20 sm:pt-6 lg:px-10 lg:pb-24 lg:pt-8"
      aria-labelledby="gallery-plan-heading"
    >
      <div className="mx-auto w-full max-w-6xl xl:max-w-7xl">
        <div className="rounded-2xl bg-[#1c1917] px-6 py-12 text-center shadow-[0_24px_60px_-28px_rgba(0,0,0,0.35)] ring-1 ring-white/5 sm:px-12 sm:py-14 lg:px-16 lg:py-16">
          <h2
            id="gallery-plan-heading"
            className="font-serif text-2xl font-semibold leading-snug tracking-tight text-[#d4bc7a] sm:text-3xl lg:text-[2rem]"
          >
            Plan Your Perfect Event
          </h2>
          <p className="mx-auto mt-4 max-w-3xl font-sans text-sm leading-relaxed text-white/88 sm:mt-5 sm:text-base lg:text-[1.0625rem]">
            Experience our hospitality firsthand. Book a guided tour of our
            venue and let us help you create unforgettable memories.
          </p>
          <div className="mt-10 flex flex-col items-stretch gap-4 sm:mt-12 sm:flex-row sm:items-center sm:justify-center sm:gap-5">
            <Link
              href="/contact"
              className="inline-flex items-center justify-center rounded-lg bg-[#6b5535] px-8 py-3.5 font-sans text-sm font-semibold text-white shadow-sm transition-colors hover:bg-[#5a472c] sm:min-w-[11.5rem] sm:text-[0.9375rem]"
            >
              Schedule a Tour
            </Link>
            <Link
              href={BROCHURE_HREF}
              className="inline-flex items-center justify-center rounded-lg border-2 border-[#c9a962] bg-transparent px-8 py-3.5 font-sans text-sm font-semibold text-[#d4bc7a] transition-colors hover:bg-[#c9a962]/10 sm:min-w-[11.5rem] sm:text-[0.9375rem]"
            >
              Download Brochure
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
