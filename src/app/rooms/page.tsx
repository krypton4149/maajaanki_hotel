import Image from "next/image";
import Link from "next/link";

/** Rooms hero — lobby / lounge (`public/images/Venue2.png`) */
const ROOMS_HERO_IMAGE = "/images/Venue2.png";

const DELUXE_ROOM_IMAGE = "/images/Deluxe.png";
const STANDARD_ROOM_IMAGE = "/images/Standard.png";

function IconSnowflake({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      aria-hidden
    >
      <path d="M12 3v18M5.6 7.2l12.8 9.6M5.6 16.8l12.8-9.6M18.4 12H5.6M16.2 5.6L7.8 18.4M16.2 18.4L7.8 5.6" />
    </svg>
  );
}

function IconBed({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      aria-hidden
    >
      <path d="M4 13V7a1 1 0 011-1h4M4 17v3M20 17v3M4 13h16v4H4v-4zM9 6h11v7" />
    </svg>
  );
}

function IconLightbulb({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      aria-hidden
    >
      <path d="M9 18h6M10 22h4M12 3a6 6 0 016 6c0 2.5-2 4-3 5h-6c-1-1-3-2.5-3-5a6 6 0 016-6z" />
    </svg>
  );
}

function IconBathtub({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      aria-hidden
    >
      <path d="M4 12h16v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5zM4 12V9M20 12V9M7 12V8a3 3 0 016 0v4M6 21h12" />
    </svg>
  );
}

function IconFan({ className }: { className?: string }) {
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
      <circle cx="12" cy="12" r="2.25" />
      <path d="M12 12V5M12 12l6.06 3.5M12 12l-6.06 3.5" />
    </svg>
  );
}

function IconShower({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      aria-hidden
    >
      <path d="M8 21h8M10 21v-6M14 21v-6M6 15h12M8 11l2-6h4l2 6M9 5h6" />
    </svg>
  );
}

const deluxeAmenities = [
  { icon: IconSnowflake, label: "Central AC" },
  { icon: IconBed, label: "Premium Linens" },
  { icon: IconLightbulb, label: "Mood Lighting" },
  { icon: IconBathtub, label: "En-suite Bath" },
] as const;

const standardAmenities = [
  { icon: IconFan, label: "Climate Control" },
  { icon: IconBed, label: "Clean Bedding" },
  { icon: IconLightbulb, label: "Modern Lighting" },
  { icon: IconShower, label: "Private Bath" },
] as const;

