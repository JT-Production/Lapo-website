"use client";
import Link from "next/link";
import React, { useState } from "react";
import { FiChevronUp } from "react-icons/fi";

export default function ProductFAQ({ title, subtitle, faqs }) {
  const [openIndex, setOpenIndex] = useState(null);

  const toggle = (i) => {
    setOpenIndex(openIndex === i ? null : i);
  };

  return (
    <div className="mt-24">
      {/* TITLE */}
      <div className="text-center mb-10">
        <h2 className="text-3xl font-semibold">FAQs</h2>
        <p className="text-gray-600 mt-2">{subtitle}</p>
      </div>

      {/* FAQ LIST */}
      <div className="space-y-4">
        {faqs.map((faq, i) => (
          <div
            key={i}
            className="bg-[#FF9800] rounded-3xl px-6 py-7 cursor-pointer transition-all"
            onClick={() => toggle(i)}
          >
            <div className="flex justify-between items-center">
              <h3 className="text-white font-medium text-lg">{faq.question}</h3>

              <FiChevronUp
                size={28}
                className={`text-white bg-black rounded-full p-1 transition-transform duration-300 ${
                  openIndex === i ? "rotate-0" : "rotate-180"
                }`}
              />
            </div>

            {/* Expandable Answer */}
            <div
              className={`overflow-hidden transition-all duration-300 ${
                openIndex === i ? "max-h-40 mt-3" : "max-h-0"
              }`}
            >
              <p className="text-white text-sm leading-relaxed">{faq.answer}</p>
            </div>
          </div>
        ))}
      </div>

      {/* CONTACT */}
      <div className="text-center mt-16">
        <p className="text-gray-700 mb-3">Still have questions?</p>
        <Link href={"/contact"} className="bg-[#FF9800] cursor-pointer text-white px-6 py-2 rounded-xl">
          Contact us
        </Link>
      </div>
    </div>
  );
}
