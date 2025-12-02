"use client";

import Image from "next/image";
import React from "react";

export default function SDGCard({
  icon, // full image including the colored circular background
  headerBg = "#FFE1E6",
  headerColor = "#D90429",
  title,
  subtitle,
  description,
}) {
  return (
    <div className=" border-gray-300 rounded-2xl overflow-hidden w-full max-w-md bg-white">
      {/* Header */}
      <div
        className="flex items-center gap-3 px py- rounded-b-xl"
        style={{ backgroundColor: headerBg }}
      >
        <div className="w-16 h-16">
          <Image
            src={icon}
            alt="SDG icon"
            width={100}
            height={100}
            className="w-16 h-16 object-cover"
          />
        </div>

        {/* Title */}
        <p
          className="font-semibold text-sm md:text-base"
          style={{ color: headerColor }}
        >
          {title}
        </p>
      </div>

      {/* Body */}
      <div className="px-5 py-12">
        <h3 className="font-semibold text-lg leading-snug mb-3">{subtitle}</h3>

        <p className="text-gray-700 text-sm leading-relaxed">{description}</p>
      </div>
    </div>
  );
}
