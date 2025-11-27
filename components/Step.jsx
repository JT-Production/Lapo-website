import React from "react";
import cardd from "../assets/images/cardd.png";
import Image from "next/image";
import { VscVerifiedFilled } from "react-icons/vsc";

export default function Step() {
  return (
    <div className="bg-[#012413] lg:h-screen mt-30 p-10 text-white">
      <div className="lg:mx-30">
        <p className="md:text-5xl text-3xl text-center mb-10">
          Unlock Your Financial <br /> Potential
        </p>
        <div className="grid md:grid-cols-3 gap-18  items-center mt-5  h-[80%] "  >
          <div className="space-y-4" data-aos="fade-up">
            <p className="md:text-3xl text-2xl" >
              Shop. <span className="text-primary">Pay</span>. Withdraw
            </p>
            <p className="md:text-md text-sm">
              Access your funds anytime, anywhere: Say goodbye to the
              limitations of cash and long queues at the Bank. With a LAPO MfB
              Debit Card, your money is always at your fingertips.
            </p>
            <button className="px-10 py-3 bg-primary rounded-2xl">
              Get started Now
            </button>
          </div>
          <div data-aos="fade-up" data-aos-delay="500">
            <Image
              src={cardd}
              alt="card"
              width={1000} height={1000} 
              className="lg:w-[900px] lg:h-[500px] md:h-[370px] h-[400px] w-[300px] object-cover  rounded-xl  "
            />
          </div>
          <div className="flex flex-col  gap-12" data-aos="fade-left">
            <div>
              <p className="text-4xl  mb-2">Step 1</p>

              <div className="flex gap-1 items-center">
                <VscVerifiedFilled  className="text-xl text-primary"/>
                <p>Create and set up account in just 5 minutes</p>
              </div>
            </div>
            <div className="">
              <p className="text-4xl  mb-2">Step 2</p>
                <div className="flex gap-1 items-center">
                    <VscVerifiedFilled  className="text-xl text-primary"/>
              <p>Top up account to start making transfers</p>
                </div>
            </div>
            <div>
              <p className="text-4xl  mb-2">Step 3</p>

              <div className="flex gap-1 items-center">
                <VscVerifiedFilled  className="text-xl text-primary"/>
                <p>You are done! Enjoy.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
