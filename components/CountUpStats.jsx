"use client";
import React, { useEffect, useState } from "react";

export default function CountUpStats() {
  const stats = [
    { label: "Scholarships", value: 3000, suffix: "K+" },
    { label: "solar products provided.", value: 29000, suffix: "k+" },
    { label: "Active Campaigns", value: 34, suffix: "+" },
    { label: "Charity in last year", value: 34, prefix: "$", suffix: "M" },
  ];

  const [counts, setCounts] = useState(stats.map(() => 0));

  useEffect(() => {
    stats.forEach((stat, index) => {
      let start = 0;
      const end = stat.value;
      const duration = 2000;
      const increment = end / (duration / 16);

      const counter = setInterval(() => {
        start += increment;
        if (start >= end) {
          start = end;
          clearInterval(counter);
        }
        setCounts((prev) => {
          const updated = [...prev];
          updated[index] = Math.floor(start);
          return updated;
        });
      }, 16);
    });
  }, []);

  return (
    <div className="bg-white rounded-2xl p-10 mt-20 shadow-sm grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
      {stats.map((stat, index) => (
        <div key={index}>
          <h3 className="text-3xl md:text-4xl  text-primary">
            {stat.prefix || ""}
            {counts[index].toLocaleString()}
            {stat.suffix}
          </h3>
          <p className="text-gray-500 mt-2 text-sm md:text-base">
            {stat.label}
          </p>
        </div>
      ))}
    </div>
  );
}
