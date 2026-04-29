import Image from "next/image";
import Link from "next/link";
import { BanquetVirtualTourButton } from "@/components/BanquetVirtualTourButton";

/** Hero — `public/images/Banquet.png` */
const BANQUET_HERO_IMAGE = "/images/Banquet1.png";

function IconHeart({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinejoin="round"
      aria-hidden
    >
      <path d="M12 21s-8-4.5-8-11a5.5 5.5 0 019.9-3.3A5.5 5.5 0 0120 10c0 6.5-8 11-8 11z" />
    </svg>
  );
}

function IconSparkles({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      <path d="M9.5 2.5l.9 3.6 3.6.9-3.6.9-.9 3.6-.9-3.6-3.6-.9 3.6-.9.9-3.6zM17.5 13.5l.4 1.6 1.6.4-1.6.4-.4 1.6-.4-1.6-1.6-.4 1.6-.4.4-1.6zM5 11l.6 2.4 2.4.6-2.4.6-.6 2.4-.6-2.4-2.4-.6 2.4-.6.6-2.4z" />
    </svg>
  );
}

function IconBriefcase({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      aria-hidden
    >
      <rect x="3" y="8" width="18" height="13" rx="2" />
      <path d="M8 8V6a2 2 0 012-2h4a2 2 0 012 2v2M3 13h18" />
    </svg>
  );
}

function IconPhone({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07 19.5 19.5 0 01-6-6 19.79 19.79 0 01-3.07-8.67A2 2 0 014.11 2h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z" />
    </svg>
  );
}

function IconCalendar({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      <rect x="3" y="5" width="18" height="16" rx="2" />
      <path d="M16 3v4M8 3v4M3 11h18" />
    </svg>
  );
}

const banquetHighlights = [
  { value: "500+", label: "Guest Capacity" },
  { value: "Premium", label: "Catering & Decor" },
  { value: "8,000", label: "Square Feet" },
] as const;

const unforgettableMoments = [
  {
    src: "/images/Grand2.png",
    alt: "Grand ballroom with tiered crystal chandeliers and polished floor",
    title: "Stunning Ceiling Design",
    description:
      "Dramatic lighting and refined architecture create an unforgettable backdrop for your celebration.",
  },
  {
    src: "/images/Grand3.png",
    alt: "Banquet hall with elegant décor, stage, and guest seating",
    title: "The Grand Setting",
    description:
      "Spacious layouts and premium finishes designed for receptions, ceremonies, and gala evenings.",
  },
] as const;

const precisionEvents = [
  {
    Icon: IconHeart,
    title: "Royal Weddings",
    description:
      "From intimate ceremonies to grand celebrations of 500+, we bring your dream wedding to life.",
  },
  {
    Icon: IconSparkles,
    title: "Engagements",
    description:
      "Elegant setups for rings and promises, ensuring a sophisticated start to your journey together.",
  },
  {
    Icon: IconBriefcase,
    title: "Corporate Events",
    description:
      "Professional ambiance paired with high-end hospitality for gala dinners, launches, and seminars.",
  },
] as const;

