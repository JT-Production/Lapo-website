"use client";
import React from "react";

export default function ProductInterest() {
  return (
    <div
      className="bg-white rounded-3xl p-8 shadow-sm flex flex-col md:flex-row items-center gap-6"
      data-aos="fade-left"
    >
      <div className="flex-1">
        <h2 className="text-2xl  mb-3">Savings Plans Interest Rate</h2>

        <ul className="list-disc list-inside text-gray-600 text-lg ">
          <li>Competitive interest rate</li>
        </ul>
      </div>

      <img
        src="https://res.cloudinary.com/dbpjskran/image/upload/v1764529312/41622fdc47ea2513add0e93cff776b72adae8e93_qwdegd.png"
        alt="interest"
        className="w-[140px] md:w-[180px]"
      />
    </div>
  );
}
