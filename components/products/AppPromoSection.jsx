"use client";
import Image from "next/image";
import React from "react";

import phone from "@/assets/images/phonee.png";
import googlePlay from "@/assets/images/googleplay.png";
import appstore from "@/assets/images/appstore.png";
import { GoArrowUpRight, GoArrowDownRight } from "react-icons/go";

export default function AppPromoSection() {
  return (
    <section className="bg-[#F3F3F3] py-20 md:py-28 relative overflow-hidden">
      {/* Heading */}
      <div className="text-center lg:px-4">
        <h1 className="text-3xl md:text-5xl  leading-tight">
          Your Money, <span className="text-primary">Your Way</span> – In
          <br className="hidden md:block" /> Just a Few Taps!
        </h1>

        <p className="mt-4 text-gray-600 text-sm md:text-base">
          Send money, pay bills, apply for loans, and save – all from one
          <br className="hidden md:block" />
          powerful app
        </p>

        {/* Store Buttons */}
        <div className="flex justify-center gap-4 mt-6">
          <Image
            src={googlePlay}
            alt="Google Play"
            className="h-12 w-auto object-contain"
          />
          <Image
            src={appstore}
            alt="App Store"
            className="h-12 w-auto object-contain"
          />
        </div>
      </div>

      {/* PHONE IMAGE */}
      <div className="relative flex justify-center mt-16 md:mt-20">
        <Image
          width={450}
          height={450}
          src="https://res.cloudinary.com/dbpjskran/image/upload/v1764601944/3762a01b24c0788343fb8a46809755cc8709cb27_ih7bqu.png"
          alt="Mobile App Preview"
          className="w-[260px] md:w-[420px] object-contain drop-shadow-xl"
        />

        {/* Floating card: Income */}
        {/* Card 1 */}
        <div
          className="bg-white absolute md:top-[500px] md:right-98 right-38 top-[800px] right[400px] w-fit md:p-5 md:px-6 p-3 rounded-lg flex items-start gap-8 shadow-2xl card animate-bounce"
          style={{ animationDuration: "7s" }}
          data-aos="fade-left"
        >
          <div className="flex flex-col gap-2">
            <p className="text-sm">Total Income</p>
            <p className="md:text-3xl text-2xl text-secondary">₦93,560.00</p>
          </div>
          <span className="md:p-3 p-2 bg-secondary rounded-4xl">
            <GoArrowUpRight className=" text-white " />
          </span>
        </div>

        {/* Floating card: Expenses */}
        <div
          className="bg-white absolute md:top-92 top-[550px] lg:left-98 md:left-[650px] left-44 w-fit md:p-5 md:px-6  p-3 rounded-lg flex items-start gap-8 shadow-2xl card animate-bounce"
          style={{ animationDuration: "5s", animationDelay: "0.5s" }}
        >
          <div className="flex flex-col gap-2">
            <p className="text-sm">Total Expenses</p>
            <p className="md:text-3xl text-2xl text-primary">₦87,560.00</p>
          </div>
          <span className="md:p-3 p-1 bg-primary rounded-4xl">
            <GoArrowDownRight className=" text-white " />
          </span>
        </div>
      </div>
    </section>
  );
}
