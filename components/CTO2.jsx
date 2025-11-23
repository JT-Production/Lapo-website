// import React from "react";
// import Image from "next/image";
// import desktop from "../assets/images/dual-screen-desktop 1.png";
// import mobile from "../assets/images/mobile 2.png";
// import payment from "../assets/images/money-send1.png";

// export default function CTO2() {
//   return (
//     <div className="mx-30 mt-20">
//       <div className="grid-cols-3 grid gap-5">
//         <div className="bg-white p-10 flex justify-center items-center flex-col rounded-2xl">
//           <div className="bg-primary w-fit p-4  rounded-[42px] mb-5 ">
//             <Image src={desktop} alt="dual screen desktop" className="w-10" />
//           </div>

//           <p className="text-lg">Instant Account Setup</p>
//           <p className="text-center text-zinc-500 w-[280px]">
//             Customers can set up a bank account in minutes
//           </p>
//         </div>
//         <div className="bg-white col-span-2 p-10 flex justify-center items-center flex-col rounded-2xl">
//           <div className="bg-primary w-fit p-4  rounded-[42px] mb-5 ">
//             <Image src={mobile} alt="dual screen desktop" className="w-10" />
//           </div>

//           <p className="text-lg">Mobile Banking</p>
//           <p className="text-center text-zinc-500 w-[280px]">
//             Full-featured mobile app that allows users to manage their finances
//           </p>
//         </div>
//         <div className="bg-white col-span-2 p-10 flex justify-center items-center flex-col rounded-2xl">
//           <div className="bg-primary w-fit p-4  rounded-[42px] mb-5 ">
//             <Image src={payment} alt="dual screen desktop" className="w-10" />
//           </div>
//           <p className="text-lg">Real-Time Payments</p>
//           <p className="text-zinc-500 w-[280px]">
//             Enables instant money transfers, both domestically and
//             internationally
//           </p>
//         </div>
//         <div className="bg-white  p-10 flex justify-center items-center flex-col rounded-2xl">
//           <div className="bg-primary w-fit p-4  rounded-[42px] mb-5 ">
//             <Image src={desktop} alt="dual screen desktop" className="w-10" />
//           </div>
//           <p className="text-lg">Virtual Credit Cards</p>
//           <p className="text-zinc-500 w-[280px]">
//             Generate virtual cards instantly for online shopping
//           </p>
//         </div>
//       </div>
//     </div>
//   );
// }
"use client";
import React, { useState, useEffect, useRef } from "react";
import savings from "../assets/images/savings.png";
import pos from "../assets/images/pos.png";
import digital from "../assets/images/digital.png";
import loans from "../assets/images/loans.png";
import Image from "next/image";
const StickyScrollSection = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const scrollRef = useRef(null);
  const sectionRef = useRef(null);

  const sections = [
    {
      title: "7 Ways to Grow Your Savings",
      tag: "Savings",
      features: [
        "High-Interest Returns",
        "Flexible Savings Plans",
        "Automatic Saving",
      ],
      buttonText: "Get Started",
      image: "https://res.cloudinary.com/dmvwjmy23/image/upload/v1763831497/savings_satugb.png",
      bgColor: "from-orange-500 to-orange-600",
    },
    {
      title: "Payment Solutions To Fuel Your Growth",
      tag: "POS",
      features: [
        "Modern, User-Friendly PoS Terminals",
        "No Hidden Charges",
        "Real-Time Sales Tracking & Reporting",
      ],
      buttonText: "Get Started",
      image: "https://res.cloudinary.com/dmvwjmy23/image/upload/v1763831489/pos_fvinpr.png",
      bgColor: "from-blue-400 to-blue-500",
    },
    {
      title: "Digital Banking Payment Solution To Fuel Your Growth",
      tag: "Digital Banking",
      features: [
        "Secure Transactions",
        "Multiple Payment Options",
        "User-Friendly Interface",
      ],
      buttonText: "Learn More",
      image: "https://res.cloudinary.com/dmvwjmy23/image/upload/v1763831489/digital_scriq2.png",
      bgColor: "from-green-400 to-green-500",
    },
    {
      title: "Uninterrupted Funds Supply",
      tag: "Loans",
      features: ["Quick Approval", "Flexible Terms", "No Hidden Charges"],
      buttonText: "Learn More",
      image: "https://res.cloudinary.com/dmvwjmy23/image/upload/v1763831494/loans_q3avl5.png",
      bgColor: "from-green-400 to-green-500",
    },
  ];

  /** Detect scroll position inside right panel */
  useEffect(() => {
    const scrollContainer = scrollRef.current;
    if (!scrollContainer) return;

    const handleScroll = () => {
      const scrollTop = scrollContainer.scrollTop;
      const sectionHeight = scrollContainer.clientHeight;
      const newIndex = Math.round(scrollTop / sectionHeight);
      setActiveIndex(Math.min(newIndex, sections.length - 1));
    };

    scrollContainer.addEventListener("scroll", handleScroll);
    return () => scrollContainer.removeEventListener("scroll", handleScroll);
  }, []);

  //   useEffect(() => {
  //   const handlePageScroll = () => {
  //     if (!sectionRef.current || !scrollRef.current) return;

  //     const section = sectionRef.current;
  //     const rightPanel = scrollRef.current;

  //     const rect = section.getBoundingClientRect();
  //     const windowHeight = window.innerHeight;

  //     // section start & end positions
  //     const start = rect.top - windowHeight;
  //     const end = rect.bottom;

  //     // clamp progress 0 → 1
  //     let progress = 1 - rect.top / (rect.height - windowHeight);
  //     progress = Math.min(1, Math.max(0, progress));

  //     // scroll the right panel based on progress
  //     rightPanel.scrollTop =
  //       progress * (rightPanel.scrollHeight - rightPanel.clientHeight);
  //   };

  //   window.addEventListener("scroll", handlePageScroll);
  //   return () => window.removeEventListener("scroll", handlePageScroll);
  // }, []);

  return (
    <div
      ref={sectionRef}
      className="relative w-ful h-full min-h-[200vh] bg-whit mx-30 mt-30"
    >
      {/* Sticky section */}
      <div className="sticky top-0 w-full h-[700px]  z-20 bg-whit grid grid-cols-3 gap-20 pt-10 pb-10">
        {/* LEFT SIDE - FIXED IMAGE */}
        <div className="w-full h-full flex items-center justify-center overflow-hidden bg-gra-100">
          <div className="relative w-full  h-full ">
            {sections.map((section, i) => (
             
                <Image
                key={i}
                src={section.image}
                alt={section.title}
                width={1000}
                height={1000}
                className={`absolute inset-0 w-full h-full object-cover rounded-2xl transition-opacity duration-700 ${
                  activeIndex === i ? "opacity-100" : "opacity-0"
                }`}
              />
             
            ))}
          </div>
        </div>

        {/* RIGHT SIDE - SHARP SCROLL SECTION */}
        <div
          ref={scrollRef}
          className="
            w-1/ 
            h-full 
            overflow-y-scroll
            snap-y snap-mandatory 
            scroll-smooth
            overflow-y-hidden 
           col-span-2
          "
          style={{
            WebkitOverflowScrolling: "touch",
          }}
        >
          {sections.map((section, index) => (
            <div className="flex gap-2 mb-2">
              <div
                key={index}
                className="min-h-screen w-full flex flex-col items-start justify-start py-14 px-16 snap-center"
              >
                <h1 className="text-[46px] font-bold text-gray-900 mb-8 leading-tight">
                  {section.title}
                </h1>

                <div className="space-y-6 mb-12">
                  {section.features.map((feature, featureIndex) => (
                    <div
                      key={featureIndex}
                      className="flex items-center gap-3 opacity-0 animate-[fadeSlide_0.5s_ease-out_forwards]"
                      style={{
                        animationDelay: `${
                          activeIndex === index ? featureIndex * 0.15 : 0
                        }s`,
                      }}
                    >
                      <span className="text-xl">⭐</span>
                      <span className="text-gray-700 font-medium text-sm">
                        {feature}
                      </span>
                    </div>
                  ))}
                </div>

                <button
                  className={`px-8 py-3 rounded-full text-white font-semibold bg-gradient-to-r ${section.bgColor} hover:scale-105 transition`}
                >
                  {section.buttonText}
                </button>
              </div>
              <div
                className={`bg-gradient-to-r ${section.bgColor} flex justify-center items-center w-20 my-20`}
                style={{ borderRadius: "10px !important" }}
              >
                <p className="rotate-90 z-50 w-42 ">
                  {section.tag}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Animation Fix */}
      <style jsx>{`
        @keyframes fadeSlide {
          from {
            opacity: 0;
            transform: translateX(-15px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }
      `}</style>
    </div>
  );
};

export default StickyScrollSection;
