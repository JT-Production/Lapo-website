"use client";

import { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";

export default function GreenPrinciple({ title, highlight, bullets }) {
  useEffect(() => {
    AOS.init({ duration: 800 });
  }, []);

  return (
    <section className="bg-[#002313] text-white px-6 md:px-16 py-20 rounded-3xl my-10">
      {/* Title */}
      <h2
        className="text-2xl md:text-3xl font-semibold mb-10"
        data-aos="fade-up"
      >
        {title}
      </h2>

      {/* Highlight Box */}
      <div
        className="border border-[#E58600] p-8 rounded-3xl mb-10"
        data-aos="fade-up"
        data-aos-delay="100"
      >
        <p className="text-lg md:text-xl leading-relaxed">{highlight}</p>
      </div>

      {/* Bullet Points */}
      <ul className="space-y-6 text-sm md:text-base" data-aos="fade-up">
        {bullets.map((item, idx) => (
          <li key={idx} className="flex gap-3 leading-relaxed">
            <span className="text-[#E58600] text-lg">•</span>
            <span>{item}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}
