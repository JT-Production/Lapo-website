"use client";
import React, { useEffect, useState } from "react";
import Navbar from "./Navbar";
import Image from "next/image";
import heroImg from "../assets/images/dashboard.png";
import googlePlay from "../assets/images/googleplay.png";
import appstore from "../assets/images/appstore.png";
import { GoArrowDownRight, GoArrowUpRight } from "react-icons/go";
import cbn from "../assets/images/cbn.png";
import mascot from "../assets/images/hero-mascot.png";
import { VscVerifiedFilled } from "react-icons/vsc";
import phone from "../assets/images/phonee.png";
import oldwoman from "../assets/images/oldwoman.png";

export default function Hero() {
  const image = [mascot, phone, oldwoman];
  const [imageUrl, setImageUrl] = useState(mascot);
  const [change, setChange] = useState(false);
  const [yearsCount, setYearsCount] = useState(0);
  const [revenueCount, setRevenueCount] = useState(0);
  const [usersCount, setUsersCount] = useState(0);

  useEffect(() => {
    let index = 0;
    const interval = setInterval(() => {
      setChange(true);
      setTimeout(() => {
        index = (index + 1) % image.length;
        setImageUrl(image[index]);
        setChange(false);
      }, 300);
    }, 5000);
   
    setImageUrl(mascot);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const countUp = (target, setter, duration = 2000) => {
      let start = 0;
      const increment = target / (duration / 16);
      const timer = setInterval(() => {
        start += increment;
        if (start >= target) {
          setter(target);
          clearInterval(timer);
        } else {
          setter(Math.floor(start));
        }
      }, 16);
    };

    countUp(30, setYearsCount);
    countUp(25, setRevenueCount);
    countUp(16, setUsersCount);
  }, []);

  return (
    <div
      className="h-screen "
      style={{
        backgroundImage:
          "linear-gradient(rgba(0,0,0,.05) 1px, transparent 1px), linear-gradient(90deg, rgba(0,0,0,.05) 1px, transparent 1px)",
        backgroundSize: "60px 60px",
      }}
    >
      <Navbar />
      <div className="grid grid-cols-4 gap- lg:mx-30 md:10 mx-5 items-end">
        <div className="flex flex-col justify-between h-[450px] w-[400px]">
          <div className="">
            <h1 className="text-4xl md:text-3xl leading-tight z-30">
              Open your{" "}
              <span className="inline-block relative">
                <span className="invisible">Dreamm</span>
                <span
                  className="absolute left-1/2 top-0 -translate-x-1/2 -translate-y-1/2 px-3 py-1 rounded-md font-bold text-white bg-primary shadow-md -rotate-4 sm:-rotate-4 -translate-y-1 sm:-translate-y-2 whitespace-nowrap"
                  style={{ transformOrigin: "50% 50%" }}
                >
                  Dream
                </span>
              </span>{" "}
              Account {/* <br className="hidden md:block" /> */}
              with Cards & Online Banking
            </h1>{" "}
            <p className="text-zinc-400">
              Empowering individuals, businesses, and communities with tailored
              financial solutions for over 30 years
            </p>
          </div>
          <div className="space-y-4">
            <div className="flex gap-2">
              <Image
                src={googlePlay}
                alt="Google Play Store"
                width={1000}
                height={1000}
                className="h-12 w-fit object-contain"
              />
              <Image
                src={appstore}
                alt="Apple App Store"
                width={1000}
                height={1000}
                className="h-12 w-fit  object-contain"
              />
            </div>
            <Image
              src={cbn}
              alt="CBN Licensed"
              width={1000}
              height={1000}
              className="h- w-78  object-contain mix-blend-multiply"
            />
          </div>
        </div>
        {/* hero image */}
        <div className="col-span-2 ">
          <Image
            src={imageUrl}
            alt="mascot"
            width={1000}
            height={1000}
            style={{ width: "900px" }}
            className={` object-contain h-[600px] `}
          />

          {/* Card 1 */}
          <div
            className="bg-white absolute top-[500px] right-98 w-fit p-5 px-6 rounded-lg flex items-start gap-8 shadow-2xl card animate-bounce"
            style={{ animationDuration: "7s" }}
          >
            <div className="flex flex-col gap-2">
              <p className="text-sm">Total Income</p>
              <p className="text-3xl text-secondary">₦93,560.00</p>
            </div>
            <span className="p-3 bg-secondary rounded-4xl">
              <GoArrowUpRight className=" text-white " />
            </span>
          </div>
          {/* Card 2 */}
          <div
            className="bg-white absolute top-92 left-98 w-fit p-5 px-6 rounded-lg flex items-start gap-8 shadow-2xl card animate-bounce"
            style={{ animationDuration: "5s", animationDelay: "0.5s" }}
          >
            <div className="flex flex-col gap-2">
              <p className="text-sm">Total Expenses</p>
              <p className="text-3xl text-primary">₦87,560.00</p>
            </div>
            <span className="p-3 bg-primary rounded-4xl">
              <GoArrowDownRight className=" text-white " />
            </span>
          </div>
        </div>
        <div>
          <div className="flex flex-col gap-12 bg-amber-00 h-[450px] items-center ">
            <div>
              <p className="text-5xl text-center font-bold text-primary  mb-2">
                {yearsCount}+
              </p>

              <div className="flex gap-1 items-center">
                <p>Years of Service</p>
              </div>
            </div>
            <div className="flex flex-col items-center">
              <p className="text-5xl font-bold text-primary  mb-2">${revenueCount}M+</p>
              <div className="flex gap-1 items-center">
                <p className=" ">Yearly Revenue</p>
              </div>
            </div>
            <div className="flex flex-col items-center">
              <p className="text-5xl font-bold text-primary  mb-2">{usersCount}M</p>

              <div className="flex gap-1 items-center">
                <p>Total Users</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
