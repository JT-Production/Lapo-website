"use client";
import React from "react";

export default function LoanItemLeft({ title, description, img, link }) {
  return (
    <div className="grid md:grid-cols-2 items-center gap-12">
      {/* IMAGE LEFT */}
      <div className="flex justify-center">
        <img src={img} alt={title} className="w-64 md:w-80 object-contain" />
      </div>

      {/* TEXT RIGHT */}
      <div>
        <h3 className="text-2xl d">{title}</h3>
        <p className="text-gray-600 mt-2 leading-relaxed">{description}</p>

        <a
          href={link}
          className="inline-block bg-[#F39200] text-white px-5 py-2 rounded-lg mt-4 text-sm"
        >
          Learn more
        </a>
      </div>
    </div>
  );
}
