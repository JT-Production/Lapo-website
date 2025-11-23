"use client"
import React, { useEffect } from "react";
import people from "../assets/images/people.png";
import sucess from "../assets/images/sucess.png";
import poss from "../assets/images/pos.png";
import Image from "next/image";
import mock1 from "../assets/images/mock2.png";
import { GoDotFill } from "react-icons/go";
import AOS from "aos";
import 'aos/dist/aos.css';
export default function Bento() {
     useEffect(() => {
      AOS.init({ duration: 2000,once: true });

  }, []);
  return (
    <div className="mx-30 mt-40">
      <div className="grid grid-cols-3 gap-5">
        <div className=" rounded-2xl p-10 flex gap-5 justify-between items-end col-span-2 h-[500px] relative overflow-hidden" data-aos="fade-right">
          <div className="absolute inset-0 bg-black/50 z-0"></div>
          <div className="relative z-10">
            <p className="text-5xl text-white">
              Serving Nigerians for More Than 30 Years
            </p>
            <p className="text-white ">
              Whether day or night, you can access your funds with ease through
              our always-available banking services.
            </p>
          </div>
          <Image
            src={people}
            alt="people"
            className="absolute inset-0 w-full h-full object-cover object-top -z-10 "
          />
        </div>
        <div className="bg-[#012413] rounded-2xl pt-8 px-8 flex flex-col gap-5    justify-between items-cente" data-aos="fade-down">
          <p className="text-4xl text-white ">Instant Transfers</p>
          <p className="text-white text-start">
            Send and receive money in seconds. Move funds between your accounts
            or to others, swiftly and securely.
          </p>
          <center>
            <Image src={sucess} alt="sucess" className="w-64" />
          </center>
        </div>
        <div className="bg-[#d87c00] rounded-2xl p-10 flex  gap-5 justify-center col-span-3" data-aos="fade-in">
          <div>
            <p className="text-4xl text-white">
              Accept <span className="text-[#012413]"> payments instantly</span>{" "}
              — built for speed, security, and unstoppable reliability.
            </p>
            <ul className="flex flex-col gap-2 mt-5 text-white">
              <li>
                Transparent Pricing – Fair rates with zero hidden charges.
              </li>
              <li>
                Instant Settlements – Get your money the moment a payment is
                made.
              </li>
              <li>
                24/7 Support & Smooth Integration – Always active, always
                seamless.
              </li>
              <li>
                Accept Any Payment – Cards, transfers, wallets — no
                restrictions.
              </li>
            </ul>
          </div>
          <Image
            src={
              "https://res.cloudinary.com/dmvwjmy23/image/upload/v1763831489/pos_fvinpr.png"
            }
            width={1000}
            height={1000}
            alt="pos"
            className="h-88 object-cover rounded-2xl"
          />
        </div>
        <div className="bg-[#012413] rounded-2xl p-10 flex flex-col gap-5 justify-cente c" data-aos="fade-right">
          <div className="">
            {/* <p className="text-7xl text-white">Total Control, One App</p> */}
            <p className="text-white text-3xl">USSD Payment <br /> Options</p>
            <ol className="text-white mt-5 space-y-4">
              <li className="flex gap-2  items-center">
                {" "}
                <GoDotFill />
                Transfer{" "}
              </li>
              <li className="flex gap-2 items-center">
                {" "}
                <GoDotFill /> Bills Payment
              </li>
              <li className="flex gap-2 items-center">
                {" "}
                <GoDotFill />
                Balance Enquiry
              </li>
              <li className="flex gap-2 items-center">
                {" "}
                <GoDotFill />
                Airtime, Data Purchase and More!
              </li>
            </ol>
          </div>
        </div>
        <div className="bg-[#012413] rounded-2xl p-10 flex gap-5 justify-start col-span-2" data-aos="fade-left">
          <div className="">
            <p className="text-3xl text-white mb-3">
              Total <span className="text-primary">Control</span>, One App
            </p>
            <p className="text-white w-98">
              Take full command of your debit and credit cards with the LAPO MFB
              app. Enable or disable your cards instantly, monitor every
              transaction in real time, and set spending limits with ease — all
              secured by advanced protection.
            </p>
          </div>
          <Image
            src={mock1}
            alt="card"
            className="h-72  rounded-2xl object-contain"
          />
        </div>
      </div>
    </div>
  );
}
