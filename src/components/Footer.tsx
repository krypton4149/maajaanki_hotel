import Link from "next/link";

const accent = "#8b7346";

const INSTAGRAM_URL =
  "https://www.instagram.com/hotel.jaanki_mahal_skb/" as const;

const NEXTGEN_DIGITAL_URL =
  "https://www.instagram.com/nextgen_digital._/" as const;

const footerNav = [
  { href: "/rooms", label: "Rooms" },
  { href: "/banquet-hall", label: "Events" },
  { href: "/contact", label: "Directions" },
] as const;

export function Footer() {
  return (
    <footer className="mt-auto border-t border-tertiary-200 bg-tertiary-50">
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-12 lg:px-8 lg:py-14">
        <div className="grid grid-cols-1 gap-10 sm:gap-12 md:grid-cols-3 md:gap-8 lg:gap-16">
          <div className="text-center md:text-left">
            <p
              className="font-serif text-xl font-semibold italic leading-snug sm:text-2xl"
              style={{ color: accent }}
            >
              Maa Jaanki Hotel & Marriage Home
            </p>
            <p className="mx-auto mt-4 max-w-md text-sm leading-relaxed text-neutral-600 md:mx-0 md:max-w-none">
              Experience the ultimate blend of heritage hospitality and modern
              luxury at our premium venue.
            </p>
          </div>

          <div className="text-center md:text-left">
            <h3 className="text-sm font-bold uppercase tracking-wide text-neutral-800">
              Navigation
            </h3>
            <ul className="mt-4 space-y-3">
              {footerNav.map(({ href, label }) => (
                <li key={href}>
                  <Link
                    href={href}
                    className="text-sm text-neutral-600 transition-colors hover:text-[#8b7346]"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="text-center md:text-left">
            <h3 className="text-sm font-bold uppercase tracking-wide text-neutral-800">
              Connect
            </h3>
            <div className="mt-4 flex justify-center gap-5 md:justify-start">
              <Link
                href="/gallery"
                className="text-[#8b7346] transition-opacity hover:opacity-80"
                aria-label="Gallery and highlights"
              >
                <IconAward className="h-7 w-7" />
              </Link>
              <a
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#8b7346] transition-opacity hover:opacity-80"
                aria-label="Maa Jaanki Hotel on Instagram (opens in a new tab)"
              >
                <IconCamera className="h-7 w-7" />
              </a>
              <a
                href="/contact"
                className="text-[#8b7346] transition-opacity hover:opacity-80"
                aria-label="Contact us"
              >
                <IconMessage className="h-7 w-7" />
              </a>
            </div>
          </div>
        </div>
      </div>

      <div className="border-t border-tertiary-200 bg-tertiary-100/80">
        <div className="mx-auto max-w-7xl px-4 py-5 text-sm sm:px-6 lg:px-8">
          <div className="flex flex-col items-center gap-4 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-center italic text-neutral-500 sm:text-left">
              © {new Date().getFullYear()} Maa Jaanki Hotel & Marriage Home.
              Heritage & Modern Luxury.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 sm:justify-end">
              <Link
                href="/privacy"
                className="text-neutral-500 transition-colors hover:text-[#8b7346]"
              >
                Privacy Policy
              </Link>
              <Link
                href="/terms"
                className="text-neutral-500 transition-colors hover:text-[#8b7346]"
              >
                Terms of Service
              </Link>
            </div>
          </div>
          <p className="mt-4 text-center text-xs leading-relaxed text-neutral-400 sm:mt-5">
            Website created by{" "}
            <a
              href={NEXTGEN_DIGITAL_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-neutral-500 underline-offset-2 transition-colors hover:text-[#8b7346] hover:underline"
            >
              NextGen Digital Service
            </a>
            .
          </p>
        </div>
      </div>
    </footer>
  );
}

function IconAward({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path
        d="M12 3l1.8 4.1L18 8.3l-3.5 2.4L15.5 15 12 12.9 8.5 15l1-4.3L6 8.3l4.2-1.2L12 3z"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <path
        d="M8 17v3l4-2 4 2v-3"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function IconCamera({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <rect
        x="3"
        y="6"
        width="18"
        height="14"
        rx="2.5"
        stroke="currentColor"
        strokeWidth="1.5"
      />
      <circle cx="12" cy="13" r="3.5" stroke="currentColor" strokeWidth="1.5" />
      <path
        d="M8 6V5a1 1 0 011-1h6a1 1 0 011 1v1"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
    </svg>
  );
}

function IconMessage({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path
        d="M5 6.5h14a2 2 0 012 2V17a2 2 0 01-2 2H9l-4 3v-3H5a2 2 0 01-2-2v-8.5a2 2 0 012-2z"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <circle cx="9" cy="12" r="1" fill="currentColor" />
      <circle cx="12" cy="12" r="1" fill="currentColor" />
      <circle cx="15" cy="12" r="1" fill="currentColor" />
    </svg>
  );
}
