"use client";

import { useRef, useEffect } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";

export default function CustomCarousel() {
  const containerRef = useRef(null);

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
  }, []);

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

  return (
    <div className="relative w-full overflow-hidden my-10 px-4">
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
              alt={`Slide ${idx + 1}`}
              width={400}
              height={300}
              className="rounded-lg w-full h-48 object-contain"
            />
          </div>
        ))}
      </div>

      {/* Left Arrow */}
      <button
        onClick={() => scroll("left")}
        className="absolute top-1/2 left-3 transform -translate-y-1/2 z-20 bg-white/80 dark:bg-gray-800 p-2 rounded-full shadow hover:scale-110 transition"
      >
        <ChevronLeft className="text-gray-900 dark:text-white w-5 h-5" />
      </button>

      {/* Right Arrow */}
      <button
        onClick={() => scroll("right")}
        className="absolute top-1/2 right-3 transform -translate-y-1/2 z-20 bg-white/80 dark:bg-gray-800 p-2 rounded-full shadow hover:scale-110 transition"
      >
        <ChevronRight className="text-gray-900 dark:text-white w-5 h-5" />
      </button>
    </div>
  );
}
