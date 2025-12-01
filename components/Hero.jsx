"use client";
import React, { useEffect, useState } from "react";
import Navbar from "./Navbar";
import Image from "next/image";
import googlePlay from "../assets/images/googleplay.png";
import appstore from "../assets/images/appstore.png";
import { GoArrowDownRight, GoArrowUpRight } from "react-icons/go";
import cbn from "../assets/images/cbn.png";
import mascot from "../assets/images/hero-mascot.png";
import phone from "../assets/images/phonee.png";
import oldwoman from "../assets/images/oldwoman.png";
import AOS from "aos";
import "aos/dist/aos.css";

export default function Hero() {
  // const image = [mascot, phone, oldwoman];
  const image = [
    { image: mascot, alt: "text" },
    { image: phone, alt: "text" },
    { image: oldwoman, alt: "text" },
  ];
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
        setImageUrl(image[index].image);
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

  useEffect(() => {
    AOS.init({ duration: 2000, once: true });
  }, []);
  const imageData = {
    [mascot.src]: "Mascot illustration representing the brand",
    [phone.src]: "Mobile banking phone interface",
    [oldwoman.src]: "Elderly woman smiling while using banking services",
  };

  return (
    <div
      className="lg:h-screen "
      style={{
        backgroundImage:
          "linear-gradient(rgba(0,0,0,.05) 1px, transparent 1px), linear-gradient(90deg, rgba(0,0,0,.05) 1px, transparent 1px)",
        backgroundSize: "60px 60px",
      }}
    >
      <Navbar />
      <div className="grid lg:grid-cols-4 md:grid-cols-3 gap- lg:mx-30 md:10 mx-5 items-center  pt-20">
        <div className="flex flex-col md:justify-between h-[450px] w-[300px] max-w-[400px] md:w-[400px] justify-center gap-10">
          <div className="bg-amber-00 w-[340px] md:w-auto" data-aos="fade-left">
            <h1 className="text-3xl md:text-3xl leading-tight z-30 text-center md:text-start">
              Open your{" "}
              <span className="inline-block relative animate-bounce">
                <span className="invisible">Dreamm</span>
                <span
                  className="absolute left-1/2 top-0 -translate-x-1/2 -translate-y-1/2 px-3 py-1 rounded-md font-bold text-white bg-primary shadow-md -rotate-4 sm:-rotate-4 -translate-y-2 sm:-translate-y-2 whitespace-nowrap"
                  style={{ transformOrigin: "50% 50%" }}
                >
                  Dream
                </span>
              </span>{" "}
              Account {/* <br className="hidden md:block" /> */}
              with Cards & Online Banking
            </h1>{" "}
            <p className="text-zinc-400 text-sm md:text-md">
              Empowering individuals, businesses, and communities with tailored
              financial solutions for over 30 years
            </p>
          </div>
          <div
            className="md:space-y-4 mt-2 bg-amber-00 w-[350px] md:w-auto flex flex-col md:items-start items-center mb-5"
            data-aos="fade-up"
          >
            <div className="flex gap-2">
              <Image
                src={googlePlay}
                alt="Google Play Store"
                width={1000}
                height={1000}
                className="h-12 w-52 md:w-fit object-contain"
              />
              <Image
                src={appstore}
                alt="Apple App Store"
                width={1000}
                height={1000}
                className="h-12 w-52 md:w-fit  object-contain"
              />
            </div>
            <Image
              src={cbn}
              alt="CBN Licensed"
              width={1000}
              height={1000}
              className="h- w-78  object-contain mix-blend-luminosity"
            />
          </div>
        </div>
        {/* hero image */}
        <div className="col-span-2 place-self-start  max-w-[300px] md:max-w-full bg-amber-00">
          <Image
            src={imageUrl}
            alt={imageData[imageUrl.src] || "Banking hero image"}
            width={1000}
            height={1000}
            // style={{ width: "900px" }}
            className={` object-contain md:h-[600px] h-[500px] bg-amber-00`}
            data-aos="fade-in"
            data-aos-duration="4000"
          />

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
          {/* Card 2 */}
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
        <div className="md:col-span-2 lg:col-span-1 col-span-1 md:w-[800px] lg:w-auto w-full bg-amber-00 md:mt-10 lg:mt-0 mt-0">
          <div className="flex lg:flex-col gap-5 md:gap-12 bg-amber-00 lg:h-[450px] bg-amber-00 w-full items-center justify-center  bg-amber-00 mt-10">
            <div data-aos="fade-right" data-aos-duration="1000">
              <p className="md:text-5xl text-4xl text-center font-bold text-primary  mb-2">
                {yearsCount}+
              </p>

              <div className="flex gap-1 items-center">
                <p className=" md:text-md text-sm">Years of Service</p>
              </div>
            </div>
            <div
              className="flex flex-col items-center"
              data-aos="fade-right"
              data-aos-duration="2000"
            >
              <p className="md:text-5xl text-4xl font-bold text-primary  mb-2">
                ${revenueCount}M+
              </p>
              <div className="flex gap-1 items-center">
                <p className=" md:text-md text-sm">Yearly Revenue</p>
              </div>
            </div>
            <div
              className="flex flex-col items-center"
              data-aos="fade-right"
              data-aos-duration="4000"
            >
              <p className="md:text-5xl text-4xl font-bold text-primary  mb-2">
                {usersCount}M
              </p>

              <div className="flex gap-1 items-center">
                <p className=" md:text-md text-sm">Total Users</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
