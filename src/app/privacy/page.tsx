import type { Metadata } from "next";
import Link from "next/link";

const PRIVACY_EMAIL = "jaankimahal2@gmail.com";
const PRIVACY_MAILTO = `mailto:${PRIVACY_EMAIL}?subject=${encodeURIComponent(
  "Privacy inquiry — Maa Jaanki Hotel & Marriage Home",
)}`;

export const metadata: Metadata = {
  title: "Privacy Policy | Maa Jaanki Hotel & Marriage Home",
  description:
    "How Maa Jaanki Hotel & Marriage Home collects, uses, and protects your personal information.",
};

function SectionHeading({
  number,
  title,
  className = "",
}: {
  number: string;
  title: string;
  className?: string;
}) {
  return (
    <h2
      className={`mt-12 flex items-center gap-3 font-serif text-xl font-bold tracking-tight text-neutral-900 first:mt-10 sm:mt-14 sm:text-2xl sm:first:mt-12 ${className}`}
    >
      <span
        className="h-px w-10 shrink-0 bg-primary-600 sm:w-12"
        aria-hidden
      />
      <span>
        {number}. {title}
      </span>
    </h2>
  );
}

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

function IconCelebration({ className }: { className?: string }) {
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

function IconEnvelope({ className }: { className?: string }) {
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
      <rect width="20" height="16" x="2" y="4" rx="2" />
      <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
    </svg>
  );
}

function DecorativeWave() {
  return (
    <div
      className="my-12 text-neutral-300/90 sm:my-14"
      aria-hidden
    >
      <svg
        className="h-8 w-full max-w-2xl mx-auto"
        viewBox="0 0 800 32"
        fill="none"
        preserveAspectRatio="none"
      >
        <path
          d="M0 16c80-8 160 8 240 0s160-8 240 0 160 8 240 0 160-8 240 0"
          stroke="currentColor"
          strokeWidth="1.25"
          strokeLinecap="round"
        />
        <path
          d="M0 22c100 6 200-6 300 0s200 6 300 0 200-6 300 0"
          stroke="currentColor"
          strokeWidth="0.75"
          opacity="0.55"
          strokeLinecap="round"
        />
      </svg>
    </div>
  );
}

