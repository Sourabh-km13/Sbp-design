"use client";
import { motion } from "framer-motion";
import { useEffect, useRef } from "react";

const gallery = [
    "/gallery/g4.jpeg",
    "/gallery/g3.jpeg",
    "/gallery/g5.jpeg",
    "/gallery/g2.jpeg",
    "/gallery/g6.jpeg",
    "/gallery/g1.jpeg",
  "/gallery/g7.jpeg",
];

export default function GallerySlider() {
  const trackRef = useRef(null);

  // Duplicate images to create infinite effect
  const doubledGallery = [...gallery, ...gallery];

  return (
    <section className="relative w-full overflow-hidden py-10">
      {/* Infinite Scrolling Track */}
      <motion.div
        ref={trackRef}
        className="flex gap-6"
        animate={{ x: ["0%", "-50%"] }}
        transition={{
          duration: 15,
          ease: "linear",
          repeat: Infinity,
        }}
      >
        {doubledGallery.map((src, i) => (
          <div
            key={i}
            className="flex-shrink-0 w-[300px] h-[400px] rounded-2xl overflow-hidden shadow-lg hover:scale-105 transition-transform duration-300"
          >
            <img
              src={src}
              alt={`Gallery ${i}`}
              loading="lazy"
              className="w-full h-full object-cover"
            />
          </div>
        ))}
      </motion.div>

      {/* Gradient overlays for fade effect */}
      <div className="pointer-events-none absolute inset-y-0 left-0 w-32 bg-gradient-to-r from-black to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 w-32 bg-gradient-to-l from-black to-transparent" />
    </section>
  );
}
