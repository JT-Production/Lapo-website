"use client";

import Image from "next/image";
import React from "react";

export default function HeroOverlaySection({
  title,
  image,
  heading,
  text,
  buttonText,
  buttonLink = "#",
}) {
  return (
    <div className="mt-24">
      {/* Title */}
      {title && (
        <h2 className="text-center text-2xl md:text-4xl mb-10">{title}</h2>
      )}

      {/* Hero Image Block */}
      <div className="relative rounded-3xl overflow-hidden shadow-lg">
        <Image
          src={image}
          alt={heading}
          width={1600}
          height={900}
          className="w-full h-[450px] md:h-[550px] object-cover"
        />

        {/* Overlay */}
        <div className="absolute inset-0 bg-black/40"></div>

        {/* Text Content */}
        <div className="absolute bottom-0 left-0 p-6 md:p-12 text-white max-w-2xl">
          {heading && (
            <h3 className="text-2xl md:text-3xl font-semibold mb-4">
              {heading}
            </h3>
          )}

          {text && (
            <p className="text-sm md:text-base leading-relaxed mb-6">{text}</p>
          )}

          {buttonText && (
            <a href={buttonLink}>
              <button className="px-6 py-3 bg-primary text-white rounded-lg text-sm font-medium hover:bg-primary/90 transition cursor-pointer">
                {buttonText}
              </button>
            </a>
          )}
        </div>
      </div>
    </div>
  );
}
