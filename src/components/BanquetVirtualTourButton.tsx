"use client";

import { useEffect, useRef, useState } from "react";

/** Default path when the file exists under `public/` (ignored in git if over GitHub size limit). */
const VIRTUAL_TOUR_VIDEO_SRC =
  process.env.NEXT_PUBLIC_VIRTUAL_TOUR_VIDEO_URL ?? "/images/GRYYWOOD.MP4";

type BanquetVirtualTourButtonProps = {
  className: string;
};

export function BanquetVirtualTourButton({ className }: BanquetVirtualTourButtonProps) {
  const [open, setOpen] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    if (!open) {
      const v = videoRef.current;
      if (v) {
        v.pause();
        v.currentTime = 0;
      }
    }
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <>
      <button
        type="button"
        className={className}
        onClick={() => setOpen(true)}
        aria-haspopup="dialog"
        aria-expanded={open}
      >
        Virtual Tour
      </button>
      {open ? (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/85 p-4"
          role="presentation"
          onClick={() => setOpen(false)}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-label="Banquet hall virtual tour video"
            className="relative w-full max-w-5xl overflow-hidden rounded-xl bg-neutral-950 shadow-2xl ring-1 ring-white/15"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              className="absolute right-3 top-3 z-10 rounded-lg bg-black/50 px-3 py-2 font-sans text-sm font-semibold text-white backdrop-blur-sm transition-colors hover:bg-black/70 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              onClick={() => setOpen(false)}
              aria-label="Close virtual tour"
            >
              Close
            </button>
            <video
              ref={videoRef}
              src={VIRTUAL_TOUR_VIDEO_SRC}
              controls
              playsInline
              muted
              className="aspect-video w-full bg-black"
              autoPlay
            />
          </div>
        </div>
      ) : null}
    </>
  );
}
