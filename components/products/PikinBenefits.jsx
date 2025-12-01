"use client";
import React from "react";

export default function PikinBenefits() {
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
          <li>N200 Initial deposit & minimum account balance</li>
          <li>Interest on Savings: 4.05% per annum</li>
          <li>
            Savings Plan Account can be opened at any LAPO MfB branch nationwide
          </li>
          <li>
            A chance for your Child / Ward to win LAPO MfB LTD Scholarship
          </li>
          <li>Minimum Monthly Accumulated Savings of ₦5,000</li>
          <li>
            Available to both New & Existing Groups and Individual Clients
          </li>
          <li>Easy access to your Account</li>
          <li>
            Payments can be made anywhere nationwide with our Pocket Money
            banking service
          </li>
          <li>Expert financial advice</li>
        </ul>
      </div>
    </div>
  );
}
