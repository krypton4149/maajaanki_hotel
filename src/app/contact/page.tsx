import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

const CONTACT_HERO_IMAGE = "/images/Venue1.png";
const WEDDING_CTA_BG_IMAGE = "/images/Event.png";

const PHONE_DISPLAY = "099276 66666";
const PHONE_TEL = "tel:+919927666666";
const EMAIL = "jaankimahal2@gmail.com";
const ADDRESS =
  "Etah road near tiwariya Chauraha shikohabad";
const MAPS_URL =
  "https://www.google.com/maps/search/?api=1&query=Etah+road+near+tiwariya+Chauraha+shikohabad";
const WHATSAPP_URL = "https://wa.me/916399984075";

const WEDDING_DETAILS_MAILTO = `mailto:${EMAIL}?subject=${encodeURIComponent(
  "Wedding venue details request",
)}`;

export const metadata: Metadata = {
  title: "Contact | Maa Jaanki Hotel & Marriage Home",
  description:
    "Reach Maa Jaanki Hotel & Marriage Home — reservations, weddings, and concierge support.",
};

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

function IconMail({ className }: { className?: string }) {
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
      <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
      <path d="M22 6l-10 7L2 6" />
    </svg>
  );
}

function IconMapPin({ className }: { className?: string }) {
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
      <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z" />
      <circle cx="12" cy="10" r="3" />
    </svg>
  );
}

function IconWhatsApp({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.435 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
    </svg>
  );
}

function IconBolt({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden
    >
      <path d="M13 2L3 14h7v8l11-12h-8l3-8z" />
    </svg>
  );
}

function IconArrowRight({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      <path d="M5 12h14M13 5l7 7-7 7" />
    </svg>
  );
}

