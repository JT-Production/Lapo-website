"use client";
import React, { useEffect } from "react";
import "aos/dist/aos.css";
import AOS from "aos";

export default function Grid() {
  const data = [
    {
      title: "Instant Account Setup",
      desc: "Customers can set up a bank account in minutes",
      image:
        "https://res.cloudinary.com/dmvwjmy23/image/upload/v1763831497/savings_satugb.png",
    },
    {
      title: "Real-Time Payments",
      desc: "Enables instant money transfers, both domestically and internationally",
      image:
        "https://res.cloudinary.com/dmvwjmy23/image/upload/v1763831489/digital_scriq2.png",
    },
    {
      title: "Automated Savings",
      desc: "Round up purchases or set regular transfers into a savings account",
      image:
        "https://res.cloudinary.com/dmvwjmy23/image/upload/v1763831494/loans_q3avl5.png",
    },
    // {
    //     title:"Instant Account Setup",
    //     desc: "Customers can set up a bank account in minutes",
    //      image: "https://res.cloudinary.com/dmvwjmy23/image/upload/v1763831497/savings_satugb.png",
    // },
  ];

  useEffect(() => {
    AOS.init({ duration: 2000, once: true });
  }, []);
  return (
    <div className="grid grid-cols-3 mx-30 mt-30 gap-5">
      {data.map((item, index) => (
        <div
          key={index}
          data-aos="fade-in"
          data-aos-duration="3000"
          className="bg-[#012413] p-2 flex justify-center items-center flex-col rounded-2xl shadow-xl max-w-[500px]"
        >
          <div className="  mb-5 ">
            <img
              src={item.image}
              alt={item.title}
              className="w-[500px] h-[350px] object-cover rounded-2xl rounded-b-none"
            />
          </div>
          <p className="text-lg text-white">{item.title}</p>
          <p className="text-center text-zinc-400 w-[280px] m-2 mb-4">
            {item.desc}
          </p>
          <button className="bg-primary rounded-lg px-5 py-2 text-lg text-white mb-5">
            Get started
          </button>
        </div>
      ))}
    </div>
  );
}