export default function RoomsPage() {
  return (
    <>
      <section className="relative flex min-h-[64dvh] w-full flex-col items-center justify-center px-5 py-12 text-center sm:min-h-[68dvh] sm:px-8 sm:py-16 md:min-h-[70dvh]">
        <Image
          src={ROOMS_HERO_IMAGE}
          alt="Lobby lounge with seating, wood panels, and marble floor"
          fill
          priority
          quality={95}
          sizes="100vw"
          className="object-cover object-center"
        />
        <div
          className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/50 via-black/40 to-black/60"
          aria-hidden
        />
        <div className="relative z-10 mx-auto flex w-full max-w-3xl flex-col items-center">
          <h1 className="max-w-[22rem] font-serif text-[1.75rem] font-bold leading-snug tracking-tight text-white text-balance sm:max-w-xl sm:text-3xl sm:leading-tight md:max-w-3xl md:text-[2.75rem] lg:text-[3rem]">
            Our Sanctuaries
          </h1>
          <p className="mt-6 max-w-xl font-sans text-base font-normal leading-relaxed text-white md:text-lg">
            Experience the perfect blend of traditional hospitality and modern
            luxury in our thoughtfully designed guest rooms.
          </p>
          <div className="mt-10 flex w-full max-w-md flex-col items-stretch gap-4 sm:mt-12 sm:max-w-none sm:flex-row sm:justify-center sm:gap-5">
            <Link
              href="/book"
              className="inline-flex items-center justify-center rounded-full bg-[#7b6a2b] px-10 py-3.5 font-sans text-sm font-semibold text-white shadow-sm transition-colors hover:bg-[#6b5c26] sm:min-w-[12rem] sm:text-[0.9375rem]"
            >
              Book Room
            </Link>
          </div>
        </div>
      </section>

      <section
        className="bg-[#fdf8f5] py-16 sm:py-20 lg:py-24"
        aria-labelledby="deluxe-room-heading"
      >
        <div className="px-5 sm:px-8 lg:px-[10%]">
          <div className="mx-auto max-w-6xl">
            <article className="flex flex-col gap-16 md:flex-row md:items-stretch md:gap-28 lg:gap-36 xl:gap-40 md:min-h-[min(28rem,70dvh)]">
              <div className="relative aspect-[16/10] w-full shrink-0 overflow-hidden rounded-2xl shadow-[0_16px_48px_-24px_rgba(28,25,23,0.22)] ring-1 ring-neutral-200/70 md:aspect-auto md:min-h-[22rem] md:min-w-0 md:flex-1 lg:min-h-[26rem]">
                <Image
                  src={DELUXE_ROOM_IMAGE}
                  alt="Deluxe room with premium bedding, wooden headboard, and large windows"
                  fill
                  sizes="(min-width: 768px) 45vw, 100vw"
                  quality={95}
                  className="object-cover object-center"
                />
              </div>

              <div className="flex w-full min-w-0 flex-1 flex-col justify-center py-1 md:py-2">
                <header>
                  <p className="font-sans text-[0.6875rem] font-semibold uppercase tracking-[0.28em] text-[#a68c6a] sm:text-xs">
                    Premium Stay
                  </p>
                  <h2
                    id="deluxe-room-heading"
                    className="mt-2 font-serif text-[1.75rem] font-bold leading-tight tracking-tight text-[#1a1a1a] sm:text-[2rem]"
                  >
                    Deluxe Room
                  </h2>
                  <p className="mt-3 max-w-md font-sans text-sm leading-relaxed text-[#555555] sm:text-[0.9375rem]">
                    Elevate your experience in our spacious Deluxe rooms,
                    featuring artisanal touches and expanded amenities for the
                    discerning traveler.
                  </p>
                </header>

                <div
                  className="my-6 h-px w-full bg-neutral-200/90"
                  role="presentation"
                />

                <ul className="grid grid-cols-2 gap-x-4 gap-y-4 font-sans text-sm text-neutral-700 sm:gap-y-4 sm:text-[0.9375rem]">
                  {deluxeAmenities.map(({ icon: Icon, label }) => (
                    <li key={label} className="flex items-center gap-2.5">
                      <span className="text-[#a68c6a]" aria-hidden>
                        <Icon className="h-[18px] w-[18px] shrink-0" />
                      </span>
                      <span>{label}</span>
                    </li>
                  ))}
                </ul>

                <div
                  className="my-6 h-px w-full bg-neutral-200/90"
                  role="presentation"
                />

                <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between sm:gap-6">
                  <div>
                    <p className="font-sans text-[0.65rem] font-semibold uppercase tracking-[0.2em] text-neutral-600 sm:text-[0.6875rem]">
                      Starting from
                    </p>
                    <p className="mt-1 font-sans text-xl font-semibold tabular-nums text-neutral-800 sm:text-2xl">
                      ₹2,499{" "}
                      <span className="text-base font-normal text-neutral-600 sm:text-lg">
                        / Night
                      </span>
                    </p>
                  </div>
                  <Link
                    href="/book"
                    className="inline-flex shrink-0 items-center justify-center rounded-xl border border-[#a68c6a] bg-transparent px-8 py-3 font-sans text-sm font-semibold text-[#a68c6a] transition-colors hover:bg-[#a68c6a]/10 sm:min-w-[10.5rem] sm:text-[0.9375rem]"
                  >
                    View Details
                  </Link>
                </div>
              </div>
            </article>
          </div>
        </div>

        <div className="mt-12 px-5 sm:mt-14 sm:px-8 lg:mt-16 lg:px-[10%]">
          <div
            className="mx-auto flex h-12 w-full max-w-6xl items-center justify-center overflow-hidden rounded-2xl bg-[#b2b9ad] sm:h-[3.25rem] lg:h-14"
            aria-hidden="true"
          >
            <svg
              viewBox="0 0 24 24"
              fill="currentColor"
              className="h-3.5 w-3.5 text-[#e5d4bc] sm:h-4 sm:w-4"
              aria-hidden
            >
              <path d="M12 2l2.76 8.26h8.9l-7.2 5.24 2.75 8.5-7.21-5.24-7.21 5.24 2.75-8.5-7.2-5.24h8.9L12 2z" />
            </svg>
          </div>
        </div>
      </section>

      <section
        className="bg-[#fdf8f5] px-5 pb-16 pt-0 sm:px-8 sm:pb-20 lg:px-[10%] lg:pb-24"
        aria-labelledby="standard-room-heading"
      >
        <div className="mx-auto max-w-6xl">
          <article className="flex flex-col gap-16 md:flex-row-reverse md:items-stretch md:gap-28 lg:gap-36 xl:gap-40 md:min-h-[min(28rem,70dvh)]">
            <div className="relative aspect-[16/10] w-full shrink-0 overflow-hidden rounded-2xl shadow-[0_16px_48px_-24px_rgba(28,25,23,0.22)] ring-1 ring-neutral-200/70 md:aspect-auto md:min-h-[22rem] md:min-w-0 md:flex-1 lg:min-h-[26rem]">
              <Image
                src={STANDARD_ROOM_IMAGE}
                alt="Standard room with white linens, wooden headboard, and warm bedside lamps"
                fill
                sizes="(min-width: 768px) 45vw, 100vw"
                quality={95}
                className="object-cover object-center"
              />
            </div>

            <div className="flex w-full min-w-0 flex-1 flex-col justify-center py-1 md:py-2">
              <header>
                <p className="font-sans text-[0.6875rem] font-semibold uppercase tracking-[0.28em] text-[#a68c6a] sm:text-xs">
                  Classic Comfort
                </p>
                <h2
                  id="standard-room-heading"
                  className="mt-2 font-serif text-[1.75rem] font-bold leading-tight tracking-tight text-[#2d2926] sm:text-[2rem]"
                >
                  Standard Room
                </h2>
                <p className="mt-3 max-w-md font-sans text-sm leading-relaxed text-[#5c534c] sm:text-[0.9375rem]">
                  Our standard rooms offer a quiet retreat with essential modern
                  comforts, perfect for short stays or wedding guests seeking
                  tranquility.
                </p>
              </header>

              <div
                className="my-6 h-px w-full bg-[#e4ddd4]"
                role="presentation"
              />

              <ul className="grid grid-cols-2 gap-x-4 gap-y-4 font-sans text-sm text-[#5c534c] sm:gap-y-4 sm:text-[0.9375rem]">
                {standardAmenities.map(({ icon: Icon, label }) => (
                  <li key={label} className="flex items-center gap-2.5">
                    <span className="text-[#8b7355]" aria-hidden>
                      <Icon className="h-[18px] w-[18px] shrink-0" />
                    </span>
                    <span>{label}</span>
                  </li>
                ))}
              </ul>

              <div
                className="my-6 h-px w-full bg-[#e4ddd4]"
                role="presentation"
              />

              <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between sm:gap-6">
                <div>
                  <p className="font-sans text-[0.65rem] font-semibold uppercase tracking-[0.2em] text-[#6b5e54] sm:text-[0.6875rem]">
                    Starting from
                  </p>
                  <p className="mt-1 font-serif text-xl font-bold tabular-nums text-[#2d2926] sm:text-2xl">
                    ₹1,999{" "}
                    <span className="font-sans text-base font-normal text-[#6b5e54] sm:text-lg">
                      / Night
                    </span>
                  </p>
                </div>
                <Link
                  href="/book"
                  className="inline-flex shrink-0 items-center justify-center rounded-xl border border-[#8b7355] bg-transparent px-8 py-3 font-sans text-sm font-semibold text-[#8b7355] transition-colors hover:bg-[#8b7355]/10 sm:min-w-[10.5rem] sm:text-[0.9375rem]"
                >
                  View Details
                </Link>
              </div>
            </div>
          </article>
        </div>
      </section>

      <section
        className="bg-[#f7f0eb] px-5 pb-16 pt-10 sm:px-8 sm:pb-20 sm:pt-12 lg:px-[10%] lg:pb-28 lg:pt-14"
        aria-labelledby="wedding-cta-heading"
      >
        <div className="mx-auto max-w-6xl">
          <div className="flex flex-col gap-8 rounded-2xl bg-white p-8 shadow-[0_20px_50px_-28px_rgba(28,25,23,0.18)] ring-1 ring-neutral-200/70 sm:gap-10 sm:p-10 lg:flex-row lg:items-center lg:justify-between lg:gap-14 lg:p-12 xl:p-14">
            <div className="min-w-0 max-w-xl lg:max-w-[30rem]">
              <h2
                id="wedding-cta-heading"
                className="font-serif text-2xl font-bold leading-tight tracking-tight text-[#1a1a1a] sm:text-[1.875rem] lg:text-[2rem]"
              >
                Planning a Wedding?
              </h2>
              <p className="mt-3 font-sans text-base font-normal leading-relaxed text-[#555555] sm:mt-4 sm:text-[1.0625rem]">
                We offer exclusive room blocks and customized packages for your
                special day. Let our team handle the hospitality while you enjoy
                the celebration.
              </p>
            </div>
            <div className="flex w-full shrink-0 flex-col gap-4 sm:w-auto sm:flex-row sm:items-center sm:justify-end sm:gap-5">
              <Link
                href="/book"
                className="inline-flex items-center justify-center rounded-xl bg-[#735a1f] px-8 py-3.5 text-center font-sans text-sm font-semibold text-white shadow-sm transition-colors hover:bg-[#5f4a19] sm:min-w-[11rem] sm:px-10 sm:text-[0.9375rem]"
              >
                Book Group Stay
              </Link>
              <Link
                href="/banquet-hall"
                className="inline-flex items-center justify-center rounded-xl border border-[#cccccc] bg-white px-8 py-3.5 text-center font-sans text-sm font-semibold text-[#1a1a1a] transition-colors hover:bg-neutral-50 sm:min-w-[11rem] sm:px-10 sm:text-[0.9375rem]"
              >
                Inquire Banquet
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