export default function PrivacyPage() {
  return (
    <article className="bg-[#fdf7f2] pb-20 pt-12 text-neutral-800 sm:pb-24 sm:pt-16 lg:pt-20">
      <div className="mx-auto max-w-3xl px-5 sm:px-8 lg:px-10">
        <header className="text-center sm:text-left">
          <p className="font-sans text-[0.6875rem] font-semibold uppercase tracking-[0.28em] text-primary-700 sm:text-xs">
            Legal framework
          </p>
          <h1 className="mt-3 font-serif text-3xl font-bold tracking-tight text-neutral-900 sm:text-4xl lg:text-[2.5rem]">
            Privacy Policy
          </h1>
          <p className="mx-auto mt-5 max-w-2xl text-left font-sans text-sm leading-relaxed text-neutral-600 sm:mt-6 sm:text-[0.9375rem]">
            Maa Jaanki Hotel & Marriage Home (&ldquo;we,&rdquo; &ldquo;us,&rdquo;
            or &ldquo;our&rdquo;) is committed to protecting your privacy. This
            policy explains what information we collect when you visit our
            website, make an inquiry, or book a stay or event with us, and how we
            use and safeguard that data in line with applicable data-protection
            principles.
          </p>
        </header>

        <div className="mt-10 border-t border-neutral-200/80 pt-10 sm:mt-12 sm:pt-12">
          <SectionHeading number="1" title="Information we collect" />
          <p className="mt-4 font-sans text-sm leading-relaxed text-neutral-600 sm:text-[0.9375rem]">
            Depending on how you interact with us, we may collect:
          </p>
          <ul className="mt-4 list-disc space-y-2 pl-5 font-sans text-sm leading-relaxed text-neutral-600 marker:text-primary-600 sm:text-[0.9375rem]">
            <li>
              <strong className="font-semibold text-neutral-800">
                Identity &amp; contact details
              </strong>{" "}
              — such as your name, email address, phone number, and postal or
              billing address when you enquire, reserve, or pay for services.
            </li>
            <li>
              <strong className="font-semibold text-neutral-800">
                Booking &amp; transaction data
              </strong>{" "}
              — including dates of stay, guest counts, event type, package
              preferences, and payment-related records processed through our
              authorised partners.
            </li>
            <li>
              <strong className="font-semibold text-neutral-800">
                Stay &amp; event preferences
              </strong>{" "}
              — dietary requirements, accessibility needs, room or hall
              preferences, and other information you choose to share so we can
              serve you better.
            </li>
            <li>
              <strong className="font-semibold text-neutral-800">
                Technical &amp; usage data
              </strong>{" "}
              — such as IP address, browser type, device information, and pages
              viewed, as described in our cookie section below.
            </li>
          </ul>
        </div>

        <div className="relative mt-12 overflow-hidden rounded-2xl bg-[#fcf6f0] p-6 shadow-[0_12px_40px_-24px_rgba(28,25,23,0.12)] ring-1 ring-black/[0.04] sm:mt-14 sm:p-8 lg:p-9">
          <div
            className="pointer-events-none absolute -right-6 -top-10 h-36 w-36 rounded-full bg-primary-100/40 sm:h-40 sm:w-40"
            aria-hidden
          />
          <div className="relative z-10">
            <h2 className="font-serif text-xl font-bold tracking-tight text-neutral-900 sm:text-2xl">
              2. How we use your data
            </h2>
            <p className="mt-3 font-sans text-sm leading-relaxed text-neutral-600 sm:text-[0.9375rem]">
              We use personal information only where we have a lawful basis — for
              example to perform our contract with you, meet legal obligations,
              or pursue legitimate interests such as improving our services, where
              your rights are respected.
            </p>
            <ul className="mt-8 space-y-6">
              <li className="flex gap-4">
                <div
                  className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white/90 text-primary-700 shadow-sm ring-1 ring-primary-200/60"
                  aria-hidden
                >
                  <IconBed className="h-5 w-5" />
                </div>
                <div>
                  <p className="font-sans text-sm font-semibold text-neutral-900 sm:text-[0.9375rem]">
                    Accommodation &amp; events
                  </p>
                  <p className="mt-1 font-sans text-xs leading-relaxed text-neutral-600 sm:text-sm">
                    To manage reservations, confirmations, changes, and
                    on-property services for rooms, banquets, and celebrations.
                  </p>
                </div>
              </li>
              <li className="flex gap-4">
                <div
                  className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white/90 text-primary-700 shadow-sm ring-1 ring-primary-200/60"
                  aria-hidden
                >
                  <IconCelebration className="h-5 w-5" />
                </div>
                <div>
                  <p className="font-sans text-sm font-semibold text-neutral-900 sm:text-[0.9375rem]">
                    Personalised celebrations
                  </p>
                  <p className="mt-1 font-sans text-xs leading-relaxed text-neutral-600 sm:text-sm">
                    To tailor weddings and special events to your vision,
                    including coordination with vendors you approve.
                  </p>
                </div>
              </li>
              <li className="flex gap-4">
                <div
                  className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white/90 text-primary-700 shadow-sm ring-1 ring-primary-200/60"
                  aria-hidden
                >
                  <IconEnvelope className="h-5 w-5" />
                </div>
                <div>
                  <p className="font-sans text-sm font-semibold text-neutral-900 sm:text-[0.9375rem]">
                    Communication &amp; offers
                  </p>
                  <p className="mt-1 font-sans text-xs leading-relaxed text-neutral-600 sm:text-sm">
                    To respond to enquiries, send booking-related updates, and —
                    where you have opted in — share news or exclusive offers
                    relevant to our property.
                  </p>
                </div>
              </li>
            </ul>
          </div>
        </div>

        <DecorativeWave />

        <SectionHeading number="3" title="Cookie policy" />
        <p className="mt-4 font-sans text-sm leading-relaxed text-neutral-600 sm:text-[0.9375rem]">
          Our website may use cookies and similar technologies to keep the site
          secure, remember your preferences, and understand how visitors use our
          pages so we can improve content and performance. You can control
          cookies through your browser settings; disabling some cookies may limit
          certain features.
        </p>
        <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5">
          <div className="rounded-xl border border-neutral-200/90 bg-white p-5 sm:p-6">
            <h3 className="font-sans text-[0.6875rem] font-semibold uppercase tracking-[0.16em] text-neutral-700">
              Essential cookies
            </h3>
            <p className="mt-3 font-sans text-sm leading-relaxed text-neutral-600">
              Required for core site operation, security, load balancing, and
              forms (for example enquiry or booking flows). These cannot be
              switched off if you wish to use those features.
            </p>
          </div>
          <div className="rounded-xl border border-neutral-200/90 bg-white p-5 sm:p-6">
            <h3 className="font-sans text-[0.6875rem] font-semibold uppercase tracking-[0.16em] text-neutral-700">
              Analytical cookies
            </h3>
            <p className="mt-3 font-sans text-sm leading-relaxed text-neutral-600">
              Help us understand aggregate guest interaction — such as popular
              pages and navigation patterns — so we can refine the digital
              experience. Where used, we aim to minimise data and respect your
              choices.
            </p>
          </div>
        </div>

        <div className="mt-12 rounded-r-2xl border-l-[3px] border-primary-600 bg-[#fcf6f0] py-6 pl-6 pr-5 sm:mt-14 sm:py-8 sm:pl-8 sm:pr-7">
          <SectionHeading
            number="4"
            title="Data security"
            className="!mt-0 sm:!mt-0"
          />
          <p className="mt-4 font-sans text-sm leading-relaxed text-neutral-600 sm:text-[0.9375rem]">
            We implement appropriate technical and organisational measures —
            including encryption in transit where applicable, access controls, and
            staff training — to protect personal data against unauthorised access,
            alteration, or disclosure. Access to identifiable information is
            limited to personnel and processors who need it to provide our
            services and who are bound by confidentiality obligations.
          </p>
        </div>

        <section
          className="mt-16 border-t border-neutral-200/80 pt-14 text-center sm:mt-20 sm:pt-16"
          aria-labelledby="privacy-questions-heading"
        >
          <h2
            id="privacy-questions-heading"
            className="font-serif text-xl font-semibold text-neutral-900 sm:text-2xl"
          >
            Questions regarding privacy?
          </h2>
          <p className="mx-auto mt-4 max-w-lg font-sans text-sm leading-relaxed text-neutral-600 sm:text-[0.9375rem]">
            For access, correction, deletion, or other data requests — or if you
            have concerns about how we handle your information — please contact
            our privacy contact.
          </p>
          <a
            href={PRIVACY_MAILTO}
            className="mt-6 inline-flex items-center justify-center gap-2 font-sans text-sm font-semibold uppercase tracking-[0.12em] text-primary-700 transition-colors hover:text-primary-800"
          >
            <IconEnvelope className="h-5 w-5 shrink-0" aria-hidden />
            {PRIVACY_EMAIL}
          </a>
          <p className="mt-8 font-sans text-sm text-neutral-500">
            For general reservations and directions, see our{" "}
            <Link
              href="/contact"
              className="font-medium text-primary-700 underline-offset-2 hover:underline"
            >
              contact page
            </Link>
            .
          </p>
        </section>
      </div>
    </article>
  );
}
