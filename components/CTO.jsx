"use client";
import React, { useEffect, useRef, useState } from "react";
import bg1 from "../assets/images/ctobg1.png";
import phone from "../assets/images/phone.png";
import Image from "next/image";
import bg2 from "../assets/images/ctobg2.png";
import bg3 from "../assets/images/ctobg3.png";
import transfer1 from "../assets/images/transfer1.png";
import transfer2 from "../assets/images/transfer2.png";
import transfer3 from "../assets/images/transfer3.png";
import girl from "../assets/images/loangirl.png";
import AOS from "aos";
import "aos/dist/aos.css";
export default function CTO() {
  useEffect(() => {
    AOS.init({ duration: 2000, once: true });
  }, []);
  return (
    <>
      <div className="lg:mx-30 md:mx-10 mx-5 mt-20 grid md:grid-cols-2 grid-cols-1 gap-4  place-content-between content-center ">
        <p
          data-aos="fade-right"
          className="lg:text-5xl md:text-4xl text-4xl  md:w-[500px] "
        >
          Bank On the Go – Anytime, Anywhere!
        </p>
        <p data-aos="fade-left" className="w-[300px]  md:place-self-end">
          Download LAPO MfB mobile app for seamless banking, savings, and
          loans—all at your fingertips.
        </p>
      </div>

      <div className="mt-20 grid lg:grid-cols-3 md:grid-cols-2 grid-cols-1 gap-10 mx-5 lg:mx-30 mb-20 md:mx-10 ">
        <div
          style={{
            backgroundImage: `url(${bg1.src}) `,
          }}
          className="ctobg z-5 px-10 pt-10 rounded-lg text-white flex flex-col justify-between items-center bg-amber-00 sm:h-[500px] md:h-[390px]  h-[390px]"
        >
          <div className="flex flex-col items-center ">
            <p className="lg:text-3xl md:text-2xl text-3xl font-bold text-center">
              Open an account <br /> online in{" "}
              <span className="text-primary">5 minutes</span>
            </p>
            <p className="text-center text-sm w-[230px]">
              Banking made simple. open your account in 5 minutes
            </p>
          </div>
          <Image
            src={phone}
            alt="phone"
            className="sm:w-60 w-72  mt-4.5 "
            data-aos="fade-up"
          />
        </div>
        <div
          style={{
            backgroundImage: `url(${bg2.src}) `,
          }}
          className="ctobg z-5  p-10 rounded-lg text-white flex flex-col justify-between items-center px-16 bg-amber-00 sm:h-[440px] md:h-[390px]  h-[390px]"
        >
          <div className="flex flex-col gap-1">
            <Image
              src={transfer2}
              alt="phone"
              width={1000}
              height={1000}
              className="w-64 md:w-72  -translate-x-8"
              data-aos="fade-down"
              data-aos-delay="1000"
            />
            <Image
              src={transfer3}
              alt="phone"
              width={1000}
              height={1000}
              className="w-64 md:w-72 z-10 translate-x-10"
              data-aos="fade-down"
              data-aos-delay="500"
            />
            <Image
              src={transfer1}
              alt="bg3"
              width={1000}
              height={1000}
              className=" w-64  md:w-72 -translate-x-10"
              data-aos="fade-down"
            />
          </div>
          <div className="flex flex-col items-center">
            <p className="lg:text-3xl md:text-2xl text-3xl font-bold text-center ">
              Instant <br />
              <span className="text-primary">transactions</span>
            </p>
            <p className="text-center text-sm w-[230px]">
              Banking made simple open your account in 5 minutes
            </p>
          </div>
        </div>
        <div
          style={{
            backgroundImage: `url(${bg3.src}) `,
          }}
          className="ctobg z-5 pt-10 rounded-lg text-white flex flex-col justify-between items-center bg-amber-00 sm:h-[440px] md:h-[390px]  h-[390px]"
        >
          <div className="flex flex-col items-center">
            <p className="lg:text-3xl md:text-2xl text-3xl font-bold text-center ">
              Get quick, easy loans <br /> anytime you need
            </p>
            <p className="text-center text-sm w-[230px]">
              Banking made simpleopen your account in 5 minutes
            </p>
          </div>
          <Image
            src={girl}
            alt="phone"
            width={1000}
            height={1000}
            className="sm:w-52 md:w-58 w-48 z-10 self-end"
            data-aos="fade-left"
            data-aos-duration="700"
          />
        </div>
      </div>
    </>
  );
}

{
  /* <div className=""> */
}
{
  /* <div className="bg-white flex gap-20 p-5 px-7 py-10 rounded-xl">
          <div>
            <p className="text-6xl mb-3">{counts.users1}+</p>
            <p>Users Globally</p>
          </div>
          <div>
            <p className="text-6xl mb-3">{counts.users2}+</p>
            <p>Users Globally</p>
          </div>
          <div>
          <p  className="text-6xl mb-3 ">16M+</p>
          <p>Users Globally</p>
        </div>
      </div> */
}

{
  /* </div> */
}
