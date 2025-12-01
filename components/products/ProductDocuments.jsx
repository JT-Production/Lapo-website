"use client";
import React from "react";

export default function ProductDocuments({ title, items, image }) {
  return (
    <div
      className="bg-white rounded-3xl p-8 shadow-sm flex flex-col h-full"
      data-aos="fade-left"
    >
      <div className="flex-1">
        <h2 className="text-2xl mb-3">{title}</h2>

        <ul className="list-disc list-inside text-gray-600 text-lg space-y-1">
          {items?.map((item, index) => (
            <li key={index}>{item}</li>
          ))}
        </ul>
      </div>

      <img src={image} alt={title} className="w-full" />
    </div>
  );
}
