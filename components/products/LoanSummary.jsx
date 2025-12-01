"use client";
import React from "react";

export default function LoanSummary({ items }) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 pt-20 pb-10">
      {items.map((item, index) => (
        <div
          key={index}
          className="bg-[#002618] text-white p-8 py-20 rounded-4xl flex flex-col items-center text-center h-full"
          data-aos="fade-up"
        >
          <p className="text-2xl md:text-3xl  mb-3">{item.value}</p>
          <p className="text-gray-300 text-sm md:text-base">{item.label}</p>
        </div>
      ))}
    </div>
  );
}
