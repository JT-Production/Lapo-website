"use client";
import React, { useEffect, useState } from "react";

export default function AboutStats() {
  const stats = [
    { count: 160, suffix: "+", label: "Users Globally" },
    { count: 196, suffix: "+", label: "Users Globally" },
    { count: 196, suffix: "+", label: "Users Globally" },
    { count: 16, suffix: "M+", label: "Users Globally" },
  ];

  const [values, setValues] = useState(stats.map(() => 0));

  useEffect(() => {
    stats.forEach((stat, index) => {
      let start = 0;
      const end = stat.count;
      const duration = 2000;
      const increment = end / (duration / 16);

      const timer = setInterval(() => {
        start += increment;
        if (start >= end) {
          setValues((prev) => {
            const updated = [...prev];
            updated[index] = end;
            return updated;
          });
          clearInterval(timer);
        } else {
          setValues((prev) => {
            const updated = [...prev];
            updated[index] = Math.floor(start);
            return updated;
          });
        }
      }, 16);
    });
  }, []);

  return (
    <section>
      <section className="mt-12">
        <div className="bg-[#E58600] text-white rounded-3xl py-10 px-6 grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          {stats.map((item, idx) => (
            <div key={idx}>
              <p className="text-4xl ">
                {values[idx]}
                {item.suffix}
              </p>
              <p className="mt-1 text-sm font-medium opacity-90">
                {item.label}
              </p>
            </div>
          ))}
        </div>
      </section>
      <section className="mt-20 mb-10">
        <div className="grid grid-cols-1 md:grid-cols-[0.8fr_1fr] gap-10 items-start">
          {/* LEFT — Heading */}
          <h2 className="text-4xl md:text-5xl font-semibold leading-tight">
            Pioneering Nigeria’s <br /> Financial Future
          </h2>

          {/* RIGHT — Vision & Mission */}
          <div className="space-y-10">
            {/* Vision */}
            <div>
              <h3 className="text-2xl  tracking-wide">OUR VISION</h3>
              <p className="text-gray-700 mt-1">
                The First Choice Financial Institution Committed To Improving
                Lives.
              </p>
              <hr className="border-gray-300 mt-4" />
            </div>

            {/* Mission */}
            <div>
              <h3 className="text-2xl tracking-wide">MISSION</h3>
              <p className="text-gray-700 mt-1">
                Providing Value-Driven and Accessible Financial Services Through
                Innovation
              </p>
              <hr className="border-gray-300 mt-4" />
            </div>
          </div>
        </div>
      </section>
    </section>
  );
}
