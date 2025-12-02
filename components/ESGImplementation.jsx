"use client";

import React, { useEffect, useState } from "react";

export default function ESGImplementation() {
  const stats = [
    { value: 2012, label: "ESG Initiative Commenced" },
    { value: 40816, label: "Loan Appraisals Screened" },
    { value: 3, label: "Core ESG Elements" },
  ];

  const [counts, setCounts] = useState(stats.map(() => 0));

  useEffect(() => {
    const duration = 2000; // 2 seconds
    const interval = 20;
    const steps = duration / interval;

    stats.forEach((stat, index) => {
      let current = 0;
      const increment = stat.value / steps;

      const counter = setInterval(() => {
        current += increment;
        if (current >= stat.value) {
          current = stat.value;
          clearInterval(counter);
        }
        setCounts((prev) => {
          const updated = [...prev];
          updated[index] = Math.floor(current);
          return updated;
        });
      }, interval);
    });
  }, []);

  return (
    <section className="mt-24">
      {/* SECTION TITLE */}
      <h2 className="text-center text-2xl md:text-4xl ">ESG Implementation</h2>

      {/* DESCRIPTION */}
      <p className="text-center text-gray-600 max-w-3xl mx-auto mt-4 text-sm md:text-base leading-relaxed">
        LAPO MfB commenced the implementation of the Environmental, Social and
        Governance (ESG) initiative in 2012. Under our Environment & Social
        Management System (ESMS), we screen loan appraisals to assess clients'
        environmental and social risks of their businesses.
      </p>

      {/* STATS BOX */}
      <div className="bg-white shadow-sm rounded-3xl mt-12 p-10 flex flex-col md:flex-row items-center justify-between gap-10">
        {stats.map((stat, i) => (
          <div
            key={i}
            className="flex flex-col items-center text-center w-full"
          >
            <span className="text-primary text-4xl md:text-5xl ">
              {counts[i].toLocaleString()}
            </span>
            <p className="text-gray-500 text-sm mt-2">{stat.label}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
