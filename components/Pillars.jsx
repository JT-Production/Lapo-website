"use client";

import Image from "next/image";
import React from "react";

export default function ESGPillars() {
  const items = [
    {
      title: "Environmental Protection",
      image:
        "https://res.cloudinary.com/dbpjskran/image/upload/v1764648921/6aea82c8f05ebea9235c59a553275297dc6c8ba0_quorrv.png",
      text: "We implement various initiatives towards the protection and preservation of our environment through environmentally friendly products and services.",
    },
    {
      title: "Social Support",
      image:
        "https://res.cloudinary.com/dbpjskran/image/upload/v1764648922/c9600d2c25131d1b82987b6feec8ba86a5a652ed_cjpitm.png",
      text: "We provide social protection and support programs focused on health, education, and economic empowerment for our clients and communities.",
    },
    {
      title: "Institutional Strengthening",
      image:
        "https://res.cloudinary.com/dbpjskran/image/upload/v1764648921/b32aa8fe83aae8d7560ed1d25d5257b3a96acb5a_o2c6rs.png",
      text: "Our Board committee drives the ESG process and ensures that a well-developed long-term strategy that encompasses all ESG issues is implemented.",
    },
  ];

  return (
    <section className="mt-16">
      <div className="grid md:grid-cols-3 gap-10">
        {items.map((item, i) => (
          <div key={i} className="flex flex-col">
            {/* IMAGE */}
            <div className="w-full h-60 md:h-64 rounded-xl overflow-hidden">
              <Image
                src={item.image}
                alt={item.title}
                width={600}
                height={400}
                className="w-full h-full object-cover"
              />
            </div>

            {/* TITLE */}
            <h3 className="mt-4 text-xl font-semibold text-primary">
              {item.title}
            </h3>

            {/* TEXT */}
            <p className="text-gray-600 mt-2 text-sm leading-relaxed">
              {item.text}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
