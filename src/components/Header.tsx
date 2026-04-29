"use client";

import Link from "next/link";
import { Great_Vibes } from "next/font/google";
import { usePathname } from "next/navigation";
import { useEffect, useId, useState } from "react";

const monogram = Great_Vibes({
  weight: "400",
  subsets: ["latin"],
  display: "swap",
});

const navItems = [
  { href: "/banquet-hall", label: "Banquet Hall" },
  { href: "/rooms", label: "Rooms" },
  { href: "/amenities", label: "Amenities" },
  { href: "/gallery", label: "Gallery" },
  { href: "/contact", label: "Contact" },
] as const;

export function Header() {
  const pathname = usePathname();
  const bookActive = pathname === "/book";
  const [menuOpen, setMenuOpen] = useState(false);
  const menuId = useId();

  useEffect(() => {
    queueMicrotask(() => {
      setMenuOpen(false);
    });
  }, [pathname]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  return (
    <header className="relative z-50 border-b border-tertiary-200 bg-white">
      <div className="relative z-[60] grid w-full grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] items-center gap-x-2 py-3 pl-2 pr-2 sm:gap-x-3 sm:pl-3 sm:pr-3 md:py-4 md:pl-4 md:pr-4 lg:gap-x-4 lg:pl-5 lg:pr-5 xl:pl-6 xl:pr-6">
        <Link
          href="/"
          onClick={() => setMenuOpen(false)}
          className="min-w-0 justify-self-start font-serif text-[0.8125rem] font-semibold leading-snug text-[#8b7346] transition-opacity hover:opacity-90 sm:text-sm sm:text-base md:text-[1.0625rem] md:leading-snug lg:max-w-[min(100%,15rem)] lg:text-lg xl:max-w-[min(100%,18rem)] xl:text-xl"
        >
          <span className="block max-w-[10.5rem] text-balance sm:max-w-[12rem] md:max-w-[14rem] lg:max-w-none">
            Maa Jaanki Hotel & Marriage Home
          </span>
        </Link>

        <Link
          href="/"
          onClick={() => setMenuOpen(false)}
          className={`${monogram.className} justify-self-center px-1 text-[2.35rem] leading-none text-[#8b7346] antialiased transition-opacity hover:opacity-85 sm:px-2 sm:text-[2.75rem] md:text-[3.25rem] lg:text-[3.5rem]`}
          aria-label="Maa Jaanki Hotel & Marriage Home"
        >
          Jm
        </Link>

        <div className="flex shrink-0 items-center justify-self-end gap-2 sm:gap-3 lg:gap-4 xl:gap-5">
          <nav
            className="hidden min-w-0 items-center gap-x-4 font-sans text-[0.9375rem] font-medium text-neutral-600 lg:flex xl:gap-x-5"
            aria-label="Primary"
          >
            {navItems.map(({ href, label }) => {
              const active = pathname === href;
              return (
                <Link
                  key={href}
                  href={href}
                  className={
                    active
                      ? "shrink-0 border-b border-[#8b7346] pb-0.5 text-[#8b7346]"
                      : "shrink-0 transition-colors hover:text-[#8b7346]"
                  }
                >
                  {label}
                </Link>
              );
            })}
          </nav>

          <button
            type="button"
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg text-neutral-800 transition-colors hover:bg-tertiary-100 hover:text-neutral-950 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8b7346] lg:hidden"
            aria-expanded={menuOpen}
            aria-controls={menuOpen ? menuId : undefined}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            onClick={() => setMenuOpen((o) => !o)}
          >
            {menuOpen ? <IconClose /> : <IconMenu />}
          </button>

          <Link
            href="/book"
            aria-current={bookActive ? "page" : undefined}
            onClick={() => setMenuOpen(false)}
            className={
              bookActive
                ? "inline-flex items-center justify-center rounded-md bg-[#6b5c26] px-3 py-2 text-xs font-semibold text-white shadow-sm ring-2 ring-[#8b7346]/35 ring-offset-2 ring-offset-white sm:px-5 sm:py-2.5 sm:text-sm md:px-6"
                : "inline-flex items-center justify-center rounded-md bg-[#7b6a2b] px-3 py-2 text-xs font-semibold text-white shadow-sm transition-colors hover:bg-[#6b5c26] sm:px-5 sm:py-2.5 sm:text-sm md:px-6"
            }
          >
            Book Now
          </Link>
        </div>
      </div>

      {menuOpen ? (
        <button
          type="button"
          aria-label="Close menu"
          className="fixed inset-0 z-40 bg-neutral-900/25 lg:hidden"
          onClick={() => setMenuOpen(false)}
        />
      ) : null}

      {menuOpen ? (
        <div
          id={menuId}
          className="absolute left-0 right-0 top-full z-50 border-b border-tertiary-200 bg-white px-4 py-3 shadow-md lg:hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Site navigation"
        >
          <nav
            className="flex flex-col gap-1 font-sans"
            aria-label="Primary mobile"
          >
            {navItems.map(({ href, label }) => {
              const active = pathname === href;
              return (
                <Link
                  key={href}
                  href={href}
                  onClick={() => setMenuOpen(false)}
                  className={
                    active
                      ? "rounded-lg bg-tertiary-100 px-3 py-3 text-base font-medium text-[#8b7346] underline decoration-[#8b7346] decoration-1 underline-offset-4"
                      : "rounded-lg px-3 py-3 text-base font-medium text-neutral-600 transition-colors hover:bg-tertiary-100 hover:text-[#8b7346]"
                  }
                >
                  {label}
                </Link>
              );
            })}
          </nav>
        </div>
      ) : null}
    </header>
  );
}

function IconMenu() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true">
      <path
        fill="currentColor"
        d="M4 6h16v2H4V6zm0 5h16v2H4v-2zm0 5h16v2H4v-2z"
      />
    </svg>
  );
}

function IconClose() {
  return (
    <svg
      width="22"
      height="22"
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
    >
      <path
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        d="M6 6l12 12M18 6L6 18"
      />
    </svg>
  );
}
