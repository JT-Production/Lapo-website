"use client";
import React from "react";
import { FiArrowUpRight } from "react-icons/fi";

const products = [
  {
    title: "Fixed Deposit Account",
    desc: "The Savings Plan Account is designed for individuals and groups who wish to save funds...",
    image:
      "https://res.cloudinary.com/dbpjskran/image/upload/v1764543264/be905f9ff0ab820e923ca5cc6445f750f54733ed_lniijy.jpg",
  },
  {
    title: "Fixed Deposit Account",
    desc: "The Savings Plan Account is designed for individuals and groups who wish to save funds...",
    image:
      "https://res.cloudinary.com/dbpjskran/image/upload/v1764543273/5d9de903a71fb514599c66ec2c2df357fbc4e094_o8wxb0.jpg",
  },
  {
    title: "Fixed Deposit Account",
    desc: "The Savings Plan Account is designed for individuals and groups who wish to save funds...",
    image:
      "https://res.cloudinary.com/dbpjskran/image/upload/v1764543270/a5c9a2df4c7a61bb886c4fcb510d505d4adb6800_oi1awm.jpg",
  },
];

export default function RelatedProducts() {
  return (
    <div className="mt-28">
      <h2 className="text-3xl  text-center mb-14">Related Savings Products</h2>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 px-4 md:px-10">
        {products.map((p, i) => (
          <div
            key={i}
            className="relative group overflow-hidden rounded-3xl shadow-md cursor-pointer"
          >
            {/* IMAGE */}
            <img
              src={p.image}
              alt={p.title}
              className="w-full h-[700px] object-cover transition-all duration-700 group-hover:scale-110"
            />

            {/* DARK OVERLAY */}
            <div className="absolute inset-0 bg-black/40 group-hover:bg-black/50 transition-all duration-500"></div>

            {/* CONTENT */}
            <div className="absolute bottom-6 left-6 right-6 text-white z-20">
              <h3 className="text-xl font-bold">{p.title}</h3>
              <p className=" opacity-90 mt-2 max-w-xs text-lg">{p.desc}</p>
            </div>

            <div className="absolute top-5 right-5 z-30">
              <div
                className="
      group flex items-center gap-2 bg-white text-black 
      rounded-full px-3 py-2
      transition-all duration-500 overflow-hidden
      w-12 h-12 hover:w-36
      shadow-md cursor-pointer
    "
              >
                {/* ICON — always visible */}
                <FiArrowUpRight className="text-xl shrink-0 z-20" />

                {/* TEXT — only shows on hover */}
                <span
                  className="
        opacity-0 group-hover:opacity-100 
        transition-opacity duration-300 text-sm whitespace-nowrap
      "
                >
                  Learn More
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
