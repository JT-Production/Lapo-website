"use client";
import Link from "next/link";
import React from "react";

export default function ProductCTA() {
  return (
    <section className="mt-24  w-full  ">
      <div
        className="
          bg-[#E58600] 
          rounded-[40px] 
          flex justify-center items-center
          text-white 
          w-full
        h-[600px]
          text-center
        "
      >
        <div>
          {/* Title */}
          <h2 className="text-3xl md:text-4xl  leading-snug">
            Unlock new financial possibilities <br /> with us
          </h2>

          {/* Subtitle */}
          <p className="mt-4  text-lg opacity-90 max-w-2xl mx-auto">
            Explore our diverse saving options tailored for personal, business,
            and educational needs.
          </p>

          {/* Buttons */}
          <div className="mt-8 flex justify-center gap-4 flex-wrap">
            {/* Contact Us Button */}
            <Link
            href={"/contact"}
              className="
              bg-black text-white 
              px-6 py-3 rounded-xl 
              text-sm md:text-base cursor-pointer
              transition hover:opacity-80
            "
            >
              Contact Us
            </Link>

            {/* Download App Button */}
            <button
              className="
              bg-white text-black 
              px-6 py-3 rounded-xl cursor-pointer
              text-sm md:text-base 
              transition hover:bg-gray-200
            "
            >
              Download The LAPO MfB App
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
