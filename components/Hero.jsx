import React from "react";
import Navbar from "./Navbar";
import Image from "next/image";
import heroImg from "../assets/images/Dashboard.png";
import googlePlay from '../assets/images/googleplay.png'
import appstore from '../assets/images/appstore.png'

export default function Hero() {
  return (
    <div className="h-screen">
      <Navbar />
      <div className="lg:mx-30 mx-5 bg-amber-0  rounded-3xl flex flex-col justify-center ">
        <div className="grid grid-cols-2 gap-3">
          <div className="flex flex-col gap-2  justify-center mt-30">
            <p className="text-7xl">Financial Partner for a Brighter Future</p>
            <p className="text-zinc-500">
              Empowering individuals, businesses, and communities with tailored
              financial solutions for over 30 years
            </p>
            <button className="bg-primary text-white px-5 py-2.5 w-fit rounded-4xl mt-2">
              Open an Account now
            </button>
            <div className="flex mt-2">
                <Image src={googlePlay} className="w-42"/>
                <Image src={appstore} className="w-42"/>
            </div>
          </div>
          <div className="">
            <div className="absolute ">
              <Image src={heroImg} className="h-[700px] w-[600px]  object-contain  " />
              {/* Card 1 */}
              <div className="bg-white absolute top-92 left-14 w-fit p-2 px-6 rounded-lg">
                <p>Total Income</p>
                <p>₦93,560.00</p>
              </div>
              {/* Card 2 */}
              <div className="bg-white absolute top-62 left-98 w-fit p-2 px-6 rounded-lg">
                <p>Total Expenses</p>
                <p>₦87,560.00</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
