
"use client";

import Image from "next/image";
import { createPortal } from "react-dom";
import { useEffect, useMemo, useRef, useState } from "react";
import { mediaItems, type MediaItem } from "@/components/mediaData";

const filters: Array<MediaItem["tag"] | "All"> = [
  "All",
  "Headshot",
  "Full Body",
  "Lifestyle",
  "Character",
  "Stage",
];

export default function MediaGrid() {
  const [active, setActive] =
    useState<(typeof filters)[number]>("All");

  const [lightboxIndex, setLightboxIndex] =
    useState<number | null>(null);

  const closeButtonRef = useRef<HTMLButtonElement>(null);

  const items = useMemo(() => {
    if (active === "All") return mediaItems;
    return mediaItems.filter((item) => item.tag === active);
  }, [active]);

  const isOpen = lightboxIndex !== null;

  const selected =
    lightboxIndex !== null ? items[lightboxIndex] : null;

  function close() {
    setLightboxIndex(null);
  }

  function goPrev() {
    setLightboxIndex((prev) =>
      prev === null
        ? null
        : (prev - 1 + items.length) % items.length
    );
  }

  function goNext() {
    setLightboxIndex((prev) =>
      prev === null
        ? null
        : (prev + 1) % items.length
    );
  }

  // Keyboard navigation and scroll locking
  useEffect(() => {
    if (!isOpen) return;

    const previousFocus =
      document.activeElement as HTMLElement | null;

    const previousOverflow = document.body.style.overflow;

    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();

    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") {
        setLightboxIndex(null);
      }

      if (e.key === "ArrowLeft") {
        e.preventDefault();
        setLightboxIndex((prev) =>
          prev === null
            ? null
            : (prev - 1 + items.length) % items.length
        );
      }

      if (e.key === "ArrowRight") {
        e.preventDefault();
        setLightboxIndex((prev) =>
          prev === null
            ? null
            : (prev + 1) % items.length
        );
      }
    }

    document.addEventListener("keydown", onKeyDown);

    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = previousOverflow;
      previousFocus?.focus();
    };
  }, [isOpen, items.length]);

  return (
    <div>
      {/* Photo Filters */}
      <div className="mb-6 flex flex-wrap gap-2">
        {filters.map((filter) => (
          <button
            key={filter}
            type="button"
            aria-pressed={active === filter}
            onClick={() => {
              setActive(filter);
              close();
            }}
            className={[
              "rounded-full px-4 py-2 text-sm transition",
              active === filter
                ? "bg-slate-900 text-white"
                : "border border-slate-200 bg-white/70 text-slate-700 hover:bg-slate-50",
            ].join(" ")}
          >
            {filter}
          </button>
        ))}
      </div>

      {/* Photo Gallery */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((item, index) => (
          <button
            key={item.src}
            type="button"
            onClick={() => setLightboxIndex(index)}
            aria-label={`Open ${item.alt}`}
            className="group cursor-zoom-in overflow-hidden rounded-2xl border border-slate-200 bg-white text-left shadow-soft"
          >
            <div className="relative aspect-[4/5] w-full">
              <Image
                src={item.src}
                alt={item.alt}
                fill
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                className="object-cover transition duration-500 group-hover:scale-[1.03]"
              />
            </div>

            <div className="flex items-center justify-between px-4 py-3 text-sm">
              <span className="font-medium">
                {item.tag}
              </span>

              <span className="text-slate-500">
                Jayden E.
              </span>
            </div>
          </button>
        ))}
      </div>

      {/* Full-Screen Photo Viewer */}
      {selected &&
        createPortal(
          <div
            role="dialog"
            aria-modal="true"
            aria-label="Full-screen photo viewer"
            className="fixed inset-0 z-[9999] flex flex-col bg-black/95"
            onClick={close}
          >
            {/* Top Controls */}
            <div className="relative z-30 flex shrink-0 items-center justify-between p-4">

              {/* Photo Counter */}
              <span className="rounded-full bg-white/15 px-4 py-2 text-sm text-white">
                {(lightboxIndex ?? 0) + 1} of {items.length}
              </span>

              {/* Close Button */}
              <button
                ref={closeButtonRef}
                type="button"
                aria-label="Close photo viewer"
                onClick={(e) => {
                  e.stopPropagation();
                  close();
                }}
                className="flex min-h-[44px] items-center gap-2 rounded-full bg-white px-5 py-3 font-semibold text-slate-900 shadow-lg transition hover:bg-slate-200"
              >
                <span className="text-lg">✕</span>
                Close
              </button>
            </div>

            {/* Main Image Area */}
            <div className="relative min-h-0 flex-1">

              {/* Selected Photo */}
              <div
                className="absolute inset-y-0 left-12 right-12 z-10 sm:left-20 sm:right-20"
                onClick={(e) => e.stopPropagation()}
              >
                <Image
                  key={selected.src}
                  src={selected.src}
                  alt={selected.alt}
                  fill
                  sizes="100vw"
                  className="object-contain"
                  priority
                />
              </div>

              {/* Previous Button */}
              {items.length > 1 && (
                <button
                  type="button"
                  aria-label="Previous photo"
                  onClick={(e) => {
                    e.stopPropagation();
                    goPrev();
                  }}
                  className="absolute left-1 top-1/2 z-30 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white text-2xl font-bold text-slate-900 shadow-lg transition hover:bg-slate-200 sm:left-5 sm:h-14 sm:w-14"
                >
                  ‹
                </button>
              )}

              {/* Next Button */}
              {items.length > 1 && (
                <button
                  type="button"
                  aria-label="Next photo"
                  onClick={(e) => {
                    e.stopPropagation();
                    goNext();
                  }}
                  className="absolute right-1 top-1/2 z-30 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white text-2xl font-bold text-slate-900 shadow-lg transition hover:bg-slate-200 sm:right-5 sm:h-14 sm:w-14"
                >
                  ›
                </button>
              )}
            </div>

            {/* Photo Caption */}
            <div className="relative z-20 shrink-0 px-4 py-5 text-center">
              <p className="text-lg font-semibold text-white">
                Jayden E.
              </p>

              <p className="mt-1 text-sm text-slate-300">
                {selected.tag}
              </p>
            </div>
          </div>,
          document.body
        )}
    </div>
  );
}
