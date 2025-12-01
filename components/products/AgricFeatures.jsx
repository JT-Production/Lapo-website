"use client";
import React from "react";

export default function AgricFeatures() {
  return (
    <div className="bg-white rounded-3xl p-8 shadow-sm" data-aos="fade-left">
      {/* IMAGE ON TOP */}
      <img
        src="https://res.cloudinary.com/dbpjskran/image/upload/v1764529312/41622fdc47ea2513add0e93cff776b72adae8e93_qwdegd.png"
        alt="interest"
        className="w-[260px] mx-auto mb-6 object-contain"
      />

      {/* TEXT UNDER IMAGE */}
      <h2 className="text-2xl mb-4">Features</h2>

      <ul className="list-disc list-inside text-gray-700 text-lg space-y-3">
        <li>Facility range: N50,000 (minimum) to N5,000,000 (maximum)</li>
        <li>Methodology: Individual, group and corporate</li>
        <li>Duration: 1–12 months</li>
        <li>Grace period: 30–60 days</li>
        <li>
          Prospective clients must be practicing farmers with verifiable
          evidence of existing farm investments.
        </li>
      </ul>
    </div>
  );
}
