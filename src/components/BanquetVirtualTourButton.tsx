"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";

/**
 * Hosted tour media for production (Vercel, etc.):
 * - Direct MP4/WebM: `https://your-cdn.com/tour.mp4`
 * - YouTube watch/share/embed URL (parsed to an embed)
 *
 * If unset, falls back to `/images/GRYYWOOD.MP4` (local only when that file exists).
 */
const CONFIGURED_SRC =
  typeof process.env.NEXT_PUBLIC_VIRTUAL_TOUR_VIDEO_URL === "string" &&
  process.env.NEXT_PUBLIC_VIRTUAL_TOUR_VIDEO_URL.trim().length > 0
    ? process.env.NEXT_PUBLIC_VIRTUAL_TOUR_VIDEO_URL.trim()
    : "/images/GRYYWOOD.MP4";

/** Returns canonical YouTube embed path (no query) or null if not a YouTube URL. */
function parseYouTubeEmbedBase(input: string): string | null {
  const s = input.trim();
  if (!/youtube\.com|youtu\.be/i.test(s)) return null;

  const embed = s.match(/youtube\.com\/embed\/([\w-]{11})/i);
  if (embed) return `https://www.youtube.com/embed/${embed[1]}`;

  const fromQuery = s.match(/[?&]v=([\w-]{11})/);
  if (fromQuery && /youtube\.com/i.test(s)) {
    return `https://www.youtube.com/embed/${fromQuery[1]}`;
  }

  const short = s.match(/youtu\.be\/([\w-]{11})/i);
  if (short) return `https://www.youtube.com/embed/${short[1]}`;

  return null;
}

type BanquetVirtualTourButtonProps = {
  className: string;
};

export function BanquetVirtualTourButton({ className }: BanquetVirtualTourButtonProps) {
  const [open, setOpen] = useState(false);
  const [videoFailed, setVideoFailed] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  const youtubeBase = parseYouTubeEmbedBase(CONFIGURED_SRC);
  const useYoutube = youtubeBase !== null;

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

  const iframeSrc = useYoutube
    ? `${youtubeBase}?autoplay=1&mute=1&rel=0&modestbranding=1`
    : null;

  return (
    <>
      <button
        type="button"
        className={className}
        onClick={() => {
          setVideoFailed(false);
          setOpen(true);
        }}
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

            {useYoutube && iframeSrc ? (
              <iframe
                title="Banquet hall virtual tour"
                src={iframeSrc}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
                className="aspect-video w-full border-0 bg-black"
              />
            ) : videoFailed ? (
              <div className="flex min-h-[min(50vh,22rem)] flex-col items-center justify-center gap-4 bg-neutral-950 px-6 py-12 text-center sm:min-h-[min(56vh,24rem)]">
                <p className="max-w-md font-sans text-sm leading-relaxed text-neutral-300">
                  The tour file is not available on this server (large videos are
                  usually hosted separately). Add a hosted link in Vercel:
                </p>
                <p className="font-mono text-xs text-primary-300 sm:text-sm">
                  NEXT_PUBLIC_VIRTUAL_TOUR_VIDEO_URL
                </p>
                <p className="max-w-md font-sans text-xs leading-relaxed text-neutral-500 sm:text-sm">
                  Use a direct <strong className="text-neutral-400">https://…mp4</strong>{" "}
                  URL, or a <strong className="text-neutral-400">YouTube</strong>{" "}
                  watch or youtu.be link.
                </p>
                <Link
                  href="/contact"
                  className="mt-2 inline-flex items-center justify-center rounded-full bg-[#6b5628] px-6 py-2.5 font-sans text-sm font-semibold text-white transition-colors hover:bg-[#5a4822]"
                >
                  Contact us
                </Link>
              </div>
            ) : (
              <video
                ref={videoRef}
                src={CONFIGURED_SRC}
                controls
                playsInline
                muted
                preload="auto"
                className="aspect-video w-full bg-black"
                autoPlay
                onError={() => setVideoFailed(true)}
              />
            )}
          </div>
        </div>
      ) : null}
    </>
  );
}