export default function ContactPage() {
  return (
    <>
    <section
      className="bg-[#f7f4ef] px-5 py-14 sm:px-8 sm:py-16 lg:px-10 lg:py-20"
      aria-labelledby="contact-hero-heading"
    >
      <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-2 lg:items-center lg:gap-16 xl:max-w-7xl">
        <div className="text-left">
          <p className="font-sans text-[0.6875rem] font-semibold uppercase tracking-[0.32em] text-[#a88652] sm:text-xs">
            Experience excellence
          </p>
          <h1
            id="contact-hero-heading"
            className="mt-3 font-serif text-3xl font-bold leading-tight tracking-tight text-[#1e2d24] sm:text-4xl lg:text-[2.5rem] lg:leading-snug"
          >
            Let&apos;s Connect For Your Perfect Stay
          </h1>
          <p className="mt-5 max-w-xl font-sans text-sm leading-relaxed text-neutral-600 sm:text-[0.9375rem] lg:text-base">
            Our dedicated concierge team is ready to assist you with
            reservations, wedding planning, or any special requests. For the
            fastest response, reach out via WhatsApp.
          </p>

          <div className="mt-8 sm:mt-10">
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex w-full max-w-sm items-center justify-center gap-2.5 rounded-full bg-[#25D366] px-6 py-3.5 font-sans text-sm font-semibold text-white shadow-md transition-colors hover:bg-[#20bd5a] sm:w-auto sm:px-8 sm:text-[0.9375rem]"
            >
              <IconWhatsApp className="h-5 w-5 shrink-0" />
              Chat on WhatsApp
            </a>
            <p className="mt-2.5 font-sans text-xs text-secondary-700 sm:text-sm">
              Available 24/7 for instant support.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 border-t border-neutral-200/80 pt-10 sm:grid-cols-2 sm:gap-8">
            <div className="flex gap-3">
              <div
                className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#f0e4d4] text-[#8b7346]"
                aria-hidden
              >
                <IconPhone className="h-5 w-5" />
              </div>
              <div>
                <p className="font-sans text-[0.6875rem] font-bold uppercase tracking-[0.12em] text-neutral-500">
                  Call us
                </p>
                <Link
                  href={PHONE_TEL}
                  className="mt-1 block font-sans text-sm font-medium text-neutral-800 transition-colors hover:text-[#6b5535] sm:text-[0.9375rem]"
                >
                  {PHONE_DISPLAY}
                </Link>
              </div>
            </div>
            <div className="flex gap-3">
              <div
                className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#f0e4d4] text-[#8b7346]"
                aria-hidden
              >
                <IconMail className="h-5 w-5" />
              </div>
              <div>
                <p className="font-sans text-[0.6875rem] font-bold uppercase tracking-[0.12em] text-neutral-500">
                  Email
                </p>
                <Link
                  href={`mailto:${EMAIL}`}
                  className="mt-1 block break-words font-sans text-sm font-medium text-neutral-800 transition-colors hover:text-[#6b5535] sm:text-[0.9375rem]"
                >
                  {EMAIL}
                </Link>
              </div>
            </div>
          </div>

          <div className="mt-8 flex gap-3 rounded-xl bg-white/70 px-4 py-3 sm:mt-10 sm:px-5 sm:py-4">
            <div
              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#e8efe9] text-secondary-700"
              aria-hidden
            >
              <IconMapPin className="h-5 w-5" />
            </div>
            <div className="min-w-0">
              <p className="font-sans text-[0.6875rem] font-bold uppercase tracking-[0.12em] text-neutral-500">
                Visit us
              </p>
              <Link
                href={MAPS_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-1 block font-sans text-sm font-medium leading-relaxed text-neutral-700 underline-offset-2 transition-colors hover:text-[#6b5535] hover:underline sm:text-[0.9375rem]"
              >
                {ADDRESS}
              </Link>
            </div>
          </div>
        </div>

        <figure className="mx-auto w-full max-w-md lg:max-w-none">
          <div className="relative aspect-[4/5] overflow-hidden rounded-2xl shadow-[0_20px_50px_-28px_rgba(28,25,23,0.22)] ring-1 ring-black/[0.06] sm:aspect-[5/6] lg:aspect-[4/5]">
            <Image
              src={CONTACT_HERO_IMAGE}
              alt="Maa Jaanki Mahal hotel entrance at dusk with warm lighting and columns"
              fill
              priority
              className="object-cover object-center"
              sizes="(max-width: 1024px) 100vw, 45vw"
            />
            <figcaption className="pointer-events-none absolute inset-x-3 bottom-3 rounded-lg bg-white/88 px-3 py-2.5 text-center shadow-sm backdrop-blur-sm sm:inset-x-4 sm:bottom-4 sm:rounded-xl sm:px-4 sm:py-3">
              <span className="font-serif text-[0.6875rem] font-normal italic leading-relaxed text-neutral-600 sm:text-xs">
                &ldquo;Experience the warmth of traditional hospitality redefined
                for the modern traveler.&rdquo;
              </span>
            </figcaption>
          </div>
        </figure>
      </div>
    </section>

    <section
      className="border-t border-neutral-200/60 bg-[#f0ebe3] px-5 py-14 sm:px-8 sm:py-16 lg:px-10 lg:py-20"
      aria-labelledby="contact-inquiry-heading"
    >
      <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-2 lg:items-stretch lg:gap-12 xl:max-w-7xl">
        <div className="flex flex-col rounded-3xl bg-white p-8 shadow-[0_20px_50px_-28px_rgba(28,25,23,0.12)] ring-1 ring-black/[0.04] sm:p-10 lg:p-12">
          <h2
            id="contact-inquiry-heading"
            className="font-serif text-2xl font-bold tracking-tight text-neutral-900 sm:text-3xl"
          >
            Send an Inquiry
          </h2>
          <p className="mt-4 max-w-md font-sans text-sm font-normal leading-relaxed text-neutral-600 sm:text-[0.9375rem]">
            The fastest way to reach us is through WhatsApp. Our team is
            available 24/7 to assist with your inquiries.
          </p>
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-8 inline-flex w-full max-w-md items-center justify-center gap-2.5 rounded-full bg-gradient-to-r from-[#2dd36f] via-[#25c55f] to-[#14532d] px-8 py-4 font-sans text-sm font-medium text-white shadow-md transition-opacity hover:opacity-95 sm:text-[0.9375rem]"
          >
            <IconWhatsApp className="h-6 w-6 shrink-0 text-white" />
            Inquire via WhatsApp
          </a>
          <p className="mt-4 flex items-center justify-start gap-2 font-sans text-xs font-normal text-neutral-400 sm:text-sm">
            <IconBolt className="h-3.5 w-3.5 shrink-0 text-neutral-400" />
            Typically responds in under 5 minutes
          </p>
        </div>

        <div className="flex flex-col gap-5">
          <div className="relative flex min-h-[240px] flex-col overflow-hidden rounded-3xl bg-[#aab9ad] shadow-md ring-1 ring-black/[0.06] sm:min-h-[260px]">
            <div
              className="pointer-events-none absolute inset-0 opacity-[0.35]"
              style={{
                backgroundImage: `linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px),
                  linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px)`,
                backgroundSize: "28px 28px",
              }}
              aria-hidden
            />
            <div className="relative flex flex-1 flex-col items-center justify-center px-6 pb-20 pt-8">
              <div
                className="flex h-16 w-16 items-center justify-center rounded-full bg-[#2d2926]/90 text-white shadow-lg ring-4 ring-white/30"
                aria-hidden
              >
                <IconMapPin className="h-8 w-8" />
              </div>
              <div className="absolute bottom-14 left-1/2 w-[min(100%,18rem)] -translate-x-1/2 rounded-full bg-white/95 px-5 py-2.5 text-center shadow-md">
                <p className="font-serif text-sm font-semibold text-neutral-900 sm:text-base">
                  Maa Jaanki Hotel
                </p>
                <p className="mt-0.5 font-sans text-[0.65rem] font-normal text-neutral-600 sm:text-xs">
                  Shikohabad · Uttar Pradesh
                </p>
              </div>
            </div>
            <div className="relative z-10 bg-[#3d7a72] py-2.5 text-center">
              <p className="font-sans text-[0.65rem] font-semibold uppercase tracking-[0.2em] text-white sm:text-xs">
                Heritage hospitality
              </p>
            </div>
          </div>

          <div className="flex flex-1 flex-col rounded-3xl bg-[#4f4a40] p-8 text-white shadow-md ring-1 ring-black/10 sm:p-9">
            <h3 className="font-serif text-xl font-semibold tracking-tight text-white sm:text-2xl">
              Our Location
            </h3>
            <p className="mt-3 font-sans text-sm font-normal leading-relaxed text-white/90 sm:text-[0.9375rem]">
              {ADDRESS}. Conveniently on Etah Road at Tiwariya Chauraha,
              Shikohabad.
            </p>
            <Link
              href={MAPS_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-8 inline-flex w-fit items-center gap-2 rounded-full bg-[#9a8a72] px-5 py-2.5 font-sans text-sm font-medium text-white transition-colors hover:bg-[#8a7a66]"
            >
              Get directions
              <IconArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </div>
    </section>

    <section
      className="bg-[#dfe8e2] px-4 py-8 sm:px-6 sm:py-9 lg:px-10 lg:py-10 xl:px-12 xl:py-12"
      aria-labelledby="wedding-cta-heading"
    >
      <div className="mx-auto w-full max-w-[min(100%,88rem)] 2xl:max-w-[96rem]">
        <div className="relative overflow-hidden rounded-[2.25rem] px-5 py-10 shadow-[0_20px_50px_-28px_rgba(0,0,0,0.3)] sm:rounded-[2.5rem] sm:px-10 sm:py-12 md:px-12 md:py-14 lg:px-14">
          <Image
            src={WEDDING_CTA_BG_IMAGE}
            alt="Wedding venue with floral décor and warm lighting"
            fill
            className="scale-105 object-cover object-center blur-sm"
            sizes="(max-width: 1280px) 100vw, 72rem"
          />
          <div
            className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/55 via-black/60 to-black/65"
            aria-hidden
          />
          <div className="relative z-10 mx-auto max-w-3xl text-center">
            <h2
              id="wedding-cta-heading"
              className="font-serif text-3xl font-bold leading-tight tracking-tight text-white text-balance sm:text-4xl md:text-[2.65rem] md:leading-snug"
            >
              Your Dream Wedding
              <br />
              Awaits
            </h2>
            <p className="mx-auto mt-3 max-w-2xl font-sans text-sm font-normal leading-relaxed text-white/90 sm:mt-4 sm:text-base">
              Let us create an unforgettable celebration for your most special
              day. Request our exclusive wedding brochures and venue details
              today.
            </p>
            <div className="mx-auto mt-6 flex w-full max-w-md flex-col items-stretch gap-3 sm:mt-8 sm:max-w-none sm:flex-row sm:justify-center sm:gap-4">
              <Link
                href={WEDDING_DETAILS_MAILTO}
                className="inline-flex items-center justify-center rounded-full border border-white/35 bg-[#6b5535] px-8 py-3.5 font-sans text-sm font-semibold text-white shadow-md transition-colors hover:bg-[#5a472c] sm:min-w-[12rem] sm:text-[0.9375rem]"
              >
                Request venue details
              </Link>
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center rounded-full border border-white/85 bg-white/10 px-8 py-3.5 font-sans text-sm font-semibold text-white backdrop-blur-[6px] transition-colors hover:bg-white/15 sm:min-w-[12rem] sm:text-[0.9375rem]"
              >
                Chat with wedding expert
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
    </>
  );
}
