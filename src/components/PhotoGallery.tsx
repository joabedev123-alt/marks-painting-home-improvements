"use client";

import { useRef, useState } from "react";
import type { Photo as PhotoData } from "@/data/types";
import { Photo } from "./Photo";
import { Icon } from "./ui";

/** Thumbnail grid with a keyboard-accessible lightbox. */
export function PhotoGallery({ photos }: { photos: PhotoData[] }) {
  const [index, setIndex] = useState<number | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const current = index === null ? null : photos[index];

  const open = (i: number) => {
    setIndex(i);
    dialog.current?.showModal();
  };
  const move = (delta: number) => setIndex((i) => (i === null ? i : (i + delta + photos.length) % photos.length));

  return (
    <>
      <ul className="gallery">
        {photos.map((p, i) => (
          <li key={`${p.alt}-${i}`}>
            <button type="button" onClick={() => open(i)} aria-label={`View larger: ${p.alt}`}>
              <Photo photo={p} sizes="(min-width: 760px) 33vw, 50vw" icon="image" />
            </button>
          </li>
        ))}
      </ul>

      <dialog
        ref={dialog}
        className="lightbox"
        aria-label="Photo viewer"
        onClose={() => setIndex(null)}
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") move(1);
          if (e.key === "ArrowLeft") move(-1);
        }}
      >
        <button type="button" className="icon-btn lightbox-close" aria-label="Close photo viewer" onClick={() => dialog.current?.close()}>
          <Icon name="x-lg" />
        </button>
        {current && (
          <figure>
            <Photo photo={current} sizes="100vw" icon="image" />
            <figcaption aria-live="polite">
              {current.alt} ({index! + 1} of {photos.length})
            </figcaption>
          </figure>
        )}
        {photos.length > 1 && (
          <div className="lightbox-nav">
            <button type="button" className="icon-btn" aria-label="Previous photo" onClick={() => move(-1)}>
              <Icon name="chevron-left" />
            </button>
            <button type="button" className="icon-btn" aria-label="Next photo" onClick={() => move(1)}>
              <Icon name="chevron-right" />
            </button>
          </div>
        )}
      </dialog>
    </>
  );
}
