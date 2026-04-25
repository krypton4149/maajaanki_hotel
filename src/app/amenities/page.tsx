import Image from "next/image";
import Link from "next/link";

/** Amenities hero — lobby / reception (`public/images/Hero-venue2.png`) */
const AMENITIES_HERO_IMAGE = "/images/Hero-venue2.png";

const WIFI_CARD_IMAGE = "/images/Venue2.png";
const EVENT_IMAGE = "/images/Event.png";
const FOOD1_IMAGE = "/images/Food1.png";
const FOOD2_IMAGE = "/images/Food2.png";

/** Kids Adventure Zone — blue soft-play area + children */
const KIDS_ZONE_IMAGE_PLAY = "/images/Kids-play-blue.png";
const KIDS_ZONE_IMAGE_CHILDREN = "/images/Kids-children.png";

const kidsZoneFeatures = [
  "Soft-play safety mats and cushioning",
  "Interactive digital learning walls",
  "Professional childcare supervision",
] as const;

function IconWifi({ className }: { className?: string }) {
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
      <path d="M5 9a14 14 0 0114 0M8.5 12.5a7 7 0 017 0M12 16l.01 0" />
      <circle cx="12" cy="20" r="1" fill="currentColor" stroke="none" />
    </svg>
  );
}

function IconParty({ className }: { className?: string }) {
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
      <path d="M9 11V6a1 1 0 011-1h1l2-3 2 3h1a1 1 0 011 1v5M9 11h6M8 21l1-5M16 21l-1-5M12 15v3" />
    </svg>
  );
}

function IconSnowflake({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      aria-hidden
    >
      <path d="M12 3v18M5.6 7.2l12.8 9.6M5.6 16.8l12.8-9.6M18.4 12H5.6M16.2 5.6L7.8 18.4M16.2 18.4L7.8 5.6" />
    </svg>
  );
}

function IconUtensils({ className }: { className?: string }) {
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
      <path d="M3 2v7c0 1.1.9 2 2 2h0a2 2 0 002-2V2M7 2v20M21 15V2v0a5 5 0 00-5 5v6c0 1.1.9 2 2 2h0v7" />
    </svg>
  );
}

function IconSpeaker({ className }: { className?: string }) {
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
      <path d="M12 3H5a2 2 0 00-2 2v12a2 2 0 002 2h7l8 5V3l-8 5zM14.5 9.5a2.5 2.5 0 010 5" />
    </svg>
  );
}

function IconCheckCircle({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      <circle cx="12" cy="12" r="9.25" />
      <path d="M8.25 12.25l2.25 2.25 5.25-5.5" />
    </svg>
  );
}

