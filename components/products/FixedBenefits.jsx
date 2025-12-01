"use client";
import React from "react";

export default function FixedBenefits() {
  return (
    <div
      className="bg-white rounded-3xl p-8 shadow-sm flex flex-col gap-6 h-full"
      data-aos="fade-right"
    >
      <img
        src="https://res.cloudinary.com/dbpjskran/image/upload/v1764526025/24036cfd170d24e93f3e29c6f4e219cb32e08589_uzfmsm.png"
        alt="benefits"
        className="w-full h-80"
      />

      <div className="flex-1">
        <h2 className="text-2xl  mb-3">Benefits</h2>

        <ul className="list-disc list-inside text-gray-600 text-lg leading-relaxed space-y-1">
          <li>Highly competitive interest rate</li>
          <li> Available to Individuals, Groups and Associations</li>
          <li> Easy access to your Account</li>
          <li>
            You are able to secure and grow funds that are not for immediate use
          </li>
          <li>Expert financial advice</li>
        </ul>
      </div>
    </div>
  );
}
