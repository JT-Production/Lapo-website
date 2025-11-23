"use client";
import React, { useEffect } from "react";
import Navbar from "./Navbar";
import Image from "next/image";

import { GoArrowDownRight, GoArrowUpRight } from "react-icons/go";
import AOS from "aos";
import "aos/dist/aos.css";
export default function Hero() {
  useEffect(() => {
    AOS.init({ duration: 2000, once: true });
  }, []);
  return (
    <div
      className="h-[800px] hero"
      style={{
        
      }}
    >
      <Navbar />
      <div
        className={`lg:mx-30 mx-5 bg-amber-0 rounded-3xl flex flex-col justify-center`}
      >
        <div className="grid grid-cols-2 gap-3 pt-10">
          <div
            className="flex flex-col gap-2 justify-center mt-30"
            data-aos="fade-right"
          >
            <p className="text-7xl">Financial Partner for a Brighter Future</p>
            <p className="text-zinc-500">
              Empowering individuals, businesses, and communities with tailored
              financial solutions for over 30 years
            </p>
            <button className="bg-primary text-white px-5 py-2.5 w-fit rounded-4xl mt-2">
              Open an Account now
            </button>
            <div className="flex mt-2">
              <Image src={"https://res.cloudinary.com/dmvwjmy23/image/upload/v1763894674/googleplay_vyrheo.png"}  alt="img" width={1000} height={1000} className="w-42" />
              <Image src={"https://res.cloudinary.com/dmvwjmy23/image/upload/v1763894675/appstore_heboxt.png"} alt="img" width={1000} height={1000}  className="w-42" />
            </div>
          </div>

          <div className="">
            <div className="absolute ">
              <Image
                src={"https://res.cloudinary.com/dmvwjmy23/image/upload/v1763894676/Dashboard_2_so7z4w.png"}
                alt="hero"
                className="h-[700px] w-[700px]  object-contain card floating-xs "
                data-aos="fade-up"
                width={1000}
                height={1000}
              />
              {/* Card 1 */}
              <div className="bg-white absolute top-92 left-0 w-fit p-5 px-6 rounded-lg flex items-start gap-8 shadow-2xl card floating-sm">
                <div className="flex flex-col gap-2">
                  <p className="text-sm">Total Income</p>
                  <p className="text-3xl text-secondary">₦93,560.00</p>
                </div>
                <span className="p-3 bg-secondary rounded-4xl">
                  <GoArrowUpRight className=" text-white " />
                </span>
              </div>
              {/* Card 2 */}
              <div className="bg-white absolute top-62 left-98 w-fit p-5 px-6 rounded-lg flex items-start gap-8 shadow-2xl card floating-xs">
                <div className="flex flex-col gap-2">
                  <p className="text-sm">Total Expenses</p>
                  <p className="text-3xl text-primary">₦87,560.00</p>
                </div>
                <span className="p-3 bg-primary rounded-4xl">
                  <GoArrowDownRight className=" text-white " />
                </span>
              </div>
              {/* <div className="absolute top-72 left-20 w-fit p-5 px-6 rounded-lg flex items-start gap-8 shadow-2xl card floating-sm">
                <div className="flex flex-col gap-2">
                  <p className="text-sm">Net Profit</p>
                  <p className="text-3xl text-secondary">₦6,000.00</p>
                </div>
                <span className="p-3 bg-secondary rounded-4xl">
                  <GoArrowUpRight className=" text-white " />
                </span>
              </div> */}
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        .floating,
        .floating-sm,
        .floating-xs {
          will-change: transform, opacity;
          transform-origin: center;
          transition: transform 300ms ease;
        }
        .floating {
          animation: float 6s ease-in-out infinite;
        }
        .floating-sm {
          animation: float 5s cubic-bezier(0.4, 0, 0.2, 1) infinite;
          animation-delay: 0.2s;
        }
        .floating-xs {
          animation: float 4s cubic-bezier(0.4, 0, 0.2, 1) infinite;
          animation-delay: 0.4s;
        }
        .card {
          border-radius: 12px;
        }
        .card:hover {
          transform: translateY(-6px) scale(1.02);
          box-shadow: 0 20px 40px rgba(2, 6, 23, 0.12);
        }
        @keyframes float {
          0% {
            transform: translateY(0px) rotate(0.01deg);
            opacity: 1;
          }
          25% {
            transform: translateY(-10px) translateX(4px) rotate(-0.25deg);
            opacity: 0.98;
          }
          50% {
            transform: translateY(-18px) translateX(6px) rotate(-0.5deg);
            opacity: 1;
          }
          75% {
            transform: translateY(-10px) translateX(3px) rotate(0.25deg);
            opacity: 0.99;
          }
          100% {
            transform: translateY(0px) rotate(0.01deg);
            opacity: 1;
          }
        }
      `}</style>
    </div>
  );
}
