"use client";
import React, { useState } from "react";
import "keen-slider/keen-slider.min.css";
import { useKeenSlider } from "keen-slider/react";
import { motion } from "framer-motion";

import { FaArrowLeft, FaArrowRight } from "react-icons/fa";

/** Use public paths (React/Vite/Next serve /public at root) */
const gallery = [
  "/gallery/g1.jpeg",
  "/gallery/g2.jpeg",
  "/gallery/g3.jpeg",
  "/gallery/g4.jpeg",
  "/gallery/g5.jpeg",
  "/gallery/g6.jpeg",
  "/gallery/g7.jpeg",
];

export default function GallerySlider() {
  const [current, setCurrent] = useState(0);

  // Autoplay plugin: pauses on hover/drag, restarts after animation end
  const autoplay = (delay = 3000) => (slider) => {
    let timer;
    const clear = () => {
      if (timer) clearInterval(timer);
    };
    const start = () => {
      clear();
      timer = setInterval(() => {
        slider.next();
      }, delay);
    };

    slider.on("created", () => {
      start();
      slider.container.addEventListener("mouseover", clear);
      slider.container.addEventListener("mouseout", start);
    });
    slider.on("dragStarted", clear);
    slider.on("animationEnded", start);
    slider.on("updated", start);

    return {
      destroy() {
        clear();
        slider.container.removeEventListener("mouseover", clear);
        slider.container.removeEventListener("mouseout", start);
      },
    };
  };

  const [sliderRef, instanceRef] = useKeenSlider(
    {
      loop: true,
      slides: { perView: 3, spacing: 24 },
      breakpoints: {
        "(max-width: 640px)": { slides: { perView: 1, spacing: 12 } },
        "(min-width: 641px) and (max-width: 1024px)": {
          slides: { perView: 2, spacing: 16 },
        },
      },
      slideChanged(s) {
        setCurrent(s.track.details.rel);
      },
    },
    [autoplay(2500)]
  );

  return (
    <section className="relative w-full py-12">
      {/* Slider track */}
      <div ref={sliderRef} className="keen-slider">
        {gallery.map((src, idx) => (
          <div key={idx} className="keen-slider__slide flex justify-center">
            {/* Fixed card size / overflow-hidden so scaling image won't change layout */}
            <div className="w-full max-w-[340px] h-[440px] rounded-2xl overflow-hidden shadow-xl bg-gray-900">
              <motion.img
                src={src}
                alt={`Gallery ${idx + 1}`}
                className="w-full h-full object-cover pointer-events-none select-none"
                whileHover={{ scale: 1.06 }}
                transition={{ type: "spring", stiffness: 200, damping: 20 }}
                draggable={false}
              />
            </div>
          </div>
        ))}
      </div>

      {/* Prev/Next buttons */}
      <button
        aria-label="Previous"
        onClick={() => instanceRef.current?.prev()}
        className="absolute top-1/2 left-6 -translate-y-1/2 bg-white/10 hover:bg-white/20 p-3 rounded-full backdrop-blur transition"
      >
        <FaArrowLeft className="w-6 h-6 text-white" />
      </button>
      <button
        aria-label="Next"
        onClick={() => instanceRef.current?.next()}
        className="absolute top-1/2 right-6 -translate-y-1/2 bg-white/10 hover:bg-white/20 p-3 rounded-full backdrop-blur transition"
      >
        <FaArrowRight className="w-6 h-6 text-white" />
      </button>

      {/* Dots */}
      <div className="flex justify-center gap-2 mt-6">
        {gallery.map((_, i) => (
          <button
            key={i}
            aria-label={`Go to slide ${i + 1}`}
            onClick={() => instanceRef.current?.moveToIdx(i)}
            className={`w-3 h-3 rounded-full transition ${
              current === i ? "bg-white" : "bg-white/30"
            }`}
          />
        ))}
      </div>
    </section>
  );
}
