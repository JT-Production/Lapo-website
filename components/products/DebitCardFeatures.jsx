"use client";

import Image from "next/image";
import React from "react";

export default function DebitCardFeatures() {
  const features = [
    {
      title: "Access your funds anytime, anywhere",
      desc: "Start saving with as little as possible, making financial security accessible to everyone.",
      img: "https://res.cloudinary.com/dbpjskran/image/upload/v1764604484/81b9250ec9bb8b6c90475f898f7048bc1c14da7f_fzqmkb.png",
    },
    {
      title: "Convenient cashless payments",
      desc: "Embrace the future of payments and experience the speed, convenience, and hygiene benefits of a seamless contactless payment solution.",
      img: "https://res.cloudinary.com/dbpjskran/image/upload/v1764604381/020e883af2914757c8135bf7ee734b22b2ef71ba_ugwiuc.png",
    },
    {
      title: "Enhanced security",
      desc: "Your debit card features EMV chip technology, PIN authentication, and zero-liability protection, ensuring safe and secure transactions for peace of mind.",
      img: "https://res.cloudinary.com/dbpjskran/image/upload/v1764604379/f321dfb335a244f3caed2e96293908996957594b_wjjoeg.png",
    },
    {
      title: "Exclusive Discounts & Rewards",
      desc: "Enjoy special offers, cashback, and discounts from partner merchants.",
      img: "https://res.cloudinary.com/dbpjskran/image/upload/v1764604379/7fc9d90df860571873ef7af5c3aa933c8da33ed3_gcu6xw.png",
    },
  ];

  return (
    <section className="px-5 py-20 bg-[#F3F3F3]">
      {/* TITLE */}
      <h2 className="text-center text-3xl md:text-4xl  mb-14">
        Why Choose the LAPO MfB Debit <br className="hidden md:block" /> Card?
      </h2>

      {/* GRID */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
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
