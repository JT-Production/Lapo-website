"use client";
import React, { useState, useEffect, useRef } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Image from "next/image";
import { IoChevronDown, IoArrowForward } from "react-icons/io5";

import careerHands from "../../assets/images/career-hands.png";
import lifeExtra from "../../assets/images/life-extra.png";
import lifeInclusive from "../../assets/images/life-inclusive.png";
import lifeCapacity from "../../assets/images/life-capacity.png";
import phoneMock from "../../assets/images/career-phone.png";

export default function CareersPage() {
  const jobs = [
    {
      role: "Client Onboarding Quality",
      team: "LAPO MFB",
      office: "Lagos, Nigeria",
    },
    {
      role: "Client Onboarding Quality",
      team: "LAPO MFB",
      office: "Lagos, Nigeria",
    },
    {
      role: "Client Onboarding Quality",
      team: "LAPO MFB",
      office: "Lagos, Nigeria",
    },
    {
      role: "Client Onboarding Quality",
      team: "LAPO MFB",
      office: "Lagos, Nigeria",
    },
  ];

  const lifeCards = [
    {
      image: lifeExtra,
      title: "Extracurricular Activities",
      description:
        "Showcase your involvement outside academics, highlighting leadership, creativity, and teamwork.",
      tag: "Learn More",
    },
    {
      image: careerHands,
      title: "Inclusive Culture",
      description:
        "A workplace where everyone feels valued, respected, and empowered to contribute.",
    },
    {
      image: lifeCapacity,
      title: "Capacity Building",
      description:
        "Empowering employees with the skills and tools needed to excel and grow.",
    },
  ];

  const steps = [
    {
      number: "01",
      title: "Career Development",
      description:
        "LAPO Microfinance Bank offers professional opportunities for career growth and advancement in personal skills, career, and ambitions. With us, you have a well-structured career pathway as well as access to resources for professional development and growth.",
      image: careerHands,
    },
    {
      number: "02",
      title: "Inclusive Workplace",
      description:
        "We create a work environment where everyone feels valued and respected. Our inclusive culture encourages collaboration, innovation and growth for all employees.",
      image: careerHands,
    },
  ];

  const [activeStep, setActiveStep] = useState(0);

  // 🔥 AUTO-STEP: LOOP 01 ↔ 02 WHEN SECTION IS IN VIEW
  const sectionRef = useRef(null);
  const hasAnimated = useRef(false);
  const loopRef = useRef(null);

  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !hasAnimated.current) {
          hasAnimated.current = true;

          // start from current (0), then loop 0 ↔ 1
          loopRef.current = setInterval(() => {
            setActiveStep((prev) => (prev + 1) % steps.length);
          }, 2500); // 2.5s per step
        }
      },
      { threshold: 0.4 }
    );

    if (sectionRef.current) obs.observe(sectionRef.current);
    return () => {
      obs.disconnect();
      if (loopRef.current) clearInterval(loopRef.current);
    };
  }, []);

  // Dropdown states
  const [deptOpen, setDeptOpen] = useState(false);
  const [deptValue, setDeptValue] = useState("All");

  const [locOpen, setLocOpen] = useState(false);
  const [locValue, setLocValue] = useState("Location");

  return (
    <div className="bg-[#F3F3F3] min-h-screen">
      <Navbar />

      {/* HERO */}
      <section className="bg-[#F4E6D6] pt-28 pb-12">
        <div className="max-w-5xl mx-auto px-6 text-center">
          <p className="text-[11px] tracking-[0.2em] uppercase text-[#C08A4C] mb-4">
            Empowering 5M+ Nigerians
          </p>
          <h1 className="text-3xl md:text-4xl font-semibold">
            Join Our <span className="text-[#FF9900] font-semibold">Team</span>
          </h1>
          <p className="text-gray-600 text-sm md:text-base mt-4 max-w-2xl mx-auto">
            As a development-focused organization, we believe in people
            empowerment by the provision of gainful employment and other social
            interventions.
          </p>
        </div>

        {/* SEARCH BAR */}
        <div className="max-w-5xl mx-auto px-6 mt-10">
          <div className="bg-white rounded-2xl md:rounded-full shadow-md flex flex-col md:flex-row md:items-center md:space-x-4 p-4 md:p-3">
            {/* Search role */}
            <div className="flex-1 flex items-center bg-[#F7F7F7] rounded-xl md:rounded-full px-4 h-11 mb-3 md:mb-0">
              <input
                type="text"
                placeholder="Search role"
                className="flex-1 bg-transparent outline-none text-sm text-gray-700"
              />
            </div>

            {/* Department dropdown */}
            <div className="relative flex-1">
              <div
                className="flex items-center bg-[#F7F7F7] rounded-xl md:rounded-full px-4 h-11 cursor-pointer"
                onClick={() => setDeptOpen(!deptOpen)}
              >
                <span className="text-sm text-gray-600 flex-1">
                  {deptValue}
                </span>
                <IoChevronDown className="text-gray-500" />
              </div>

              {deptOpen && (
                <div className="absolute mt-2 w-full bg-white shadow-lg rounded-xl p-2 text-sm z-20">
                  {["All", "HR", "Marketing", "IT", "Operations"].map((d) => (
                    <p
                      key={d}
                      onClick={() => {
                        setDeptValue(d);
                        setDeptOpen(false);
                      }}
                      className="px-3 py-2 hover:bg-gray-100 rounded-lg cursor-pointer"
                    >
                      {d}
                    </p>
                  ))}
                </div>
              )}
            </div>

            {/* Location dropdown */}
            <div className="relative flex-1">
              <div
                className="flex items-center bg-[#F7F7F7] rounded-xl md:rounded-full px-4 h-11 cursor-pointer"
                onClick={() => setLocOpen(!locOpen)}
              >
                <span className="text-sm text-gray-600 flex-1">{locValue}</span>
                <IoChevronDown className="text-gray-500" />
              </div>

              {locOpen && (
                <div className="absolute mt-2 w-full bg-white shadow-lg rounded-xl p-2 text-sm z-20">
                  {["Lagos", "Abuja", "Benin", "Port Harcourt"].map((l) => (
                    <p
                      key={l}
                      onClick={() => {
                        setLocValue(l);
                        setLocOpen(false);
                      }}
                      className="px-3 py-2 hover:bg-gray-100 rounded-lg cursor-pointer"
                    >
                      {l}
                    </p>
                  ))}
                </div>
              )}
            </div>

            {/* Search button */}
            <button className="w-full md:w-auto bg-[#F7931D] text-white text-sm font-medium px-8 h-11 rounded-xl md:rounded-full mt-1 md:mt-0">
              Search
            </button>
          </div>
        </div>
      </section>

      {/* OPEN POSITIONS */}
      <section className="lg:mx-30 md:mx-10  mx-auto px-6 mt-20">
        <div className="text-center mb-10">
          <h2 className="text-lg font-semibold">Open Position</h2>
          <p className="text-sm text-gray-600 mt-2 max-w-xl mx-auto">
            Our philosophy is simple – hire a team of diverse, passionate people
            and foster a culture that empowers you to do your best work.
          </p>
        </div>

        <div className="bg-[#F8F9FB] rounded-3xl p-6 md:p-10 shadow-sm">
          <div className="grid grid-cols-[1.5fr_1fr_1fr_auto] px-4 pb-4 text-sm font-medium text-gray-800">
            <span className="text-left">Role</span>
            <span className="hidden md:block text-left">Team</span>
            <span className="hidden md:block text-left">Office</span>
            <span></span>
          </div>

          <div className="max-h-72 overflow-y-auto pr-2 space-y-6">
            {jobs.map((job, index) => (
              <div
                key={index}
                className="grid grid-cols-[1.5fr_1fr_1fr_auto] items-center bg-[#F1F3F7] rounded-2xl px-6 py-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-md cursor-pointer"
              >
                <p className="text-base font-medium text-gray-900 text-left">
                  {job.role}
                </p>
                <p className="hidden md:block text-gray-800 font-medium text-left">
                  {job.team}
                </p>
                <p className="hidden md:block text-gray-800 font-medium text-left">
                  {job.office}
                </p>

                <IoArrowForward className="text-[#E58300] text-xl ml-3" />
              </div>
            ))}
          </div>

          <div className="flex justify-end mt-10">
            <button className="px-10 py-4 bg-[#E58300] text-white text-sm font-medium rounded-2xl shadow-md hover:bg-[#cf7300] transition">
              See all
            </button>
          </div>
        </div>
      </section>

      {/* WHY WORK (AUTO-LOOP + SLIDE/CROSSFADE) */}
      <section ref={sectionRef} className="lg:mx-30 md:mx-10  px-6 mt-20">
        <h2 className="text-center text-lg font-semibold mb-10">
          Why work at LAPO Microfinance Bank?
        </h2>

        <div className="grid md:grid-cols-[0.55fr_0.45fr] gap-10 items-center">
          {/* LEFT: STEPPER + TEXT */}
          <div className="flex items-start gap-6">
            {/* STEPPER */}
            <div className="flex flex-col items-center mt-1 space-y-4">
              {steps.map((step, index) => (
                <div key={index} className="flex flex-col items-center">
                  <div
                    className={`w-10 h-10 rounded-full flex items-center justify-center text-xs font-semibold transition-all duration-500 ${
                      activeStep === index
                        ? "border-2 border-[#F7931D] text-[#F7931D]"
                        : "border border-gray-300 text-gray-400"
                    }`}
                  >
                    {step.number}
                  </div>

                  {index !== steps.length - 1 && (
                    <div
                      className={`w-px h-16 transition-all duration-500 ${
                        activeStep >= index + 1 ? "bg-[#F7931D]" : "bg-gray-300"
                      }`}
                    ></div>
                  )}
                </div>
              ))}
            </div>

            {/* TEXT WITH SLIDE+FADE */}
            <div
              key={activeStep}
              className="transition-all duration-700 animate-[fadeSlideIn_.6s_ease]"
            >
              <h3 className="text-base font-semibold mb-2">
                {steps[activeStep].title}
              </h3>

              <p className="text-sm text-gray-600 leading-relaxed">
                {steps[activeStep].description}
              </p>
            </div>
          </div>

          {/* RIGHT: IMAGE WITH SLIDE+FADE */}
          <div
            key={activeStep + "-img"}
            className="rounded-2xl overflow-hidden shadow-md transition-all duration-700 animate-[fadeSlideIn_.6s_ease]"
          >
            <Image
              src={steps[activeStep].image}
              alt={steps[activeStep].title}
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </section>

      {/* LIFE AT LAPO */}
      <section className="lg:mx-30 md:mx-10 px-6 mt-20 mb-16">
        <h2 className="text-center text-lg font-semibold mb-10">
          Life at LAPO Microfinance Bank
        </h2>

        <div className="grid md:grid-cols-3 gap-6">
          {lifeCards.map((card, index) => (
            <div
              key={index}
              className="relative rounded-2xl overflow-hidden shadow-md group"
            >
              <Image
                src={card.image}
                alt={card.title}
                className="w-full h-[460px] object-cover transition-transform duration-500 group-hover:scale-105"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/40 to-transparent" />

              {/* Top Circle + Hover Learn More */}
              <div className="absolute top-4 right-4">
                <div className="relative">
                  <button className="w-10 h-10 rounded-full bg-white shadow-md flex items-center justify-center text-black text-lg font-medium hover:scale-105 transition-all peer">
                    ↗
                  </button>

                  {card.tag && (
                    <div className="absolute right-12 top-1/2 -translate-y-1/2">
                      <button
                        className="
                          bg-white text-gray-900 px-5 py-2 rounded-full 
                          text-sm font-medium shadow-md flex items-center gap-2
                          opacity-0 translate-x-2 pointer-events-none
                          transition-all duration-300
                          peer-hover:opacity-100 peer-hover:translate-x-0 peer-hover:pointer-events-auto
                        "
                      >
                        {card.tag} <span className="text-base">↗</span>
                      </button>
                    </div>
                  )}
                </div>
              </div>

              <div className="absolute bottom-0 left-0 p-6">
                <h3 className="text-white font-semibold text-2xl mb-3 leading-tight">
                  {card.title}
                </h3>
                <p className="text-white/95 text-base leading-relaxed max-w-[90%]">
                  {card.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* APP */}
      <section className="lg:mx-30 md:mx-10px-6 mb-20">
        <div className="bg-white rounded-3xl shadow-md px-6 md:px-10 py-10 grid md:grid-cols-[0.55fr_0.45fr] gap-10 items-center">
          <div>
            <h3 className="text-lg font-semibold mb-3">
              Bank On the Go – Anytime, Anywhere!
            </h3>
            <p className="text-sm text-gray-600 mb-4">
              Download LAPO’s mobile app for seamless banking, savings, and
              loans—right at your fingertips.
            </p>

            <div className="flex flex-wrap items-center gap-3 mt-4">
              <div className="h-10 w-32 bg-black rounded-md flex items-center justify-center text-[10px] text-white">
                Google Play
              </div>
              <div className="h-10 w-32 bg-black rounded-md flex items-center justify-center text-[10px] text-white">
                App Store
              </div>
            </div>

            <p className="text-[11px] text-gray-400 mt-4">
              Licensed by CBN • Insured by NDIC
            </p>
          </div>

          <div className="flex justify-center md:justify-end">
            <Image
              src={phoneMock}
              alt="Mobile app preview"
              className="w-48 md:w-56 h-auto object-contain"
            />
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
