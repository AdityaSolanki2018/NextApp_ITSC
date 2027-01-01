"use client";

import { useRef, useEffect, useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";

export default function CustomCarousel() {
  const containerRef = useRef(null);
  const [paused, setPaused] = useState(false);
  const [interacting, setInteracting] = useState(false);

  const scroll = (direction) => {
    if (!containerRef.current) return;
    const scrollAmount = containerRef.current.offsetWidth;

    containerRef.current.scrollBy({
      left: direction === "left" ? -scrollAmount : scrollAmount,
      behavior: "smooth",
    });
  };

  // Auto-scroll with loop
  useEffect(() => {
    if (paused || interacting || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const interval = setInterval(() => {
      if (!containerRef.current) return;

      const container = containerRef.current;

      // If we're near the end, scroll back to start
      if (
        container.scrollLeft + container.offsetWidth >=
        container.scrollWidth - 5 // Allow a tiny buffer
      ) {
        container.scrollTo({ left: 0, behavior: "smooth" });
      } else {
        scroll("right");
      }
    }, 3000);

    return () => clearInterval(interval);
  }, [paused, interacting]);

  const images = [
    "/images/cpplus.png",
    "/images/TPLink.png",
    "/images/hikv.png",
    "/images/DLink.png",
    "/images/apc.png",
    "/images/panasonic.png",
    "/images/dahua.png",
    "/images/cisco.png",
  ];

  const brands = ["CP Plus", "TP-Link", "Hikvision", "D-Link", "APC", "Panasonic", "Dahua", "Cisco"];

  return (
    <div className="relative w-full overflow-hidden my-10 px-4" onMouseEnter={() => setInteracting(true)} onMouseLeave={() => setInteracting(false)} onFocus={() => setInteracting(true)} onBlur={(event) => { if (!event.currentTarget.contains(event.relatedTarget)) setInteracting(false); }}>
      <div
        ref={containerRef}
        className="flex overflow-x-auto scroll-smooth no-scrollbar snap-x snap-mandatory"
      >
        {images.map((src, idx) => (
          <div
            key={idx}
            className="flex-shrink-0 w-full sm:w-1/2 md:w-1/3 lg:w-1/4 p-2 snap-start"
          >
            <Image
              src={src}
              alt={`${brands[idx]} logo`}
              width={400}
              height={300}
              sizes="(min-width: 1024px) 220px, (min-width: 768px) 30vw, (min-width: 640px) 45vw, 85vw"
              className="rounded-lg w-full h-48 object-contain"
            />
          </div>
        ))}
      </div>

      {/* Left Arrow */}
      <button
        type="button"
        aria-label="Previous partner brand"
        onClick={() => scroll("left")}
        className="absolute top-1/2 left-3 transform -translate-y-1/2 z-20 bg-white/80 dark:bg-gray-800 p-2 rounded-full shadow hover:scale-110 transition"
      >
        <ChevronLeft className="text-gray-900 dark:text-white w-5 h-5" />
      </button>

      {/* Right Arrow */}
      <button
        type="button"
        aria-label="Next partner brand"
        onClick={() => scroll("right")}
        className="absolute top-1/2 right-3 transform -translate-y-1/2 z-20 bg-white/80 dark:bg-gray-800 p-2 rounded-full shadow hover:scale-110 transition"
      >
        <ChevronRight className="text-gray-900 dark:text-white w-5 h-5" />
      </button>
      <button type="button" aria-label={paused ? "Play partner carousel" : "Pause partner carousel"} onClick={() => setPaused(value => !value)} className="mx-auto mt-2 flex min-h-10 min-w-10 items-center justify-center rounded-full bg-gray-100 text-darkBlue dark:bg-gray-700 dark:text-white">
        {paused ? <Play aria-hidden="true" size={16} /> : <Pause aria-hidden="true" size={16} />}
      </button>
    </div>
  );
}
