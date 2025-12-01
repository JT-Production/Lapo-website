"use client";
import React from "react";
import Link from "next/link";

export default function PremiumSupport() {
  return (
    <div
      className="bg-[#002618] text-white rounded-[40px] p-10 md:p-16 mt-24"
      data-aos="fade-up"
    >
      <h2 className="text-3xl md:text-4xl font-semibold mb-6">
        Premium customer support
      </h2>

      <p className="text-gray-200 text-lg leading-relaxed max-w-4xl mb-8">
        Enjoy the personalized service you need at LAPO Microfinance Bank,
        including long-term business financial planning and extended-hours
        access to our specialized business service team.
      </p>

      <ul className="text-lg space-y-6 mb-10">
        <li className="list-disc ml-6">
          One combined monthly statement for all of your business accounts
        </li>
        <li className="list-disc ml-6">
          Extended-hours access to our specialized business service team
        </li>
      </ul>

      <Link
        href="/contact"
        className="inline-block bg-white text-black px-8 py-3 rounded-xl shadow-sm text-lg"
      >
        Contact Us
      </Link>
    </div>
  );
}
