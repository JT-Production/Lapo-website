"use client";

import React, { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";

export default function OrangePrinciple({ title, highlight, bullets }) {
  useEffect(() => {
    AOS.init({ duration: 800, once: true });
  }, []);

  return (
    <section className="bg-[#D97902] text-white rounded-3xl p-6 md:p-12 lg:p-16 mt-10">
      {/* Title */}
      <h2
        className="text-2xl md:text-3xl font-semibold mb-10"
        data-aos="fade-up"
      >
        {title}
      </h2>

      {/* Highlight Box */}
      <div
        className="bg-[#002313] p-8 rounded-2xl mb-10"
        data-aos="fade-up"
        data-aos-delay="100"
      >
        <p className="text-lg md:text-xl leading-relaxed">{highlight}</p>
      </div>

      {/* Bullet Points */}
      <ul className="space-y-6 text-sm md:text-base" data-aos="fade-up">
        {bullets.map((item, idx) => (
          <li key={idx} className="flex gap-3 leading-relaxed">
            <span className="text-white text-xl">•</span>
            <span>{item}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}
