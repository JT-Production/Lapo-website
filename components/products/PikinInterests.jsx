"use client";
import React from "react";

export default function PikinInterest() {
  return (
    <div className="bg-white rounded-3xl p-8 shadow-sm" data-aos="fade-left">
      {/* IMAGE ON TOP */}
      <img
        src="https://res.cloudinary.com/dbpjskran/image/upload/v1764529312/41622fdc47ea2513add0e93cff776b72adae8e93_qwdegd.png"
        alt="interest"
        className="w-[260px] mx-auto mb-6 object-contain"
      />

      {/* TEXT UNDER IMAGE */}
      <h2 className="text-2xl mb-4">Savings Plans Interest Rate</h2>

      <ul className="list-disc list-inside text-gray-700 text-lg space-y-3">
        <li>Interest on Savings : 4.05% per annum</li>
        <li>A chance for your Child / Ward to win LAPO MfB LTD Scholarship</li>
        <li>Available to both New & Existing Groups and Individuals Clients</li>
        <li>Minimum Monthly Accumulated Savings of ₦5,000</li>
      </ul>
    </div>
  );
}
