import React from "react";
import { GoArrowRight, GoDotFill } from "react-icons/go";
import phone from "../assets/images/Phone Image.png";
import Image from "next/image";
import { FaArrowRight } from "react-icons/fa";
import { LiaArrowRightSolid } from "react-icons/lia";

export default function CTO3() {
  return (
    <div className="mx-30 mt-30">
      <div className="grid grid-cols-2 gap-10">
        <div>
          <Image src={phone} alt="phone image" />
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

          <div className="grid grid-cols-2 gap-5 mt-5">
            <div className="flex gap-3 items-center bg-white p-4 rounded-xl">
              <div className="bg-primary p-2 rounded-full w-fit">
                <GoDotFill className="text-white" />
              </div>
              <p>Encryption ensures your payments are safe.</p>
            </div>
            <div className="flex gap-3 items-center  bg-white p-4 rounded-xl">
              <div className="bg-primary p-2 rounded-full w-fit">
                <GoDotFill className="text-white" />
              </div>
              <p>Manage payments on the go with our mobile app.</p>
            </div>
            <div className="flex gap-3 items-center  bg-white p-4 rounded-xl">
              <div className="bg-primary p-2 rounded-full w-fit">
                <GoDotFill className="text-white" />
              </div>
              <p>Pay and receive money effortlessly.</p>
            </div>
            <div className="flex gap-3 items-center  bg-white p-4 rounded-xl">
              <div className="bg-primary p-2 rounded-full w-fit">
                <GoDotFill className="text-white" />
              </div>
              <p>Our team is available around the clock</p>
            </div>

             <button className="bg-primary text-white px-5 py-3 w-fit rounded-4xl mt-2 flex gap-2 items-center">
              Get Started now <LiaArrowRightSolid className="text-lg" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
