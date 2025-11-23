"use client";
import { useEffect, useRef } from "react";
import fill from "../assets/images/Fill.png";
import verify from "../assets/images/Verify.png";
import fund from "../assets/images/Fund.png";
import Image from "next/image";
// import fill from "../assets/images/Fill.png";

const steps = [
  {
    id: 1,
    img: fill,
    title: "Fill in your details and verify your email",
    desc: "Provide your email and phone number and verify your phone number with an OTP.",
  },
  {
    id: 2,
    img: verify,
    title: "Get verified",
    desc: "Select username & password. Provide your BVN and KYC details and start face & ID verification.",
  },
  {
    id: 3,
    img: fund,
    title: "Fund your account",
    desc: "Click on 'add money' to top up and start making transactions.",
  },
  {
    id: 4,
    img: fund,
    title: "Start banking instantly",
    desc: "Access transfers, savings, cards and more, all in one place.",
  },
];

export default function StepsScroller() {
  const sectionRef = useRef(null);
  const trackRef = useRef(null);

  useEffect(() => {
    const section = sectionRef.current;
    const track = trackRef.current;

    if (!section || !track) return;

    const totalWidth = track.scrollWidth - section.clientWidth;

    const onScroll = () => {
      const rect = section.getBoundingClientRect();

      // Section enters viewport
      if (rect.top <= 0 && rect.bottom >= window.innerHeight) {
        const maxScroll = section.offsetHeight - window.innerHeight;
        const progress = Math.min(Math.max(-rect.top / maxScroll, 0), 1);

        track.style.transform = `translateX(${-progress * totalWidth }px)`;
      }
    };

    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div
      ref={sectionRef}
      className="relative w-full h-[180vh] bg-white text-white mt-30"
    >
      {/* Sticky content stays in place during horizontal scroll */}
      <div className="sticky top-0 h-fit overflow-hidden py-16">
        {/* Title */}
        <div className="max-w-6xl mx-auto px-4 mb-10">
          <h2 className="text-4xl font-bold text-black">
            Bank On the Go – Anytime, Anywhere!
          </h2>
          <p className="mt-2 text-lack">Open an account in 5 minutes</p>
        </div>

        {/* Horizontal Track */}
        <div className="grid grid-cols-3  ">
          <div></div>
          <div
            ref={trackRef}
            className="flex gap-8 px-6 transition-transform duration-75 will-change-transform col-span-2"
          >
            {steps.map((step) => (
              <div className="flex gap-5">
               <div className="scale-150 bg-amber h-fit">
                 <div className="text-xl font-bold  w-fit px-2 py-0 bg-primary h-fit  rounded-2xl">{step.id}</div>
               </div>

                <div
                  key={step.id}
                  className="bg-white text-black min-w-[300px] rounded-xl shadow-lg overflow-hidden h-[400px]"
                >
                  <div className="w-full h-56 bg-gray-300 flex items-center justify-center text-gray-600">
                    <Image src={step.img} className="h-[00x]  object-contain" width={1000} height={1000} />
                  </div>

                  <div className="p-4 ">
                    <h3 className="font-bold text-lg">{step.title}</h3>
                    <p className="text-sm mt-1 opacity-70">{step.desc}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

