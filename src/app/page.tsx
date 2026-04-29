import Image from "next/image";
import Link from "next/link";

/** Hero — `public/images/Hero-venue.png` */
const HERO_IMAGE = "/images/Hero-venue1.png";

/** Philosophy section — `public/images/Entry.png` */
const ENTRY_IMAGE = "/images/Entry1.png";

const ROOM_STANDARD_IMAGE = "/images/Standard_Room.png";
const ROOM_DELUXE_IMAGE = "/images/Deluxe_Room.png";

/** Venue collage — `public/images/Grand1.png` … `Grand3.png` */
const VENUE_IMAGE_GRAND1 = "/images/Grand1.png";
const VENUE_IMAGE_GRAND2 = "/images/Grand2.png";
const VENUE_IMAGE_GRAND3 = "/images/Grand3.png";

/** Venue experience gallery — intrinsic pixel sizes preserve natural aspect (no crop). */
const VENUE_EXPERIENCE_IMAGES = [
  {
    src: "/images/Venue1.png",
    alt: "Jaanki Mahal exterior entrance with columns and chandeliers",
    width: 1448,
    height: 1086,
  },
  {
    src: "/images/Venue2.png",
    alt: "Lobby lounge with teal seating, wood panels, and marble floor",
    width: 1670,
    height: 942,
  },
  {
    src: "/images/Venue3.png",
    alt: "Grand banquet hall with chandeliers and reflective flooring",
    width: 1448,
    height: 1086,
  },
] as const;

const CONTACT_ADDRESS = "Etah road near tiwariya Chauraha shikohabad";
const CONTACT_PHONE_DISPLAY = "099276 66666";
const CONTACT_PHONE_HREF = "tel:+919927666666";
const CONTACT_EMAIL = "jaankimahal2@gmail.com";
const MAP_DIRECTIONS_URL = "https://maps.app.goo.gl/KGc2j3tZM2swuTeZ9";

/** Works in most browsers as a simple embed without an API key */
const MAP_EMBED_SRC = `https://maps.google.com/maps?q=${encodeURIComponent(
  CONTACT_ADDRESS,
)}&z=15&output=embed`;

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

function IconLamp({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      aria-hidden
    >
      <path d="M9 18h6v3H9v-3zM12 3v2M8 15h8l-1-8H9l-1 8z" />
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

function IconVenueCapacity({ className }: { className?: string }) {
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
      <path d="M16 21v-2a4 4 0 00-4-4H6a4 4 0 00-4 4v2M9 11a4 4 0 100-8 4 4 0 000 8zM22 21v-2a4 4 0 00-3-3.87M16 3.13a4 4 0 010 7.75" />
    </svg>
  );
}

function IconVenueCelebration({ className }: { className?: string }) {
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
      <path d="M4 22h16M8 22V12l4-8 4 8v10M9 14h6M9 17h6M10 22v-4M14 22v-4" />
      <path d="M18 6l2 2M19 4l2 2M17 8l3 1" />
    </svg>
  );
}

function IconAmenityWifi({ className }: { className?: string }) {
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
      <path d="M5 12.55a11 11 0 0114.08 0" />
      <path d="M8.53 16.11a6 6 0 016.95 0" />
      <path d="M12 20h.01" />
      <path d="M1.42 9a16 16 0 0121.16 0" />
      <path d="M4.58 13.52a11 11 0 0114.84 0" />
    </svg>
  );
}

function IconAmenityParking({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      aria-hidden
    >
      <circle cx="12" cy="12" r="9.5" />
      <text
        x="12"
        y="16"
        textAnchor="middle"
        fill="currentColor"
        stroke="none"
        className="font-sans text-[11px] font-bold"
        style={{ fontSize: "11px" }}
      >
        P
      </text>
    </svg>
  );
}

function IconAmenityChair({ className }: { className?: string }) {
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
      <path d="M7 11V8a2 2 0 012-2h6a2 2 0 012 2v3" />
      <path d="M5 11h14v5a2 2 0 002 2v0" />
      <path d="M5 11a2 2 0 00-2 2v3" />
      <path d="M7 21h10" />
      <path d="M9 21v-5h6v5" />
    </svg>
  );
}

