"use client";

import Link from "next/link";
import { useMemo, useState } from "react";

const WHATSAPP_BASE = "https://wa.me/916399984075";

const whyWhatsApp = [
  {
    title: "Instant confirmation",
    description:
      "Get availability and next steps in real time—no waiting on email threads.",
    Icon: IconBolt,
  },
  {
    title: "Personalized chat",
    description:
      "Our concierge learns your dates, guest count, and preferences in one conversation.",
    Icon: IconChat,
  },
  {
    title: "Mobile-first",
    description:
      "Plan from your phone: share dates, voice notes, or photos of your vision anytime.",
    Icon: IconPhone,
  },
  {
    title: "Transparent planning",
    description:
      "Clear guidance on packages, holds, and timelines for rooms or celebrations.",
    Icon: IconTag,
  },
] as const;

type BookingKind = "room" | "event";

function IconBolt({ className }: { className?: string }) {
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
      <path d="M13 2L3 14h9l-1 8 10-12h-6l4-8z" />
    </svg>
  );
}

function IconChat({ className }: { className?: string }) {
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
      <path d="M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2z" />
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
      <rect x="6" y="3" width="12" height="18" rx="2" />
      <path d="M12 17h.01" />
    </svg>
  );
}

function IconTag({ className }: { className?: string }) {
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
      <path d="M12.586 2.586A2 2 0 0011.172 2H4a2 2 0 00-2 2v7.172a2 2 0 00.586 1.414l8.704 8.704a2 2 0 002.828 0l7.172-7.172a2 2 0 000-2.828l-8.704-8.704zM7.5 7.5a1.5 1.5 0 110 3 1.5 1.5 0 010-3z" />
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

function cardShellClass() {
  return "relative overflow-hidden rounded-2xl bg-white p-6 shadow-[0_20px_50px_-28px_rgba(28,25,23,0.12)] ring-1 ring-black/[0.04] sm:p-8 lg:p-9";
}

function CardDecoration() {
  return (
    <div
      className="pointer-events-none absolute -right-8 -top-12 h-40 w-40 rounded-full bg-neutral-100/90 sm:h-44 sm:w-44"
      aria-hidden
    />
  );
}

const includedItems = [
  {
    title: "Heritage cuisine",
    description: "Authentic local flavors prepared by master chefs.",
    Icon: IconUtensils,
  },
  {
    title: "High-speed connectivity",
    description: "Seamless internet throughout the property.",
    Icon: IconWifi,
  },
  {
    title: "Valet & transit",
    description: "Complimentary airport transfers and valet parking.",
    Icon: IconVan,
  },
  {
    title: "Wellness center",
    description: "Exclusive access to our pool and wellness sanctuary.",
    Icon: IconWellness,
  },
] as const;

function IconUtensils({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      <path d="m16 2 4 4" />
      <path d="m15 15 2 2" />
      <path d="m2 22 5-5" />
      <path d="M3.47 12.53 5 11" />
      <path d="m6 16 2-2" />
      <path d="m8 18 2-2" />
      <path d="m9 21 3-3" />
      <path d="m12 15 2-2" />
      <path d="m16 16 2-2" />
      <path d="m21 21 3-3" />
      <path d="m9 3 3 3" />
      <path d="M12 6 9 3" />
    </svg>
  );
}

function IconWifi({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      <path d="M5 13a10 10 0 0 1 14 0" />
      <path d="M8.5 16.5a5 5 0 0 1 7 0" />
      <path d="M2 8.82a15 15 0 0 1 20 0" />
      <path d="M12 20h.01" />
    </svg>
  );
}

function IconVan({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      <path d="M3 10h11v7H3z" />
      <path d="M14 12h3l3 3v2h-6" />
      <circle cx="7.5" cy="17.5" r="1.75" />
      <circle cx="17.5" cy="17.5" r="1.75" />
      <path d="M5 10V8a2 2 0 0 1 2-2h12v4" />
    </svg>
  );
}

function IconWellness({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      <path d="M12 16a4 4 0 1 0 0-8 4 4 0 0 0 0 8z" />
      <path d="M4 12a4 4 0 1 1 8 0 4 4 0 0 1-8 0z" />
      <path d="M12 4a4 4 0 1 1 0 8 4 4 0 0 1 0-8z" />
      <path d="M20 12a4 4 0 1 1-8 0 4 4 0 0 1 8 0z" />
    </svg>
  );
}

function BookIncludedReservations() {
  return (
    <section
      className="bg-white py-16 sm:py-20 lg:py-24"
      aria-labelledby="book-included-heading"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8 lg:px-10">
        <header className="text-center">
          <h2
            id="book-included-heading"
            className="font-serif text-2xl font-bold tracking-tight text-neutral-900 sm:text-3xl lg:text-[2rem]"
          >
            Included with every reservation
          </h2>
          <div
            className="mx-auto mt-5 h-px w-14 bg-primary-500 sm:mt-6"
            aria-hidden
          />
        </header>
        <ul className="mt-12 grid grid-cols-1 gap-10 sm:mt-14 sm:grid-cols-2 sm:gap-x-8 sm:gap-y-12 lg:mt-16 lg:grid-cols-4 lg:gap-10">
          {includedItems.map(({ title, description, Icon }) => (
            <li key={title} className="text-center">
              <div
                className="mx-auto flex h-14 w-14 items-center justify-center text-primary-600"
                aria-hidden
              >
                <Icon className="h-9 w-9" />
              </div>
              <h3 className="mt-5 font-sans text-base font-semibold text-neutral-900 sm:text-[1.0625rem]">
                {title}
              </h3>
              <p className="mx-auto mt-2 max-w-xs font-sans text-sm leading-relaxed text-neutral-600 sm:max-w-none">
                {description}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function BookConciergeExperience() {
  const [kind, setKind] = useState<BookingKind>("room");
  const [fullName, setFullName] = useState("");

  const whatsappHref = useMemo(() => {
    const name = fullName.trim() || "Guest";
    const intent =
      kind === "room"
        ? "a luxury room stay"
        : "a grand event / wedding";
    const text = `Hello Maa Jaanki team, I'm ${name} and I'm looking to book ${intent}. Please assist with the next steps.`;
    return `${WHATSAPP_BASE}?text=${encodeURIComponent(text)}`;
  }, [kind, fullName]);

  return (
    <>
    <div className="bg-[#fdf7f2] pb-16 pt-14 sm:pb-20 sm:pt-16 lg:pb-24 lg:pt-20">
      <div className="mx-auto max-w-6xl px-5 sm:px-8 lg:px-10">
        <header className="mx-auto max-w-3xl text-center">
          <p className="font-sans text-[0.6875rem] font-semibold uppercase tracking-[0.28em] text-primary-700 sm:text-xs">
            Reservations
          </p>
          <h1 className="mt-3 font-serif text-3xl font-bold leading-tight tracking-tight text-neutral-900 sm:text-4xl lg:text-[2.5rem]">
            Concierge Booking Experience
          </h1>
          <p className="mt-4 font-sans text-sm leading-relaxed text-neutral-600 sm:mt-5 sm:text-[0.9375rem]">
            Skip the forms. Connect directly with our concierge team on
            WhatsApp for a personalized, seamless booking experience tailored to
            your heritage stay or grand celebration.
          </p>
        </header>

        <div className="mt-12 grid grid-cols-1 gap-8 lg:mt-14 lg:grid-cols-2 lg:gap-10">
          <div className={`${cardShellClass()}`}>
            <CardDecoration />
            <div className="relative z-10">
              <h2 className="font-serif text-xl font-bold tracking-tight text-[#6b5535] sm:text-2xl">
                Why book via WhatsApp?
              </h2>
              <ul className="mt-8 space-y-6">
                {whyWhatsApp.map(({ title, description, Icon }) => (
                  <li key={title} className="flex gap-4">
                    <div
                      className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#f5ebe0] text-[#5c4d38]"
                      aria-hidden
                    >
                      <Icon className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="font-sans text-sm font-semibold text-neutral-900 sm:text-[0.9375rem]">
                        {title}
                      </p>
                      <p className="mt-1 font-sans text-xs font-normal leading-relaxed text-neutral-600 sm:text-sm">
                        {description}
                      </p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className={`${cardShellClass()}`}>
            <CardDecoration />
            <div className="relative z-10">
              <h2 className="font-serif text-xl font-bold tracking-tight text-neutral-900 sm:text-2xl">
                Start your inquiry
              </h2>
              <p className="mt-2 font-sans text-xs text-neutral-500 sm:text-sm">
                Enter a few details to help us prepare for our chat.
              </p>

              <fieldset className="mt-8">
                <legend className="font-sans text-[0.6875rem] font-semibold uppercase tracking-[0.14em] text-neutral-500">
                  I am looking to book…
                </legend>
                <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <label
                    className={`relative flex cursor-pointer flex-col rounded-xl border-2 px-4 py-4 transition-colors sm:min-h-[5.5rem] sm:justify-center ${
                      kind === "room"
                        ? "border-[#8b7346] bg-[#fdfaf6]"
                        : "border-transparent bg-[#fcf6f0] ring-1 ring-neutral-200/80 hover:bg-[#faf6f0]"
                    }`}
                  >
                    <input
                      type="radio"
                      name="booking-kind"
                      value="room"
                      checked={kind === "room"}
                      onChange={() => setKind("room")}
                      className="sr-only"
                    />
                    <span className="font-serif text-base font-semibold text-neutral-900">
                      A luxury room stay
                    </span>
                    {kind === "room" ? (
                      <span className="absolute right-3 top-3 flex h-2.5 w-2.5 rounded-full bg-[#8b7346] ring-2 ring-[#8b7346]/30 ring-offset-2 ring-offset-[#fdfaf6]" />
                    ) : null}
                  </label>
                  <label
                    className={`relative flex cursor-pointer flex-col rounded-xl border-2 px-4 py-4 transition-colors sm:min-h-[5.5rem] sm:justify-center ${
                      kind === "event"
                        ? "border-[#8b7346] bg-[#fdfaf6]"
                        : "border-transparent bg-[#fcf6f0] ring-1 ring-neutral-200/80 hover:bg-[#faf6f0]"
                    }`}
                  >
                    <input
                      type="radio"
                      name="booking-kind"
                      value="event"
                      checked={kind === "event"}
                      onChange={() => setKind("event")}
                      className="sr-only"
                    />
                    <span className="font-serif text-base font-semibold text-neutral-900">
                      A grand event / wedding
                    </span>
                    {kind === "event" ? (
                      <span className="absolute right-3 top-3 flex h-2.5 w-2.5 rounded-full bg-[#8b7346] ring-2 ring-[#8b7346]/30 ring-offset-2 ring-offset-[#fdfaf6]" />
                    ) : null}
                  </label>
                </div>
              </fieldset>

              <div className="mt-8">
                <label
                  htmlFor="book-full-name"
                  className="font-sans text-[0.6875rem] font-semibold uppercase tracking-[0.14em] text-neutral-500"
                >
                  Full name
                </label>
                <input
                  id="book-full-name"
                  type="text"
                  autoComplete="name"
                  placeholder="e.g., Arjun Sharma"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  className="mt-2 w-full rounded-xl border border-neutral-200/90 bg-[#fcf6f0] px-4 py-3 font-sans text-sm text-neutral-900 outline-none ring-0 transition-shadow placeholder:text-neutral-400 focus:border-[#b8945c]/60 focus:shadow-[0_0_0_3px_rgba(184,148,92,0.2)]"
                />
              </div>

              <Link
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-8 flex w-full items-center justify-center gap-2.5 rounded-xl bg-[#25D366] px-6 py-4 font-sans text-sm font-semibold text-white shadow-md transition-colors hover:bg-[#20bd5a] sm:text-[0.9375rem]"
              >
                <IconWhatsApp className="h-6 w-6 shrink-0" />
                Confirm booking via WhatsApp
              </Link>
              <p className="mt-4 text-center font-sans text-[0.625rem] font-medium uppercase leading-relaxed tracking-[0.12em] text-neutral-400 sm:text-[0.6875rem]">
                Our team typically responds instantly during business hours
              </p>
            </div>
          </div>
        </div>

        <div
          className="mx-auto mt-14 flex h-1 max-w-md overflow-hidden rounded-full sm:mt-16"
          aria-hidden
        >
          <span className="w-1/3 bg-secondary-500" />
          <span className="w-1/3 bg-primary-500" />
          <span className="w-1/3 bg-sky-400/80" />
        </div>
      </div>
    </div>
    <BookIncludedReservations />
    </>
  );
}
