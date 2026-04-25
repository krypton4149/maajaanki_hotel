import type { Metadata } from "next";
import type { ComponentType } from "react";
import Link from "next/link";

const LAST_UPDATED = "April 25, 2026";

export const metadata: Metadata = {
  title: "Terms of Service | Maa Jaanki Hotel & Marriage Home",
  description:
    "Terms governing hotel stays, event bookings, guest conduct, cancellations, and liability at Maa Jaanki Hotel & Marriage Home.",
};

const toc = [
  { href: "#hotel-stays", label: "Hotel stays" },
  { href: "#event-bookings", label: "Event bookings" },
  { href: "#guest-conduct", label: "Guest conduct" },
  { href: "#cancellations", label: "Cancellations" },
  { href: "#liability", label: "Liability & safety" },
] as const;

function IconBed({ className }: { className?: string }) {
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
      <path d="M2 4v16" />
      <path d="M2 8h18a2 2 0 0 1 2 2v10" />
      <path d="M2 17h20" />
      <path d="M6 8V6a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v2" />
    </svg>
  );
}

function IconSparkle({ className }: { className?: string }) {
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
      <path d="m9 9 5 12 1.8-5.2L21 14Z" />
      <path d="m7.2 10.2 1.4 1.4" />
      <path d="M14.5 6.5 16 8" />
      <path d="m4.9 4.9 1.4 1.4" />
      <path d="M3 11h2" />
      <path d="m19 11 2 2" />
    </svg>
  );
}

function IconScale({ className }: { className?: string }) {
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
      <path d="m16 16 3-8 3 8c-.87.65-2.05 1-3.25 1s-2.38-.35-3.25-1Z" />
      <path d="m2 16 3-8 3 8c-.87 1.13-2.54 2-4 2s-3.13-.87-4-2Z" />
      <path d="M7 21h10" />
      <path d="M12 3v18" />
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
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      <path d="M8 2v4" />
      <path d="M16 2v4" />
      <rect width="18" height="18" x="3" y="4" rx="2" />
      <path d="M3 10h18" />
      <path d="M8 14h.01" />
      <path d="M12 14h.01" />
      <path d="M16 14h.01" />
    </svg>
  );
}

function IconShield({ className }: { className?: string }) {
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
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10" />
    </svg>
  );
}

function SectionTitle({
  id,
  number,
  title,
  Icon,
}: {
  id: string;
  number: string;
  title: string;
  Icon: ComponentType<{ className?: string }>;
}) {
  return (
    <h2
      id={id}
      className="scroll-mt-28 flex items-start gap-3 border-b border-neutral-200/90 pb-4 font-serif text-xl font-bold tracking-tight text-neutral-900 sm:gap-4 sm:text-2xl"
    >
      <span
        className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary-100 text-primary-700 shadow-sm ring-1 ring-primary-200/50 sm:h-11 sm:w-11"
        aria-hidden
      >
        <Icon className="h-5 w-5 sm:h-[1.35rem] sm:w-[1.35rem]" />
      </span>
      <span className="pt-1.5 leading-snug">
        {number}. {title}
      </span>
    </h2>
  );
}

