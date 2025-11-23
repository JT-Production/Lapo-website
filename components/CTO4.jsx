"use client";
import React, { useState } from "react";
import { GoDotFill } from "react-icons/go";
import phone from "../assets/images/Phone Image.png";
import Image from "next/image";
import bg from "../assets/images/bgcto.png";
import reach from "../assets/images/reach.png";
import star from "../assets/images/star.png";

export default function CTO4() {
  const [openIndex, setOpenIndex] = useState(0);

  const items = [
    {
      id: 1,
      title: "Personalized Financial Insights",
      content:
        "Receive tailored insights and recommendations based on your spending habits, helping you make smarter financial decisions.",
    },
    {
      id: 2,
      title: "Bill Payment Reminders",
      content:
        "Never miss a due date again with timely bill payment reminders.",
    },
    {
      id: 3,
      title: "Peer-to-Peer Transfers",
      content: "Easily send and receive money from friends and family.",
    },
  ];

  const toggleAccordion = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };
  return (
    <div className="mx-30 mt-30">
      <div className="grid grid-cols-2 gap-10">
        <div className="relative w-full h-[620px]">
          {/* background image using imported bg */}
          <div
            className="absolute inset-0 bg-no-repeat bg-cover bg-center"
            style={{ backgroundImage: `url(${bg.src})` }}
          />
          {/* overlay/foreground image */}
          <Image
            src={reach}
            alt="reach image"
            width={500}
            height={1000}
            className="absolute left-6 top-1/2 transform -translate-y-1/2"
          />
          <Image
            src={star}
            alt="star image"
            width={300}
            height={100}
            className="absolute top-10 right-10"
          />
        </div>
        {/* Text */}
        <div>
          <span className=" px-1.5 py-0.5 rounded-3xl border border-primary text-primary text-sm flex w-fit items-center justify-center">
            <GoDotFill className="text-primary" />
            Features
          </span>
          <p className="text-6xl w-[500px] ">
            Our payment system is easy to start using.
          </p>
          <p className="text-zinc-500 mt-5">
            Its easy setup ensures businesses can start using it effortlessly,
            making financial management more straightforward and reliable.
          </p>

          {items.map((item, index) => (
            <div
              key={item.id}
              className=" rounded-2xl p-4 shadow-sm bg-white mb-2 mt-5"
              onClick={() => toggleAccordion(index)}
            >
              <button className="w-full flex justify-between items-center text-left text-lg font-medium">
                <span className="flex items-center gap-3">
                  <span className="bg-primary text-white w-7 h-7 flex items-center justify-center rounded-full text-md">
                    {item.id}
                  </span>
                  {item.title}
                </span>
                <span>{openIndex === index ? "−" : "+"}</span>
              </button>

              <div
                className={`transition-all duration-300 overflow-hidden ${
                  openIndex === index
                    ? "max-h-40 opacity-100 mt-3"
                    : "max-h-0 opacity-0"
                } text-gray-600 px-10`}
              >
                {openIndex === index && (
                  <div className="mt-3 text-gray-600 ">
                    {item.content}
                  </div>
                )}
              </div>    
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
