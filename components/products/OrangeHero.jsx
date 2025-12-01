"use client";
import React from "react";
import AOS from "aos";
import "aos/dist/aos.css";

export default function OrangeHero({ title, highlight, subtitle }) {
  return (
    <div
      className="
        relative 
        rounded-3xl 
        overflow-hidden 
        h-[380px] md:h-[420px] 
        flex justify-center items-center text-center z-10
      "
      data-aos="fade-up"
    >
      {/* Background Image */}
      <div
        className="
          absolute inset-0 
          bg-cover bg-center
        "
        style={{
          backgroundImage:
            "url('https://res.cloudinary.com/dbpjskran/image/upload/v1764553260/Frame_2121457711_nouj2u.png')",
        }}
      />

      {/* Dark overlay (optional, remove if not needed) */}

      {/* Text Content */}
      <div className="relative z-10 px-4">
        <h1 className="text-3xl md:text-5xl text-black font-light">
          {title}{" "}
          <span className="text-[#F39200] font-medium">{highlight}</span>
        </h1>

        <p className="text-gray-700 mt-4 max-w-2xl mx-auto text-sm md:text-base">
          {subtitle}
        </p>
      </div>
    </div>
  );
}
