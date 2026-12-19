"use client";

import { useState } from "react";

export default function VehicleGallery({ images = [] }) {
  const [active, setActive] = useState(0);
  const [lightbox, setLightbox] = useState(false);

  if (!images.length) return null;

  function change(direction) {
    setActive(
      (current) => (current + direction + images.length) % images.length,
    );
  }

  return (
    <div>
      <div className="relative overflow-hidden rounded-xl bg-gray-100">
        <img
          src={images[active]}
          alt={`Vehicle photograph ${active + 1}`}
          onClick={() => setLightbox(true)}
          className="h-[300px] w-full cursor-zoom-in object-cover sm:h-[480px]"
        />
        <button
          onClick={() => change(-1)}
          className="absolute left-3 top-1/2 rounded-full bg-white/95 px-4 py-2 text-xl shadow"
          aria-label="Previous photograph"
        >
          ‹
        </button>
        <button
          onClick={() => change(1)}
          className="absolute right-3 top-1/2 rounded-full bg-white/95 px-4 py-2 text-xl shadow"
          aria-label="Next photograph"
        >
          ›
        </button>
        <span className="absolute bottom-3 right-3 rounded bg-black/65 px-3 py-1 text-xs text-white">
          {active + 1} / {images.length}
        </span>
      </div>

      <div className="mt-3 flex gap-3 overflow-x-auto pb-2">
        {images.map((src, index) => (
          <button
            key={`${src}-${index}`}
            onClick={() => setActive(index)}
            className={`shrink-0 overflow-hidden rounded-md border-2 ${
              active === index ? "border-[#174d78]" : "border-transparent"
            }`}
          >
            <img
              src={src}
              alt={`Thumbnail ${index + 1}`}
              className="h-20 w-28 object-cover"
            />
          </button>
        ))}
      </div>

      {lightbox && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/95 p-4"
          onClick={() => setLightbox(false)}
        >
          <button
            className="absolute right-6 top-5 rounded bg-white px-4 py-2 font-bold"
            onClick={() => setLightbox(false)}
          >
            Close
          </button>
          <button
            className="absolute left-4 rounded-full bg-white px-4 py-2 text-2xl"
            onClick={(event) => {
              event.stopPropagation();
              change(-1);
            }}
          >
            ‹
          </button>
          <img
            src={images[active]}
            alt="Expanded vehicle"
            className="max-h-[85vh] max-w-[90vw] object-contain"
            onClick={(event) => event.stopPropagation()}
          />
          <button
            className="absolute right-4 rounded-full bg-white px-4 py-2 text-2xl"
            onClick={(event) => {
              event.stopPropagation();
              change(1);
            }}
          >
            ›
          </button>
        </div>
      )}
    </div>
  );
}