export default function TermsPage() {
  return (
    <article className="bg-[#fdf7f2] pb-20 pt-12 text-neutral-800 sm:pb-24 sm:pt-16 lg:pt-20">
      <div className="mx-auto max-w-6xl px-5 sm:px-8 lg:px-10">
        <header className="mx-auto max-w-2xl text-center">
          <p className="font-sans text-[0.6875rem] font-semibold uppercase tracking-[0.28em] text-primary-700 sm:text-xs">
            Legal framework
          </p>
          <h1 className="mt-3 font-serif text-3xl font-bold tracking-tight text-neutral-900 sm:text-4xl lg:text-[2.5rem]">
            Terms of Service
          </h1>
          <p className="mt-5 font-sans text-sm leading-relaxed text-neutral-600 sm:mt-6 sm:text-[0.9375rem]">
            Welcome to Maa Jaanki Hotel & Marriage Home. These terms govern your
            stay and the celebration of your most cherished moments within our
            sanctuary.
          </p>
        </header>

        <div className="mt-12 grid gap-10 lg:mt-16 lg:grid-cols-[minmax(0,11.5rem)_minmax(0,1fr)] lg:items-start lg:gap-14 xl:gap-20">
          <nav
            aria-label="Table of contents"
            className="rounded-2xl border border-neutral-200/80 bg-white/60 p-5 shadow-sm ring-1 ring-black/[0.03] lg:sticky lg:top-28 lg:rounded-xl lg:bg-white/50 lg:p-6"
          >
            <p className="font-sans text-[0.6875rem] font-bold uppercase tracking-[0.18em] text-neutral-700">
              Contents
            </p>
            <ul className="mt-4 space-y-2.5 border-t border-neutral-200/70 pt-4">
              {toc.map(({ href, label }) => (
                <li key={href}>
                  <a
                    href={href}
                    className="font-sans text-sm text-neutral-600 transition-colors hover:text-primary-700"
                  >
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="min-w-0 max-w-3xl space-y-10 lg:space-y-12">
            <section aria-labelledby="hotel-stays">
              <SectionTitle
                id="hotel-stays"
                number="1"
                title="Accommodation & stays"
                Icon={IconBed}
              />
              <div className="mt-5 space-y-4 font-sans text-sm leading-relaxed text-neutral-600 sm:text-[0.9375rem]">
                <p>
                  When you confirm a reservation with us, you enter a binding
                  agreement subject to these terms, our house rules, and any
                  rate-specific conditions communicated at booking.
                </p>
                <p>
                  <strong className="font-semibold text-neutral-800">
                    Standard times:
                  </strong>{" "}
                  Check-in from 2:00 PM; check-out by 11:00 AM, unless a
                  different arrangement is confirmed in writing by the property.
                </p>
                <ul className="list-disc space-y-2 pl-5 marker:text-primary-600">
                  <li>
                    A valid government-issued photo ID (Aadhaar, passport, or
                    driver&apos;s licence) is required for all guests at check-in.
                  </li>
                  <li>
                    The primary guest named on the reservation must be at least
                    18 years of age.
                  </li>
                  <li>
                    Room occupancy must not exceed the maximum stated for your
                    booked category; additional guests may incur charges or be
                    declined entry.
                  </li>
                </ul>
              </div>
            </section>

            <section aria-labelledby="event-bookings">
              <div className="relative overflow-hidden rounded-2xl bg-[#f4ebe0] p-6 ring-1 ring-primary-200/30 sm:p-8">
                <div
                  className="pointer-events-none absolute -right-8 -top-10 h-32 w-32 rounded-full bg-primary-100/50"
                  aria-hidden
                />
                <div className="relative z-10">
                  <SectionTitle
                    id="event-bookings"
                    number="2"
                    title="Marriage home & event bookings"
                    Icon={IconSparkle}
                  />
                  <div className="mt-5 space-y-4 font-sans text-sm leading-relaxed text-neutral-600 sm:text-[0.9375rem]">
                    <p>
                      Banquets, weddings, and large celebrations require a formal
                      event agreement. A{" "}
                      <strong className="text-neutral-800">
                        non-refundable 25% booking deposit
                      </strong>{" "}
                      is required to secure the venue and proposed date(s),
                      unless otherwise stated in your contract.
                    </p>
                    <div className="mt-6 grid grid-cols-1 gap-4 border-t border-primary-200/40 pt-6 sm:grid-cols-2 sm:gap-6">
                      <div>
                        <h3 className="font-sans text-xs font-bold uppercase tracking-wide text-neutral-800">
                          Decorations
                        </h3>
                        <p className="mt-2 text-sm leading-relaxed">
                          All décor, structures, and vendor access require prior
                          written approval. Floral and lighting installations must
                          be dismantled and removed within{" "}
                          <strong className="font-semibold text-neutral-800">
                            four hours
                          </strong>{" "}
                          after the event concludes, unless an extension is agreed.
                        </p>
                      </div>
                      <div>
                        <h3 className="font-sans text-xs font-bold uppercase tracking-wide text-neutral-800">
                          Catering
                        </h3>
                        <p className="mt-2 text-sm leading-relaxed">
                          In-house catering is the{" "}
                          <strong className="font-semibold text-neutral-800">
                            exclusive
                          </strong>{" "}
                          food and beverage provider for events held on the
                          premises. Outside catering is not permitted except where
                          required by law and pre-authorised in writing.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            <section aria-labelledby="guest-conduct">
              <SectionTitle
                id="guest-conduct"
                number="3"
                title="Guest conduct & quiet hours"
                Icon={IconScale}
              />
              <div className="mt-5 space-y-4 font-sans text-sm leading-relaxed text-neutral-600 sm:text-[0.9375rem]">
                <p>
                  We maintain a respectful, family-friendly atmosphere across the
                  property. All guests, visitors, and vendors are expected to
                  honour quiet hours and directions from our team.
                </p>
                <aside className="rounded-xl border border-primary-200/60 bg-[#fcf9f4] px-4 py-4 sm:px-5 sm:py-5">
                  <p className="font-sans text-sm italic leading-relaxed text-neutral-700">
                    Outdoor amplified music and loudspeakers must conclude by{" "}
                    <strong className="font-semibold not-italic text-neutral-900">
                      10:00 PM
                    </strong>
                    . Indoor noise should remain considerate of other guests; we
                    ask that indoor sound levels stay below approximately{" "}
                    <strong className="font-semibold not-italic text-neutral-900">
                      65 dB
                    </strong>{" "}
                    in guest areas after midnight, where measurable.
                  </p>
                </aside>
                <ul className="list-disc space-y-2 pl-5 marker:text-primary-600">
                  <li>
                    Smoking is prohibited in indoor suites, corridors, banquet
                    halls, and other designated non-smoking areas.
                  </li>
                  <li>
                    Illegal substances, weapons, and hazardous items are strictly
                    forbidden on the premises.
                  </li>
                  <li>
                    Guests are responsible for damage to property, fixtures, or
                    heritage furnishings caused by themselves or their invitees;
                    repair or replacement costs may be charged accordingly.
                  </li>
                </ul>
              </div>
            </section>

            <section aria-labelledby="cancellations">
              <SectionTitle
                id="cancellations"
                number="4"
                title="Cancellation & refund policy"
                Icon={IconCalendar}
              />
              <p className="mt-5 font-sans text-sm leading-relaxed text-neutral-600 sm:text-[0.9375rem]">
                For confirmed event bookings, refunds of amounts paid beyond the
                non-refundable deposit may be calculated from the event date as
                follows (subject to your signed agreement, which prevails if
                different):
              </p>
              <div className="mt-5 overflow-x-auto rounded-xl border border-neutral-200/90 bg-white shadow-sm">
                <table className="w-full min-w-[280px] border-collapse text-left font-sans text-sm">
                  <thead>
                    <tr className="border-b border-neutral-200 bg-neutral-50/80">
                      <th className="px-4 py-3 font-semibold text-neutral-800 sm:px-5">
                        Timeframe
                      </th>
                      <th className="px-4 py-3 font-semibold text-neutral-800 sm:px-5">
                        Refund eligibility
                      </th>
                    </tr>
                  </thead>
                  <tbody className="text-neutral-600">
                    <tr className="border-b border-neutral-100">
                      <td className="px-4 py-3 sm:px-5">
                        30+ days before event
                      </td>
                      <td className="px-4 py-3 sm:px-5">
                        Up to{" "}
                        <strong className="font-semibold text-neutral-800">
                          75% refund
                        </strong>{" "}
                        of amounts paid,{" "}
                        <span className="text-neutral-500">
                          excluding the booking deposit
                        </span>
                        .
                      </td>
                    </tr>
                    <tr className="border-b border-neutral-100">
                      <td className="px-4 py-3 sm:px-5">
                        15–29 days before event
                      </td>
                      <td className="px-4 py-3 sm:px-5">
                        <strong className="font-semibold text-neutral-800">
                          50% refund
                        </strong>{" "}
                        of eligible payments (deposit excluded), unless your
                        contract states otherwise.
                      </td>
                    </tr>
                    <tr>
                      <td className="px-4 py-3 sm:px-5">
                        Less than 14 days before event
                      </td>
                      <td className="px-4 py-3 font-semibold text-red-700 sm:px-5">
                        No refund issued
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <p className="mt-4 text-xs leading-relaxed text-neutral-500">
                Room-only cancellations follow the cancellation window stated in
                your confirmation or OTA policy. When in doubt, contact
                reservations before the cut-off.
              </p>
            </section>

            <section aria-labelledby="liability">
              <SectionTitle
                id="liability"
                number="5"
                title="Liability & safety"
                Icon={IconShield}
              />
              <div className="mt-5 space-y-4 font-sans text-sm leading-relaxed text-neutral-600 sm:text-[0.9375rem]">
                <p>
                  The hotel is not liable for loss, theft, or damage to cash,
                  jewellery, electronics, or other valuables left unattended in
                  rooms or event areas. We encourage use of in-room safes or
                  front-office safe deposit facilities where available.
                </p>
                <p>
                  We reserve the right to refuse service or request departure of
                  any guest or visitor whose behaviour is threatening, unlawful, or
                  unreasonably disruptive to others, without refund beyond what
                  applicable law may require.
                </p>
              </div>
            </section>

            <footer className="border-t border-neutral-200/80 pt-8">
              <p className="font-sans text-xs text-neutral-500">
                Last updated: {LAST_UPDATED}
              </p>
              <p className="mt-4 font-sans text-sm text-neutral-600">
                For questions about these terms, please{" "}
                <Link
                  href="/contact"
                  className="font-medium text-primary-700 underline-offset-2 hover:underline"
                >
                  contact us
                </Link>{" "}
                or review our{" "}
                <Link
                  href="/privacy"
                  className="font-medium text-primary-700 underline-offset-2 hover:underline"
                >
                  Privacy Policy
                </Link>
                .
              </p>
            </footer>
          </div>
        </div>
      </div>
    </article>
  );
}