function IconAmenityDining({ className }: { className?: string }) {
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
      <path d="M8 4v17M11 4v8M14 21V10M17 21V4M11 11h6" />
    </svg>
  );
}

function IconAmenitySpeaker({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      aria-hidden
    >
      <rect x="5" y="7" width="14" height="10" rx="2" />
      <circle cx="12" cy="12" r="2.5" />
      <path d="M9 19h6" />
    </svg>
  );
}

function IconAmenityKids({ className }: { className?: string }) {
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
      <circle cx="12" cy="12" r="8" />
      <circle cx="9" cy="11" r="1" fill="currentColor" stroke="none" />
      <circle cx="15" cy="11" r="1" fill="currentColor" stroke="none" />
      <path d="M8.5 15c1.2 1.6 2.8 2.4 3.5 2.4s2.3-.8 3.5-2.4" />
    </svg>
  );
}

function IconContactPin({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden
    >
      <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5a2.5 2.5 0 110-5 2.5 2.5 0 010 5z" />
    </svg>
  );
}

function IconContactPhone({ className }: { className?: string }) {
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

function IconContactMail({ className }: { className?: string }) {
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
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="M3 7l9 6 9-6" />
    </svg>
  );
}

const worldClassAmenities = [
  { icon: IconAmenityWifi, label: "High-Speed WiFi" },
  { icon: IconAmenityParking, label: "Ample Parking" },
  { icon: IconSnowflake, label: "AC Rooms" },
  { icon: IconAmenityChair, label: "Event Setup" },
  { icon: IconAmenityDining, label: "Food Area" },
  { icon: IconAmenitySpeaker, label: "Music System" },
  {
    icon: IconAmenityKids,
    label: "Kids Play Area",
    comingSoon: true as const,
  },
] as const;

const roomCards = [
  {
    title: "Standard Room",
    image: ROOM_STANDARD_IMAGE,
    imageAlt: "Standard room with a neatly made bed and warm bedside lighting",
    href: "/book",
    amenities: [
      { icon: IconSnowflake, label: "AC" },
      { icon: IconBed, label: "Clean Beds" },
      { icon: IconLightbulb, label: "Modern Lighting" },
      { icon: IconShower, label: "Attached Bathroom" },
    ],
  },
  {
    title: "Deluxe Room",
    image: ROOM_DELUXE_IMAGE,
    imageAlt: "Deluxe room with premium bedding and large windows",
    href: "/book",
    amenities: [
      { icon: IconSnowflake, label: "Full AC" },
      { icon: IconBed, label: "Premium Bedding" },
      { icon: IconLamp, label: "Designer Lighting" },
      { icon: IconBathtub, label: "Luxury Bath" },
    ],
  },
] as const;

