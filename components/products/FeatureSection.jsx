"use client";

import React from "react";
import Image from "next/image";

export default function FeaturesSection() {
  return (
    <section className="px-5 md:px-20 lg:px-32 py-20 bg-[#F3F3F3]">
      {/* TITLE */}
      <div className="text-center mb-12">
        <h2 className="text-3xl md:text-4xl ">
          Features That give you freedom
        </h2>
        <p className="text-gray-500 mt-2">
          Manage your finances effortlessly, wherever you are.
        </p>
      </div>

      {/* MAIN CARD */}
      <div
        className="
          bg-white rounded-3xl shadow-md 
          p-8 md:p-14 
          flex flex-col md:flex-row 
          items-center justify-between 
          gap-12 md:gap-20
        "
      >
        {/* LEFT TEXT */}
        <div className="flex-1 md:pl-6">
          <h3 className="text-2xl md:text-3xl  mb-3">Easy Transfers</h3>
          <p className="text-gray-500 text-sm md:text-base leading-relaxed max-w-sm">
            Send and receive money in seconds – no hassle, no stress.
          </p>
        </div>

        {/* RIGHT IMAGE */}
        <div className="flex-1 flex justify-center">
          <Image
            src="https://res.cloudinary.com/dbpjskran/image/upload/v1764602349/SUCCESS_PAGE-left_1_hljblk.png"
            alt="Transfers feature"
            width={450}
            height={450}
            className="
              object-contain 
              w-[230px] md:w-[330px] lg:w-[420px]
              rotate-6
            "
          />
        </div>
      </div>
    </section>
  );
}
