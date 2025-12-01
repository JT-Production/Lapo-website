"use client";
import React from "react";

export default function AgricrBenefits() {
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
          <li>No Collateral</li>
          <li>Provides capital for farming activities</li>
          <li>Flexible repayment structure</li>
          <li>
            Training on basic financial management, business planning and
            customer relations
          </li>
          <li>Low Interest Rate</li>
          <li>Expert Financial Advice</li>
        </ul>
      </div>
    </div>
  );
}
