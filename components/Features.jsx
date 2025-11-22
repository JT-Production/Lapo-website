import React from "react";
import { GoDotFill } from "react-icons/go";
export default function Features() {
  return (
    <div className="mx-30 mt-30 flex flex-col items-center">
      <span className=" px-1.5 py-0.5 rounded-3xl border border-primary text-primary text-sm flex w-fit items-center justify-center">
        <GoDotFill className="text-primary" />
        Features
      </span>
      <div className=" flex flex-col gap-7 items-center justify-center   rounded-xl">
        <p className="text-6xl text-center w-[750px] ">
          Banking Reimagined for the Future You
        </p>
        <p className="text-zinc-500 w-[600px] text-center">
          Trust us to deliver cutting-edge innovation, transparency, and
          personalized service, all designed to help you achieve financial
          freedom
        </p>
      </div>
    </div>
  );
}
