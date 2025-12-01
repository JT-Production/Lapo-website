"use client";

import Image from "next/image";
import React from "react";

export default function SaveFeatures() {
  const features = [
    {
      title: "Lowest entry balance",
      desc: "Start saving with as little as possible, making financial security accessible to everyone.",
      img: "https://res.cloudinary.com/dbpjskran/image/upload/v1764611378/f1663b5ec213bb9e1b9201717395c7a5def447ea_u9pgat.png",
    },
    {
      title: "Easy access to your funds",
      desc: "Enjoy seamless withdrawals through our Mobile App, Debit Card, and ATM services whenever you need cash.",
      img: "https://res.cloudinary.com/dbpjskran/image/upload/v1764611378/7fc9d90df860571873ef7af5c3aa933c8da33ed3_1_qxk842.png",
    },
    {
      title: "Tailored to your needs",
      desc: "Choose from a variety of savings options, whether you are saving for a child’s  future, a big investment, or just everyday expenses.",
      img: "https://res.cloudinary.com/dbpjskran/image/upload/v1764611378/7fc9d90df860571873ef7af5c3aa933c8da33ed3_1_qxk842.png",
    },
  ];

  return (
    <section className="px-5 py-20 bg-[#F3F3F3]">
      {/* TITLE */}
      <h2 className="text-center text-3xl md:text-4xl  mb-14">
        Unlock Your Financial Potential with <br className="hidden md:block" />{" "}
        Our Savings
      </h2>

      {/* GRID */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {features.map((item, index) => (
          <div
            key={index}
            className="bg-[#002414] rounded-3xl p-8 flex flex-col justify-between h-full text-white"
          >
            <div>
              <h3 className="text-xl font-semibold text-primary mb-3">
                {item.title}
              </h3>
              <p className="text-gray-300 text-sm leading-relaxed">
                {item.desc}
              </p>
            </div>

            <div className="mt-10 w-full flex justify-center">
              <Image
                src={item.img}
                alt={item.title}
                width={300}
                height={300}
                className="object-contain"
              />
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