export default function AmenitiesPage() {
  return (
    <>
      <section
        className="relative flex min-h-[68dvh] w-full flex-col items-center justify-center overflow-hidden px-5 py-10 text-center sm:min-h-[72dvh] sm:px-8 sm:py-12 md:min-h-[min(78dvh,calc(100dvh-5.5rem))]"
        aria-labelledby="amenities-hero-heading"
      >
        <Image
          src={AMENITIES_HERO_IMAGE}
          alt="Elegant hotel lobby with warm lighting and refined wood interiors"
          fill
          priority
          quality={95}
          sizes="100vw"
          className="object-cover object-top translate-y-[5%]"
        />
        <div
          className="pointer-events-none absolute inset-0 bg-black/50"
          aria-hidden
        />
        <div className="relative z-10 mx-auto flex w-full max-w-3xl flex-col items-center">
          <p className="font-sans text-[0.6875rem] font-normal uppercase tracking-[0.28em] text-white drop-shadow-[0_1px_2px_rgba(0,0,0,0.85)] sm:text-xs">
            Refined Comfort
          </p>
          <h1
            id="amenities-hero-heading"
            className="mt-4 max-w-[22rem] font-serif text-[1.75rem] font-semibold leading-snug tracking-tight text-white text-balance drop-shadow-[0_2px_8px_rgba(0,0,0,0.55)] sm:max-w-2xl sm:text-3xl sm:leading-tight md:text-[2.75rem] lg:text-[3rem]"
          >
            World-Class Amenities
          </h1>
          <div
            className="mt-4 h-0.5 w-[3.75rem] shrink-0 bg-[#b8860b] sm:mt-5"
            aria-hidden
          />
        </div>
      </section>

      <section
        className="bg-[#faf7f2] px-5 py-14 sm:px-8 sm:py-16 lg:px-10 lg:py-20"
        aria-labelledby="amenities-bento-heading"
      >
        <div className="mx-auto max-w-6xl">
          <header className="mx-auto mb-10 max-w-2xl text-center sm:mb-12 lg:mb-14">
            <h2
              id="amenities-bento-heading"
              className="font-serif text-2xl font-semibold tracking-tight text-primary-600 sm:text-3xl lg:text-[2rem]"
            >
              Every Detail Considered
            </h2>
            <p className="mt-3 font-sans text-sm leading-relaxed text-neutral-600 sm:text-[0.9375rem]">
              From essential comforts to premium event services, we ensure your
              stay and celebrations are seamless and sophisticated.
            </p>
          </header>

          <div className="grid grid-cols-1 gap-4 sm:gap-5 lg:grid-cols-12">
            {/* Row 1 — WiFi (8) + Parking (4) */}
            <article className="flex flex-col overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-black/[0.04] lg:col-span-8 lg:min-h-[280px] lg:flex-row">
              <div className="flex flex-1 flex-col justify-center p-6 sm:p-8 lg:max-w-[48%]">
                <div
                  className="flex h-11 w-11 items-center justify-center rounded-full bg-secondary-100 text-secondary-600"
                  aria-hidden
                >
                  <IconWifi className="h-5 w-5" />
                </div>
                <h3 className="mt-4 font-serif text-xl font-semibold tracking-tight text-neutral-900 sm:text-[1.35rem]">
                  High-Speed WiFi
                </h3>
                <p className="mt-2 font-sans text-sm leading-relaxed text-neutral-600 sm:text-[0.9375rem]">
                  Reliable connectivity across rooms and halls so you can work,
                  stream, and share moments without interruption.
                </p>
              </div>
              <div className="relative min-h-[220px] flex-1 lg:min-h-0">
                <Image
                  src={WIFI_CARD_IMAGE}
                  alt="Hotel lounge seating and warm interior lighting"
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
              </div>
            </article>

            <article className="flex min-h-[260px] flex-col justify-between rounded-2xl bg-[#4f4a40] p-7 text-white shadow-sm sm:p-8 lg:col-span-4">
              <div>
                <p
                  className="font-serif text-5xl font-medium leading-none text-white/90 sm:text-6xl"
                  aria-hidden
                >
                  P
                </p>
                <h3 className="mt-5 font-serif text-xl font-semibold tracking-tight sm:text-[1.35rem]">
                  Ample Parking
                </h3>
                <p className="mt-2 font-sans text-sm leading-relaxed text-white/85 sm:text-[0.9375rem]">
                  Generous on-site parking for guests and celebration arrivals,
                  with easy access to the lobby and banquet entrances.
                </p>
              </div>
              <p className="mt-6 font-sans text-[0.6875rem] font-semibold uppercase tracking-[0.2em] text-white/75">
                24/7 surveillance
              </p>
            </article>

            {/* Row 2 — Climate (4) + Event (8) */}
            <article className="relative overflow-hidden rounded-2xl bg-[#ebe4dc] p-7 shadow-sm ring-1 ring-black/[0.03] sm:p-8 lg:col-span-4">
              <IconSnowflake
                className="h-7 w-7 text-primary-800/90"
                aria-hidden
              />
              <h3 className="mt-4 font-serif text-xl font-semibold tracking-tight text-neutral-900 sm:text-[1.35rem]">
                Climate Control
              </h3>
              <p className="mt-2 max-w-sm font-sans text-sm leading-relaxed text-neutral-600 sm:text-[0.9375rem]">
                Refreshing air conditioning and adjustable comfort so every room
                feels just right, whatever the season.
              </p>
              <IconSnowflake
                className="pointer-events-none absolute -bottom-6 -right-4 h-40 w-40 text-primary-300/25 sm:h-44 sm:w-44"
                aria-hidden
              />
            </article>

            <article className="flex flex-col overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-black/[0.04] lg:col-span-8 lg:min-h-[280px] lg:flex-row">
              <div className="relative min-h-[220px] w-full lg:order-1 lg:min-h-0 lg:w-[52%]">
                <Image
                  src={EVENT_IMAGE}
                  alt="Event space with floral backdrop and warm lighting"
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
              </div>
              <div className="flex flex-1 flex-col justify-center p-6 sm:p-8 lg:order-2">
                <div
                  className="flex h-11 w-11 items-center justify-center rounded-full bg-secondary-100 text-secondary-600"
                  aria-hidden
                >
                  <IconParty className="h-5 w-5" />
                </div>
                <h3 className="mt-4 font-serif text-xl font-semibold tracking-tight text-neutral-900 sm:text-[1.35rem]">
                  Event Setup
                </h3>
                <p className="mt-2 font-sans text-sm leading-relaxed text-neutral-600 sm:text-[0.9375rem]">
                  Thoughtful layout, lighting, and flow for weddings, receptions,
                  and corporate gatherings—supported by an attentive team.
                </p>
              </div>
            </article>

            {/* Row 3 — Dining (6) + Music (6) */}
            <article className="flex flex-col overflow-hidden rounded-2xl bg-[#ebe4dc] p-7 shadow-sm ring-1 ring-black/[0.03] sm:p-8 lg:col-span-6">
              <IconUtensils
                className="h-7 w-7 text-primary-800/90"
                aria-hidden
              />
              <h3 className="mt-4 font-serif text-xl font-semibold tracking-tight text-neutral-900 sm:text-[1.35rem]">
                Gourmet Dining Area
              </h3>
              <p className="mt-2 font-sans text-sm leading-relaxed text-neutral-600 sm:text-[0.9375rem]">
                Curated menus and an elegant dining setting for memorable meals
                with family, friends, or colleagues.
              </p>
              <div className="mt-6 grid grid-cols-2 gap-3 sm:gap-4">
                <div className="relative aspect-[4/3] overflow-hidden rounded-xl">
                  <Image
                    src={FOOD1_IMAGE}
                    alt="Gourmet dishes presented in bowls"
                    fill
                    className="object-cover"
                    sizes="(max-width: 1024px) 50vw, 25vw"
                  />
                </div>
                <div className="relative aspect-[4/3] overflow-hidden rounded-xl">
                  <Image
                    src={FOOD2_IMAGE}
                    alt="Formal dining table with glassware"
                    fill
                    className="object-cover"
                    sizes="(max-width: 1024px) 50vw, 25vw"
                  />
                </div>
              </div>
            </article>

            <article className="relative overflow-hidden rounded-2xl bg-[#e3e1db] p-7 shadow-sm ring-1 ring-black/[0.03] sm:p-8 lg:col-span-6">
              <IconSpeaker
                className="h-7 w-7 text-primary-800/90"
                aria-hidden
              />
              <h3 className="mt-4 max-w-[14rem] font-serif text-xl font-semibold tracking-tight text-neutral-900 sm:max-w-none sm:text-[1.35rem]">
                Premium Music System
              </h3>
              <p className="mt-2 max-w-md font-sans text-sm leading-relaxed text-neutral-600 sm:text-[0.9375rem]">
                Clear, balanced sound for announcements, ambience, and
                celebration playlists across our venues.
              </p>
              <div
                className="pointer-events-none absolute bottom-6 right-5 flex h-28 w-28 items-end justify-center rounded-full border border-primary-400/20 bg-primary-500/[0.06] pb-3 sm:h-32 sm:w-32"
                aria-hidden
              >
                <div className="flex h-16 items-end gap-1 sm:h-[4.5rem]">
                  {[4, 7, 5, 9, 6, 11, 5, 8].map((h, i) => (
                    <span
                      key={i}
                      className="w-1 rounded-sm bg-primary-500/35"
                      style={{ height: `${h * 4}px` }}
                    />
                  ))}
                </div>
              </div>
            </article>
          </div>
        </div>
      </section>

      <section
        className="bg-[#fdf8f5] px-5 pb-16 pt-4 sm:px-8 sm:pb-20 sm:pt-6 lg:px-10 lg:pb-24"
        aria-labelledby="kids-zone-heading"
      >
        <div className="mx-auto max-w-6xl">
          <div className="overflow-hidden rounded-2xl border border-neutral-200/80 bg-[#f0f2ee] p-6 shadow-sm sm:p-8 lg:grid lg:grid-cols-2 lg:items-center lg:gap-12 lg:p-10">
            <div className="text-left">
              <h2
                id="kids-zone-heading"
                className="font-serif text-2xl font-bold tracking-tight text-secondary-800 sm:text-3xl lg:text-[2rem]"
              >
                Kids Adventure Zone
              </h2>
              <p className="mt-4 font-sans text-sm leading-relaxed text-neutral-600 sm:text-[0.9375rem]">
                We are currently crafting a magical space for our youngest guests.
                Featuring safe, interactive play structures and creative zones
                designed for endless fun while parents celebrate.
              </p>
              <ul className="mt-6 space-y-3.5" role="list">
                {kidsZoneFeatures.map((item) => (
                  <li key={item} className="flex gap-3">
                    <IconCheckCircle className="mt-0.5 h-5 w-5 shrink-0 text-primary-700" />
                    <span className="font-sans text-sm leading-snug text-neutral-700 sm:text-[0.9375rem]">
                      {item}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="relative mx-auto mt-10 min-h-[min(72vw,280px)] w-full max-w-[min(100%,380px)] sm:min-h-[300px] sm:max-w-[420px] lg:mx-0 lg:ml-auto lg:mt-0 lg:max-w-none lg:min-h-[340px]">
              <p className="absolute right-0 top-0 z-20 rounded-full bg-[#6b5535] px-3.5 py-1.5 font-sans text-[0.625rem] font-semibold uppercase tracking-[0.16em] text-white sm:text-[0.6875rem]">
                Launching Soon
              </p>

              {/* Rear — sharp play area */}
              <div className="relative left-0 top-8 aspect-square w-[76%] max-w-[280px] overflow-hidden rounded-2xl shadow-md ring-1 ring-black/5 sm:top-10 sm:w-[74%]">
                <Image
                  src={KIDS_ZONE_IMAGE_PLAY}
                  alt="Indoor soft play area with blue padded flooring and play structures"
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 70vw, 320px"
                />
              </div>

              {/* Front — blurred grayscale “teaser” */}
              <div className="absolute bottom-0 right-0 z-10 aspect-square w-[68%] max-w-[248px] overflow-hidden rounded-2xl shadow-lg ring-2 ring-[#f0f2ee] sm:w-[66%] sm:max-w-[270px]">
                <Image
                  src={KIDS_ZONE_IMAGE_CHILDREN}
                  alt="Softened preview of the children’s play space — opening soon"
                  fill
                  className="scale-110 object-cover blur-[10px] grayscale contrast-[1.05]"
                  sizes="(max-width: 1024px) 60vw, 280px"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section
        className="relative overflow-hidden py-16 sm:py-20 lg:py-24"
        aria-labelledby="amenities-cta-heading"
      >
        <div className="pointer-events-none absolute inset-0" aria-hidden>
          <Image
            src={EVENT_IMAGE}
            alt=""
            fill
            className="scale-110 object-cover object-center blur-3xl"
            sizes="100vw"
            quality={60}
          />
          <div className="absolute inset-0 bg-[#F7EFE5]/90" />
        </div>

        <div className="relative z-10 mx-auto max-w-2xl px-5 text-center sm:px-8">
          <h2
            id="amenities-cta-heading"
            className="font-serif text-2xl font-semibold leading-tight tracking-tight text-neutral-900 sm:text-3xl lg:text-[2rem]"
          >
            Experience Luxury in Every Frame
          </h2>
          <p className="mx-auto mt-4 max-w-xl font-sans text-sm leading-relaxed text-neutral-600 sm:text-[0.9375rem]">
            Whether it&apos;s a dream wedding or a peaceful getaway, our
            world-class amenities are designed to exceed expectations.
          </p>
          <div className="mt-10 flex flex-col items-stretch gap-4 sm:mt-12 sm:flex-row sm:items-center sm:justify-center sm:gap-5">
            <Link
              href="/book"
              className="inline-flex items-center justify-center rounded-lg bg-[#6b5535] px-8 py-3.5 font-sans text-xs font-semibold uppercase tracking-[0.14em] text-[#faf6f0] shadow-sm transition-colors hover:bg-[#5a472c] sm:min-w-[12.5rem] sm:text-[0.8125rem]"
            >
              Reserve a room
            </Link>
            <Link
              href="/banquet-hall"
              className="inline-flex items-center justify-center rounded-lg border-2 border-[#6b5535] bg-[#F7EFE5]/60 px-8 py-3.5 font-sans text-xs font-semibold uppercase tracking-[0.14em] text-[#6b5535] backdrop-blur-[2px] transition-colors hover:bg-[#6b5535]/10 sm:min-w-[12.5rem] sm:text-[0.8125rem]"
            >
              Plan an event
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
