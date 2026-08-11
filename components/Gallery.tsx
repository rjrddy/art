"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import type { Photo } from "@/lib/photos";

type Props = { photos: Photo[] };

export default function Gallery({ photos }: Props) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);

  const open = useCallback((i: number) => setOpenIndex(i), []);
  const close = useCallback(() => setOpenIndex(null), []);
  const next = useCallback(
    () => setOpenIndex((i) => (i === null ? i : (i + 1) % photos.length)),
    [photos.length],
  );
  const prev = useCallback(
    () =>
      setOpenIndex((i) =>
        i === null ? i : (i - 1 + photos.length) % photos.length,
      ),
    [photos.length],
  );

  useEffect(() => {
    if (openIndex === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      else if (e.key === "ArrowRight") next();
      else if (e.key === "ArrowLeft") prev();
    };
    window.addEventListener("keydown", onKey);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeBtnRef.current?.focus();
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = prevOverflow;
    };
  }, [openIndex, close, next, prev]);

  const active = openIndex === null ? null : photos[openIndex];

  return (
    <>
      <ul className="gallery-masonry">
        {photos.map((p, i) => (
          <li key={p.src} className="gallery-masonry__cell">
            <button
              type="button"
              className="gallery-masonry__btn"
              onClick={() => open(i)}
              aria-label={`Open ${p.name}`}
            >
              <Image
                src={p.src}
                alt=""
                width={p.width}
                height={p.height}
                sizes="(max-width: 700px) 50vw, 33vw"
                quality={78}
              />
              <span className="gallery-masonry__overlay">
                <span>{p.name}</span>
                <span style={{ color: "var(--ink-3)" }}>
                  {p.width}×{p.height}
                </span>
              </span>
            </button>
          </li>
        ))}
      </ul>

      {active && openIndex !== null && (
        <div
          className="lightbox"
          role="dialog"
          aria-modal="true"
          aria-label={`Photo ${openIndex + 1} of ${photos.length}`}
          onClick={close}
        >
          <button
            ref={closeBtnRef}
            type="button"
            className="lightbox__close"
            onClick={(e) => {
              e.stopPropagation();
              close();
            }}
            aria-label="Close"
          >
            ✕
          </button>
          <button
            type="button"
            className="lightbox__nav lightbox__nav--prev"
            onClick={(e) => {
              e.stopPropagation();
              prev();
            }}
            aria-label="Previous"
          >
            ‹
          </button>
          <button
            type="button"
            className="lightbox__nav lightbox__nav--next"
            onClick={(e) => {
              e.stopPropagation();
              next();
            }}
            aria-label="Next"
          >
            ›
          </button>
          <figure
            className="lightbox__figure"
            onClick={(e) => e.stopPropagation()}
          >
            <Image
              src={active.src}
              alt={active.name}
              fill
              sizes="90vw"
              quality={85}
              priority
            />
            <figcaption className="lightbox__caption">
              {active.name} · {openIndex + 1} / {photos.length}
            </figcaption>
          </figure>
        </div>
      )}
    </>
  );
}
