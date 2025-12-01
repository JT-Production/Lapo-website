"use client";

import React from "react";
import { FaUsers } from "react-icons/fa6";

import { LuChartBar } from "react-icons/lu";
export default function WhyChooseApp() {
  // FEATURES DATA
  const features = [
    {
      icon: <FaUsers className="text-white text-xl" />,
      title: "Secure Transactions",
      desc: "Your data is protected with top-tier encryption.",
    },
    {
      icon: <FaUsers className="text-white text-xl" />,
      title: "Multiple Payment Options",
      desc: "Transfer funds, pay bills, and top up with various payment methods.",
    },
    {
      icon: <LuChartBar className="text-white text-xl" />,
      title: "User-Friendly Interface",
      desc: "Simple, intuitive, and easy to navigate.",
    },
    {
      icon: <FaUsers className="text-white text-xl" />,
      title: "Anytime, Anywhere Access",
      desc: "Get access to your money anytime you need it from anywhere.",
    },
    {
      icon: <FaUsers className="text-white text-xl" />,
      title: "Friendly human support",
      desc: "Need help? Chat with our friendly support team anytime, anywhere.",
    },
    {
      icon: <LuChartBar className="text-white text-xl" />,
      title: "Instant Notifications",
      desc: "Stay updated on all your transactions.",
    },
  ];

  return (
    <section className="px-5 md:px-20 lg:px-32 py-20 bg-[#F3F3F3]">
      {/* TITLE */}
      <div className="text-center mb-14">
        <h2 className="text-3xl md:text-4xl ">
          Why Choose LAPO MfB Mobile App?
        </h2>
      </div>

      {/* GRID */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {features.map((item, index) => (
          <div
            key={index}
            className="
              bg-white p-8 rounded-3xl shadow-sm 
              flex flex-col gap-4
            "
          >
            {/* ICON */}
            <div className="bg-[#E58600] h-12 w-12 rounded-full flex items-center justify-center">
              {item.icon}
            </div>

            {/* TITLE */}
            <h3 className="text-xl ">{item.title}</h3>

            {/* DESCRIPTION */}
            <p className="text-gray-500 text-sm leading-relaxed">{item.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