export default function Home() {
  return (
    <>
    <section className="relative flex min-h-[85dvh] w-full flex-col items-center justify-center px-5 py-16 text-center sm:min-h-[calc(100dvh-5rem)] sm:px-8 sm:py-20">
      <Image
        src={HERO_IMAGE}
        alt="Luxury hotel atrium with pool, lounge, and warm evening light"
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
        <p className="font-sans text-[0.6875rem] font-semibold uppercase tracking-[0.32em] text-white sm:text-xs">
          Heritage &amp; Luxury
        </p>
        <h1 className="mt-5 max-w-[22rem] font-serif text-[1.75rem] font-bold leading-snug tracking-tight text-white text-balance sm:max-w-xl sm:text-3xl sm:leading-tight md:max-w-3xl md:text-[2.75rem] lg:text-[3rem]">
          Welcome to Maa Jaanki Hotel &amp; Marriage Home
        </h1>
        <p className="mt-6 max-w-xl font-sans text-base font-normal leading-relaxed text-white md:text-lg">
          Perfect Stay &amp; Perfect Celebrations. Experience the warmth of
          tradition blended with modern sophistication.
        </p>
        <div className="mt-10 flex w-full max-w-md flex-col items-stretch gap-4 sm:mt-12 sm:max-w-none sm:flex-row sm:justify-center sm:gap-5">
          <Link
            href="/book"
            className="inline-flex items-center justify-center rounded-full bg-[#7b6a2b] px-10 py-3.5 font-sans text-sm font-semibold text-white shadow-sm transition-colors hover:bg-[#6b5c26] sm:min-w-[12rem] sm:text-[0.9375rem]"
          >
            Book Room
          </Link>
          <Link
            href="/banquet-hall"
            className="inline-flex items-center justify-center rounded-full border border-white/95 bg-[#b8996a]/25 px-10 py-3.5 font-sans text-sm font-semibold text-white shadow-sm backdrop-blur-[6px] transition-colors hover:bg-[#b8996a]/35 sm:min-w-[12rem] sm:text-[0.9375rem]"
          >
            Book Event
          </Link>
        </div>
      </div>
    </section>

    <section
      className="bg-[#fdfbf9] px-5 py-20 sm:px-8 sm:py-24 lg:px-[10%] lg:py-28"
      aria-labelledby="philosophy-heading"
    >
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 md:grid-cols-2 md:gap-14 lg:gap-16">
        <div className="text-left md:pr-6 lg:pr-10">
          <p className="font-sans text-[0.6875rem] font-semibold uppercase tracking-[0.28em] text-[#a68c6a] sm:text-xs">
            Our Philosophy
          </p>
          <h2
            id="philosophy-heading"
            className="mt-4 font-serif text-3xl font-bold leading-tight tracking-tight text-[#1a1a1a] sm:text-4xl lg:text-[2.75rem] lg:leading-[1.15]"
          >
            Elegance in Every Detail
          </h2>
          <div className="mt-6 space-y-5 font-sans text-base leading-relaxed text-[#555555] sm:text-[1.0625rem]">
            <p>
              Maa Jaanki Hotel &amp; Marriage Home is more than just a venue;
              it&apos;s a sanctuary for life&apos;s most precious moments. We
              highlight comfort, luxury, and meticulous service as the perfect
              venue for dream weddings and grand celebrations.
            </p>
            <p>
              From the subtle glow of our designer ceiling lighting to the
              pristine silence of our minimal rooms, every corner is crafted to
              provide a serene yet vibrant atmosphere for our guests.
            </p>
          </div>
        </div>
        <div className="relative mx-auto w-full max-w-lg md:max-w-none">
          <div className="relative aspect-[4/5] w-full overflow-hidden rounded-2xl shadow-lg shadow-neutral-900/10 sm:aspect-[3/4] md:aspect-[4/5]">
            <Image
              src={ENTRY_IMAGE}
              alt="Hotel entrance at night with illuminated canopy and revolving glass doors"
              fill
              sizes="(min-width: 768px) 45vw, 100vw"
              quality={95}
              className="object-cover object-center"
            />
          </div>
        </div>
      </div>
    </section>

    {/* Narrow decorative break between major sections — not full-width content */}
    <div className="bg-[#fdfbf9] py-10 sm:py-14" aria-hidden="true">
      <div className="mx-auto max-w-xs px-6 sm:max-w-md">
        <div className="flex items-center gap-3 sm:gap-4">
          <span className="h-px min-w-0 flex-1 bg-gradient-to-r from-transparent via-[#c5a059]/65 to-[#c5a059]/35" />
          <span className="flex shrink-0 items-center justify-center">
            <span className="h-[7px] w-[7px] rotate-45 border border-[#b8945c] bg-[#fdfbf9] shadow-[inset_0_0_0_1px_rgba(255,255,255,0.35)] sm:h-2 sm:w-2" />
          </span>
          <span className="h-px min-w-0 flex-1 bg-gradient-to-l from-transparent via-[#c5a059]/65 to-[#c5a059]/35" />
        </div>
      </div>
    </div>

    <section
      className="bg-[#f9f5f1] px-5 py-20 sm:px-8 sm:py-24 lg:px-[10%] lg:py-28"
      aria-labelledby="accommodation-heading"
    >
      <div className="mx-auto max-w-6xl">
        <p className="text-center font-sans text-[0.6875rem] font-semibold uppercase tracking-[0.28em] text-[#a68c6a] sm:text-xs">
          Accommodation
        </p>
        <h2
          id="accommodation-heading"
          className="mt-4 text-center font-serif text-3xl font-bold tracking-tight text-[#1a1a1a] sm:text-4xl lg:text-[2.75rem]"
        >
          Restful Sanctuaries
        </h2>

        <div className="mt-12 grid grid-cols-1 gap-8 lg:mt-14 lg:grid-cols-2 lg:gap-10">
          {roomCards.map((room) => (
            <article
              key={room.title}
              className="flex flex-col overflow-hidden rounded-2xl bg-white shadow-[0_16px_48px_-24px_rgba(28,25,23,0.25)] ring-1 ring-neutral-200/70"
            >
              <div className="relative aspect-[16/10] w-full overflow-hidden">
                <Image
                  src={room.image}
                  alt={room.imageAlt}
                  fill
                  sizes="(min-width: 1024px) 28rem, 100vw"
                  quality={95}
                  className="object-cover object-center"
                />
              </div>
              <div className="flex flex-1 flex-col px-6 pb-7 pt-6 sm:px-8 sm:pb-8 sm:pt-7">
                <h3 className="font-serif text-xl font-bold leading-snug text-[#2d2926] sm:text-[1.375rem]">
                  {room.title}
                </h3>
                <ul className="mt-5 grid grid-cols-2 gap-x-4 gap-y-3.5 font-sans text-sm text-neutral-700 sm:text-[0.9375rem]">
                  {room.amenities.map(({ icon: Icon, label }) => (
                    <li
                      key={`${room.title}-${label}`}
                      className="flex items-center gap-2.5"
                    >
                      <span className="text-[#8b7346]" aria-hidden>
                        <Icon className="h-[18px] w-[18px] shrink-0" />
                      </span>
                      <span>{label}</span>
                    </li>
                  ))}
                </ul>
                <Link
                  href={room.href}
                  className="mt-8 inline-flex w-full items-center justify-center rounded-xl border border-[#8b7346] bg-transparent py-3.5 font-sans text-sm font-semibold text-[#8b7346] transition-colors hover:bg-[#8b7346]/8 sm:text-[0.9375rem]"
                >
                  Select Room
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>

    <section
      className="bg-[#fcf9f6] px-5 py-20 sm:px-8 sm:py-24 lg:px-[10%] lg:py-28"
      aria-labelledby="venue-heading"
    >
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:gap-16 xl:gap-20">
        <div className="mx-auto w-full max-w-xl lg:mx-0 lg:max-w-none">
          <div className="grid min-h-[320px] grid-cols-2 grid-rows-2 gap-3 sm:min-h-[380px] sm:gap-4 lg:min-h-[440px] lg:gap-5">
            <div className="relative col-start-1 row-start-1 overflow-hidden rounded-2xl bg-neutral-200/40 shadow-sm">
              <Image
                src={VENUE_IMAGE_GRAND1}
                alt="Outdoor wedding mandap with draped fabrics and floral décor"
                fill
                sizes="(min-width: 1024px) 320px, 45vw"
                quality={95}
                className="object-cover object-center"
              />
            </div>
            <div className="relative col-start-1 row-start-2 overflow-hidden rounded-2xl bg-neutral-200/40 shadow-sm">
              <Image
                src={VENUE_IMAGE_GRAND2}
                alt="Grand hall interior with chandeliers and crystal décor"
                fill
                sizes="(min-width: 1024px) 320px, 45vw"
                quality={95}
                className="object-cover object-center"
              />
            </div>
            <div className="relative col-start-2 row-span-2 row-start-1 overflow-hidden rounded-2xl bg-neutral-200/40 shadow-sm">
              <Image
                src={VENUE_IMAGE_GRAND3}
                alt="Banquet hall with draped backdrop and crystal chandeliers"
                fill
                sizes="(min-width: 1024px) 340px, 45vw"
                quality={95}
                className="object-cover object-center"
              />
            </div>
          </div>
        </div>

        <div className="text-left lg:pl-4 xl:pl-8">
          <p className="font-sans text-[0.6875rem] font-semibold uppercase tracking-[0.28em] text-[#a68c6a] sm:text-xs">
            Venue &amp; Events
          </p>
          <h2
            id="venue-heading"
            className="mt-4 font-serif text-3xl font-bold leading-tight tracking-tight text-[#1a1a1a] sm:text-4xl lg:text-[2.75rem] lg:leading-[1.15]"
          >
            Grand Celebrations
          </h2>
          <p className="mt-6 font-sans text-base leading-relaxed text-[#555555] sm:text-[1.0625rem]">
            Our banquet hall is a masterpiece of design, featuring a beautifully
            decorated stage and mandap that serves as the perfect backdrop for
            your sacred vows.
          </p>
          <ul className="mt-10 space-y-7">
            <li className="flex gap-4 sm:gap-5">
              <span
                className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#d9ede4] text-[#2f6f5e] sm:h-14 sm:w-14"
                aria-hidden
              >
                <IconVenueCapacity className="h-6 w-6 sm:h-7 sm:w-7" />
              </span>
              <div>
                <p className="font-sans text-base font-bold text-[#1a1a1a] sm:text-lg">
                  Large Capacity
                </p>
                <p className="mt-1 font-sans text-sm leading-relaxed text-[#555555] sm:text-[0.9375rem]">
                  Accommodating up to 500+ guests with ease.
                </p>
              </div>
            </li>
            <li className="flex gap-4 sm:gap-5">
              <span
                className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#d9ede4] text-[#2f6f5e] sm:h-14 sm:w-14"
                aria-hidden
              >
                <IconVenueCelebration className="h-6 w-6 sm:h-7 sm:w-7" />
              </span>
              <div>
                <p className="font-sans text-base font-bold text-[#1a1a1a] sm:text-lg">
                  Diverse Events
                </p>
                <p className="mt-1 font-sans text-sm leading-relaxed text-[#555555] sm:text-[0.9375rem]">
                  Weddings, engagements, corporate parties, and more.
                </p>
              </div>
            </li>
          </ul>
        </div>
      </div>
    </section>

    <section
      className="bg-[#141414] px-5 py-20 sm:px-8 sm:py-24 lg:px-[10%] lg:py-28"
      aria-labelledby="amenities-heading"
    >
      <div className="mx-auto max-w-6xl text-center">
        <p className="font-sans text-[0.625rem] font-semibold uppercase tracking-[0.38em] text-[#c9a671] sm:text-[0.6875rem]">
          Luxury Services
        </p>
        <h2
          id="amenities-heading"
          className="mt-4 font-serif text-[1.875rem] font-bold leading-tight tracking-tight text-white sm:text-4xl lg:text-[2.75rem]"
        >
          World-Class Amenities
        </h2>

        <div className="mt-12 grid grid-cols-2 gap-4 sm:mt-14 sm:gap-5 md:grid-cols-4 lg:mt-16 lg:gap-6">
          {worldClassAmenities.map(({ icon: Icon, label, ...meta }) => {
            const comingSoon =
              "comingSoon" in meta &&
              meta.comingSoon === true;
            return (
              <div
                key={label}
                className={`relative flex flex-col items-center justify-center rounded-md border border-neutral-700/90 bg-[#141414] px-4 pb-10 pt-12 sm:px-5 sm:pb-11 sm:pt-14 ${comingSoon ? "opacity-55" : ""}`}
                {...(comingSoon
                  ? ({ "aria-label": `${label} (coming soon)` } as const)
                  : {})}
              >
                {comingSoon ? (
                  <span className="absolute right-3 top-3 rounded-full bg-[#c9a671] px-2.5 py-1 font-sans text-[0.625rem] font-bold uppercase leading-none tracking-wider text-neutral-950">
                    Coming Soon
                  </span>
                ) : null}
                <Icon
                  className="h-9 w-9 text-[#c9a671] sm:h-10 sm:w-10"
                  aria-hidden
                />
                <p className="mt-5 font-sans text-[0.9375rem] font-medium leading-snug text-white sm:text-base">
                  {label}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>

    <section
      className="bg-[#fcf9f6] px-5 py-20 sm:px-8 sm:py-24 lg:px-[10%] lg:py-28"
      aria-labelledby="venue-experience-heading"
    >
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-start sm:justify-between sm:gap-8">
          <div className="text-left">
            <p className="font-sans text-[0.6875rem] font-semibold uppercase tracking-[0.28em] text-[#b39371] sm:text-xs">
              Visual Journey
            </p>
            <h2
              id="venue-experience-heading"
              className="mt-3 max-w-xl font-serif text-[1.875rem] font-semibold leading-tight tracking-tight text-[#2d1d15] sm:text-3xl md:text-4xl lg:text-[2.65rem]"
            >
              The Venue Experience
            </h2>
          </div>
          <Link
            href="/gallery"
            className="inline-flex shrink-0 items-center gap-1.5 self-start font-sans text-sm font-medium text-[#b39371] transition-opacity hover:opacity-85 sm:pt-1 sm:text-[0.9375rem]"
          >
            View All
            <span aria-hidden className="leading-none">
              →
            </span>
          </Link>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 sm:mt-12 sm:grid-cols-3 sm:gap-6 lg:mt-14 lg:gap-8">
          {VENUE_EXPERIENCE_IMAGES.map(({ src, alt, width, height }) => (
            <div
              key={src}
              className="overflow-hidden rounded-[18px] bg-neutral-100/80 shadow-sm ring-1 ring-neutral-200/70"
            >
              <Image
                src={src}
                alt={alt}
                width={width}
                height={height}
                sizes="(min-width: 1024px) 360px, (min-width: 640px) 33vw, 100vw"
                quality={95}
                className="h-auto w-full max-w-full object-contain align-middle"
              />
            </div>
          ))}
        </div>
      </div>
    </section>

    <section
      className="bg-[#faf6f1] px-5 py-20 sm:px-8 sm:py-24 lg:px-[10%] lg:py-28"
      aria-labelledby="contact-heading"
    >
      <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-12 lg:gap-14 xl:gap-16">
        <div className="lg:col-span-5">
          <h2
            id="contact-heading"
            className="font-serif text-3xl font-bold tracking-tight text-[#2d1d15] sm:text-[2.125rem]"
          >
            Get in Touch
          </h2>

          <div className="mt-10 space-y-9">
            <div className="flex gap-4">
              <span className="mt-0.5 shrink-0 text-[#7a6348]" aria-hidden>
                <IconContactPin className="h-6 w-6 sm:h-7 sm:w-7" />
              </span>
              <div>
                <p className="font-sans text-base font-bold text-[#2d2926]">
                  Address
                </p>
                <p className="mt-2 max-w-sm font-sans text-[0.9375rem] leading-relaxed text-neutral-600">
                  {CONTACT_ADDRESS}
                </p>
              </div>
            </div>

            <div className="flex gap-4">
              <span className="mt-0.5 shrink-0 text-[#7a6348]" aria-hidden>
                <IconContactPhone className="h-6 w-6 sm:h-7 sm:w-7" />
              </span>
              <div>
                <p className="font-sans text-base font-bold text-[#2d2926]">
                  Phone
                </p>
                <a
                  href={CONTACT_PHONE_HREF}
                  className="mt-2 inline-block font-sans text-[0.9375rem] text-neutral-600 underline-offset-4 transition-colors hover:text-[#7a6348]"
                >
                  {CONTACT_PHONE_DISPLAY}
                </a>
              </div>
            </div>

            <div className="flex gap-4">
              <span className="mt-0.5 shrink-0 text-[#7a6348]" aria-hidden>
                <IconContactMail className="h-6 w-6 sm:h-7 sm:w-7" />
              </span>
              <div>
                <p className="font-sans text-base font-bold text-[#2d2926]">
                  Email
                </p>
                <a
                  href={`mailto:${CONTACT_EMAIL}`}
                  className="mt-2 inline-block font-sans text-[0.9375rem] text-neutral-600 underline-offset-4 transition-colors hover:text-[#7a6348]"
                >
                  {CONTACT_EMAIL}
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="flex min-h-0 flex-col lg:col-span-7">
          <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl bg-neutral-200 shadow-sm ring-1 ring-neutral-300/70 sm:aspect-[16/10] lg:aspect-auto lg:min-h-[380px] lg:flex-1">
            <iframe
              title="Maa Jaanki Hotel location on Google Maps"
              src={MAP_EMBED_SRC}
              className="absolute inset-0 h-full w-full border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </div>
          <p className="mt-3 text-center font-sans text-xs text-neutral-500 sm:text-left">
            <a
              href={MAP_DIRECTIONS_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#7a6348] underline underline-offset-2 transition-opacity hover:opacity-80"
            >
              Open in Google Maps
            </a>
          </p>
        </div>
      </div>
    </section>
    </>
  );
}
