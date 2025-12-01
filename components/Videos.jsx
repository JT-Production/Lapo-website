"use client";
import React from "react";

export default function VideosGallery() {
  const videos = [
    "https://www.youtube.com/embed/aI-iJm0PrUk",
    "https://www.youtube.com/embed/_0CV6BonJ2Y",
    "https://www.youtube.com/embed/CB95EGwGxRw",
  ];

  return (
    <div className="w-full py-16">
      <h2 className="text-2xl md:text-3xl font-semibold mb-8">
        Videos Gallery
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 bg-white p-6 rounded-xl border border-gray-300">
        {videos.map((link, index) => (
          <div
            key={index}
            className="w-full h-64 md:h-72 bg-black rounded-xl overflow-hidden shadow-md"
          >
            <iframe
              width="100%"
              height="100%"
              src={link}
              title={`Video ${index + 1}`}
              allowFullScreen
              className="rounded-xl"
            ></iframe>
          </div>
        ))}
      </div>
    </div>
  );
}
