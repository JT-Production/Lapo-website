"use client"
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

export default function CTO() {
  const [counts, setCounts] = useState({ users1: 0, users2: 0, users3: 0 });
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          animateCount();
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.5 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const animateCount = () => {
    const targets = { users1: 160, users2: 196, users3: 16 };
    const duration = 5000;
    const startTime = Date.now();

    const update = () => {
      const elapsed = Date.now() - startTime;
      const progress = Math.min(elapsed / duration, 1);

      setCounts({
        users1: Math.floor(targets.users1 * progress),
        users2: Math.floor(targets.users2 * progress),
        users3: Math.floor(targets.users3 * progress),
      });

      if (progress < 1) {
        requestAnimationFrame(update);
      }
    };

    update();
  };

  return (
    <>
      <div className="lg:mx-30 md:mx-10 mx-5 mt-20 grid md:grid-cols-2 grid-cols-1 gap-4  place-content-between content-center ">
        <p className="lg:text-5xl md:text-4xl text-4xl  md:w-[500px] ">
          Bank On the Go – Anytime, Anywhere!
        </p>
        <p className="w-[300px]  md:place-self-end">
          Download LAPO MfB mobile app for seamless banking, savings, and
          loans—all at your fingertips.
        </p>
      </div>

      <div className="mt-20 grid lg:grid-cols-3 md:grid-cols-2 grid-cols-1 gap-10 mx-5 lg:mx-30 mb-20 md:mx-10 ">
        <div
          style={{
            backgroundImage: `url(${bg1.src}) `,
          }}
          className="ctobg z-50  px-10 pt-10 rounded-lg text-white flex flex-col justify-between items-center bg-amber-00 sm:h-[500px] md:h-[390px]  h-[390px]"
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
          <Image src={phone} alt="phone" className="sm:w-60 w-72 z-10 mt-4.5 " />
        </div>
        <div
          style={{
            backgroundImage: `url(${bg2.src}) `,
           
          }}
          className="ctobg z-50  p-10 rounded-lg text-white flex flex-col justify-between items-center px-16 bg-amber-00 sm:h-[440px] md:h-[390px]  h-[390px]"
        >
       <div className="flex flex-col gap-1">
           <Image src={transfer2} alt="phone" width={1000} height={1000}  className="w-64 md:w-72 z-10 -translate-x-8" />
           <Image src={transfer3} alt="phone" width={1000} height={1000}  className="w-64 md:w-72 z-10 translate-x-10" />
          <Image src={transfer1} alt="bg3" width={1000} height={1000}  className=" w-64  md:w-72 -translate-x-10" />
       </div>
          <div className="flex flex-col items-center">
            <p className="lg:text-3xl md:text-2xl text-3xl font-bold text-center ">Instant <br /><span className="text-primary">transactions</span></p>
            <p className="text-center text-sm w-[230px]">Banking made simpleopen your account in 5 minutes</p>
          </div>
        </div>
        <div
          style={{
            backgroundImage: `url(${bg3.src}) `,
            
          }}
          className="ctobg z-50  pt-10 rounded-lg text-white flex flex-col justify-between items-center bg-amber-00 sm:h-[440px] md:h-[390px]  h-[390px]"
        >
          <div className="flex flex-col items-center">
            <p className="lg:text-3xl md:text-2xl text-3xl font-bold text-center ">Get quick, easy loans <br /> anytime you need</p>
          <p className="text-center text-sm w-[230px]">Banking made simpleopen your account in 5 minutes</p>
          </div>
          <Image src={girl} alt="phone"width={1000} height={1000}  className="sm:w-52 md:w-58 w-48 z-10 self-end" />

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