export default function BanquetHallPage() {
  return (
    <>
    <section
      className="relative flex min-h-[82dvh] w-full flex-col items-center justify-center px-5 py-12 text-center sm:min-h-[88dvh] sm:px-8 sm:py-16 md:min-h-[min(92dvh,calc(100dvh-5rem))]"
      aria-labelledby="banquet-hero-heading"
    >
      <Image
        src={BANQUET_HERO_IMAGE}
        alt="Grand banquet hall with floral arch, chandeliers, and golden drapery"
        fill
        priority
        quality={95}
        sizes="100vw"
        className="object-cover object-center"
      />
      <div
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/55 via-black/45 to-black/60"
        aria-hidden
      />
      <div className="relative z-10 mx-auto flex w-full max-w-3xl flex-col items-center">
        <p className="font-sans text-[0.6875rem] font-normal uppercase tracking-[0.36em] text-white/95 sm:text-xs">
          Exquisite Grandeur
        </p>
        <h1
          id="banquet-hero-heading"
          className="mt-5 max-w-[22rem] font-serif text-[1.75rem] font-medium leading-snug tracking-tight text-white text-balance sm:max-w-2xl sm:text-3xl sm:leading-tight md:text-[2.75rem] lg:text-[3rem]"
        >
          The Grand Banquet Hall
        </h1>
        <p className="mt-6 max-w-xl font-sans text-base font-normal leading-relaxed text-white/95 md:text-lg">
          Where heritage meets contemporary luxury, creating the perfect canvas
          for your most cherished celebrations.
        </p>
        <div className="mt-10 flex w-full max-w-md flex-col items-stretch gap-4 sm:mt-12 sm:max-w-none sm:flex-row sm:justify-center sm:gap-5">
          <Link
            href="/contact"
            className="inline-flex items-center justify-center rounded-full bg-[#6b5628] px-10 py-3.5 font-sans text-sm font-semibold text-white shadow-sm transition-colors hover:bg-[#5a4822] sm:min-w-[12rem] sm:text-[0.9375rem]"
          >
            View Packages
          </Link>
          <BanquetVirtualTourButton className="inline-flex items-center justify-center rounded-full border border-white/90 bg-white/10 px-10 py-3.5 font-sans text-sm font-semibold text-white shadow-sm backdrop-blur-[6px] transition-colors hover:bg-white/20 sm:min-w-[12rem] sm:text-[0.9375rem]" />
        </div>
      </div>
    </section>

    <section
      className="bg-[#f9f1eb] px-5 py-10 sm:px-8 sm:py-12 lg:py-14"
      aria-label="Banquet hall highlights"
    >
      <div className="mx-auto grid max-w-5xl grid-cols-1 gap-8 text-center sm:grid-cols-3 sm:gap-8 lg:gap-10">
        {banquetHighlights.map(({ value, label }) => (
          <div key={label} className="flex flex-col items-center">
            <p className="font-serif text-3xl font-semibold tabular-nums tracking-tight text-[#9b7e4e] sm:text-[2rem] lg:text-[2.25rem]">
              {value}
            </p>
            <p className="mt-2 font-sans text-sm font-normal leading-snug text-[#5e5750] sm:text-[0.9375rem]">
              {label}
            </p>
          </div>
        ))}
      </div>
    </section>

    <section
      className="bg-[#faf7f2] px-5 py-16 sm:px-8 sm:py-20 lg:px-[10%] lg:py-24"
      aria-labelledby="moments-heading"
    >
      <div className="mx-auto max-w-6xl">
        <h2
          id="moments-heading"
          className="text-center font-serif text-2xl font-bold leading-tight tracking-tight text-[#2d2926] sm:text-3xl lg:text-[2.25rem]"
        >
          Designed for Unforgettable Moments
        </h2>
        <div
          className="mx-auto mt-5 h-px w-12 bg-[#b8945c] sm:mt-6 sm:w-14"
          aria-hidden
        />
        <div className="mt-12 grid grid-cols-1 gap-8 md:mt-14 md:grid-cols-2 md:gap-8 lg:gap-10">
          {unforgettableMoments.map((card) => (
            <article
              key={card.title}
              className="group relative aspect-[3/4] w-full overflow-hidden rounded-2xl shadow-[0_20px_50px_-28px_rgba(28,25,23,0.2)] ring-1 ring-black/5"
            >
              <Image
                src={card.src}
                alt={card.alt}
                fill
                sizes="(min-width: 768px) 45vw, 100vw"
                quality={95}
                className="object-cover object-center transition-transform duration-500 group-hover:scale-[1.02]"
              />
              <div
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/85 via-black/35 to-black/10"
                aria-hidden
              />
              <div className="absolute inset-x-0 bottom-0 p-6 text-left sm:p-8">
                <h3 className="font-serif text-xl font-bold leading-snug text-white sm:text-2xl">
                  {card.title}
                </h3>
                {card.description ? (
                  <p className="mt-2 max-w-md font-sans text-sm font-normal leading-relaxed text-white/92 sm:mt-3 sm:text-[0.9375rem]">
                    {card.description}
                  </p>
                ) : null}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>

    <section
      className="bg-[#faf4ed] px-5 py-16 sm:px-8 sm:py-20 lg:px-[10%] lg:py-24"
      aria-labelledby="precision-heading"
    >
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-col gap-6 sm:gap-8 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl text-left">
            <p className="font-sans text-[0.6875rem] font-semibold uppercase tracking-[0.28em] text-[#a88652] sm:text-xs">
              Versatile Venue
            </p>
            <h2
              id="precision-heading"
              className="mt-2 font-serif text-2xl font-bold leading-tight tracking-tight text-[#2d2926] sm:text-3xl lg:text-[2.25rem]"
            >
              Events Crafted with Precision
            </h2>
          </div>
          <Link
            href="/contact"
            className="inline-flex w-full shrink-0 items-center justify-center rounded-xl bg-[#c4a463] px-8 py-3.5 text-center font-sans text-sm font-semibold text-[#2d2926] shadow-sm transition-colors hover:bg-[#b89550] sm:w-auto sm:px-10 sm:text-[0.9375rem]"
          >
            Enquire for Dates
          </Link>
        </div>

        <ul className="mt-12 grid list-none grid-cols-1 gap-6 p-0 sm:mt-14 md:grid-cols-3 md:gap-6 lg:mt-16 lg:gap-8">
          {precisionEvents.map(({ Icon, title, description }) => (
            <li key={title}>
              <div className="h-full rounded-2xl bg-white p-6 shadow-[0_12px_40px_-24px_rgba(28,25,23,0.12)] ring-1 ring-neutral-200/80 sm:p-7 lg:p-8">
                <div
                  className="flex h-12 w-12 items-center justify-center rounded-full bg-[#f0e6d4] text-[#9b7e4e]"
                  aria-hidden
                >
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="mt-5 font-serif text-lg font-bold leading-snug text-[#2d2926] sm:text-xl">
                  {title}
                </h3>
                <p className="mt-2 font-sans text-sm font-normal leading-relaxed text-[#5e5750] sm:mt-3 sm:text-[0.9375rem]">
                  {description}
                </p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>

    <section
      className="bg-[#f0ebe3] px-5 pb-16 pt-10 sm:px-8 sm:pb-20 sm:pt-12 lg:px-[10%] lg:pb-28 lg:pt-14"
      aria-labelledby="banquet-story-cta-heading"
    >
      <div className="mx-auto max-w-5xl">
        <div className="rounded-2xl bg-[#1c1917] px-6 py-10 shadow-[0_24px_60px_-28px_rgba(0,0,0,0.35)] ring-1 ring-white/5 sm:px-10 sm:py-12 lg:px-14 lg:py-14">
          <div className="mx-auto max-w-2xl text-center">
            <h2
              id="banquet-story-cta-heading"
              className="font-serif text-2xl font-semibold leading-snug tracking-tight text-white sm:text-[1.75rem] lg:text-3xl"
            >
              Begin Your Story With Us
            </h2>
            <p className="mt-4 font-sans text-base font-normal leading-relaxed text-white/85 sm:mt-5 sm:text-[1.0625rem]">
              Schedule a personal tour of our facilities and let our dedicated
              event managers help you plan your perfect day.
            </p>
          </div>
          <div className="mx-auto mt-10 flex max-w-md flex-col items-stretch gap-4 sm:mt-12 sm:max-w-none sm:flex-row sm:justify-center sm:gap-5">
            <Link
              href="/contact"
              className="inline-flex items-center justify-center gap-2.5 rounded-xl bg-white px-8 py-3.5 font-sans text-sm font-semibold text-[#1c1917] shadow-sm transition-colors hover:bg-neutral-100 sm:min-w-[12rem] sm:text-[0.9375rem]"
            >
              <IconPhone className="h-[18px] w-[18px] shrink-0" />
              Contact Sales
            </Link>
            <Link
              href="/book"
              className="inline-flex items-center justify-center gap-2.5 rounded-xl border border-white/90 bg-transparent px-8 py-3.5 font-sans text-sm font-semibold text-white transition-colors hover:bg-white/10 sm:min-w-[12rem] sm:text-[0.9375rem]"
            >
              <IconCalendar className="h-[18px] w-[18px] shrink-0 text-white" />
              Check Availability
            </Link>
          </div>
        </div>
      </div>
    </section>
    </>
  );
}
