"use client";
import React, { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";

import {
  FiUsers,
  FiTrendingUp,
  FiBookOpen,
  FiSmartphone,
} from "react-icons/fi";
import { BsCoin } from "react-icons/bs";

export default function TabStory() {
  useEffect(() => {
    AOS.init({ duration: 1200, once: true, easing: "ease-out" });
  }, []);

  return (
    <div className="space-y-20">
      <div
        className="grid grid-cols-1 md:grid-cols-[0.8fr_1fr] gap-10 items-start"
        data-aos="fade-up"
      >
        {/* LEFT */}
        <h2 className="text-3xl md:text-4xl leading-snug" data-aos="fade-right">
          30 Years of Transformation: <br />
          Our Journey of Impact and <br /> Growth
        </h2>

        {/* RIGHT */}
        <div
          className="space-y-5 text-gray-700 leading-relaxed"
          data-aos="fade-left"
        >
          <p>
            For over three decades, LAPO Microfinance Bank has empowered
            communities through financial inclusion. Founded by the Lift Above
            Poverty Organization (LAPO) in response to economic challenges, we
            have grown into a trusted institution with over 500 branches across
            34 states and the FCT.
          </p>

          <p>
            We provide tailored financial solutions for micro, small, and medium
            enterprises (MSMEs) and low-income households, driving growth and
            economic resilience. Committed to sustainable development, we
            continue to bridge financial gaps and create opportunities
            nationwide.
          </p>
        </div>
      </div>

      {/* CORE VALUES SECTION */}
      {/* CORE VALUES SECTION */}
      <div className="mt-10">
        <h2
          className="text-4xl font-semibold text-center mb-10"
          data-aos="fade-up"
        >
          Core Values
        </h2>

        <div className="space-y-6 md:space-y-4 px-4 md:px-14">
          {/* ROW 1: People + Integrity (equal width) */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* People First */}
            <div
              className="bg-white rounded-3xl p-8 shadow-sm"
              data-aos="fade-up"
              data-aos-delay="100"
            >
              <div className="bg-[#E58600] text-white p-3 rounded-full w-fit mb-4">
                <FiUsers size={22} />
              </div>
              <h3 className="text-2xl ">People First</h3>
              <p className="mt-2 text-gray-600 text-sm leading-relaxed">
                Our customers, employees, and communities are at the heart of
                everything we do.
              </p>
            </div>

            {/* Integrity */}
            <div
              className="bg-white rounded-3xl p-8 shadow-sm"
              data-aos="fade-up"
              data-aos-delay="200"
            >
              <div className="bg-[#E58600] text-white p-3 rounded-full w-fit mb-4">
                <FiTrendingUp size={22} />
              </div>
              <h3 className="text-2xl fd">Integrity</h3>
              <p className="mt-2 text-gray-600 text-sm leading-relaxed">
                We believe in doing the right thing always. Transparency,
                honesty, and strong ethical standards guide every decision.
              </p>
            </div>
          </div>

          {/* ROW 2: Sustainability (full width) */}
          <div
            className="bg-white rounded-3xl p-8 shadow-sm relative overflow-hidden"
            data-aos="fade-up"
            data-aos-delay="300"
          >
            <div className="bg-[#E58600] text-white p-3 rounded-full w-fit mb-4">
              <BsCoin size={22} />
            </div>
            <h3 className="text-2xl ">Commitment to Sustainability</h3>
            <p className="mt-2 text-gray-600 text-sm leading-relaxed max-w-2xl">
              We are devoted to practices that promote long-term growth and
              environmental stewardship, ensuring a better future for all.
            </p>

            <div className="absolute hidden md:block right-10 bottom-5 pointer-events-none">
              <img
                src="https://res.cloudinary.com/dbpjskran/image/upload/v1764286770/844915f35dc486becf64bf4fca029c71f930ae7c_qfozlc.jpg"
                alt="worldmap"
                className="w-[260px] md:w-[350px]"
              />
            </div>
          </div>

          {/* ROW 3: Excellence (smaller) + Passion (wider) */}
          <div className="grid grid-cols-1 md:grid-cols-[0.7fr_1.3fr] gap-4 w-full">
            {/* Excellence */}
            <div
              className="bg-white rounded-3xl p-8 shadow-sm"
              data-aos="fade-up"
              data-aos-delay="400"
            >
              <div className="bg-[#E58600] text-white p-3 rounded-full w-fit mb-4">
                <FiBookOpen size={22} />
              </div>
              <h3 className="text-xl ">Excellence</h3>
              <p className="mt-2 text-gray-600 text-sm leading-relaxed">
                Every product, service, and interaction is an opportunity to
                exceed expectations.
              </p>
            </div>

            {/* Passion & Commitment (wider) */}
            <div
              className="bg-white rounded-3xl p-8 shadow-sm"
              data-aos="fade-up"
              data-aos-delay="500"
            >
              <div className="bg-[#E58600] text-white p-3 rounded-full w-fit mb-4">
                <FiSmartphone size={22} />
              </div>
              <h3 className="text-2xl ">Passion & Commitment</h3>
              <p className="mt-2 text-gray-600 text-sm leading-relaxed">
                We are passionately committed to continuous improvement, driving
                us to innovate and excel in every endeavor.
              </p>
            </div>
          </div>

          {/* ROW 4: Enterprise (wider) + Fun (smaller) */}
          <div className="grid grid-cols-1 md:grid-cols-[1.3fr_0.7fr] gap-4 w-full">
            {/* Enterprise & Teamwork (wider) */}
            <div
              className="bg-white rounded-3xl p-8 shadow-sm"
              data-aos="fade-up"
              data-aos-delay="600"
            >
              <div className="bg-[#E58600] text-white p-3 rounded-full w-fit mb-4">
                <FiSmartphone size={22} />
              </div>
              <h3 className="text-2xl ">Enterprise & Teamwork</h3>
              <p className="mt-2 text-gray-600 text-sm leading-relaxed">
                By fostering a collaborative culture, we harness the power of
                collective expertise to drive our organization forward.
              </p>
            </div>

            {/* Fun & Excitement (smaller) */}
            <div
              className="bg-white rounded-3xl p-8 shadow-sm"
              data-aos="fade-up"
              data-aos-delay="700"
            >
              <div className="bg-[#E58600] text-white p-3 rounded-full w-fit mb-4">
                <FiTrendingUp size={22} />
              </div>
              <h3 className="text-2xl ">Fun & Excitement</h3>
              <p className="mt-2 text-gray-600 text-sm leading-relaxed">
                A vibrant and engaging environment is key to sparking innovation
                and ensuring that every milestone is a shared victory.
              </p>
            </div>
          </div>
          <div
            className="hidden md:block absolute  translate-y-64 left-0 -ms-14 -mb-14"
            data-aos="fade-right"
          >
            <img
              src="https://res.cloudinary.com/dbpjskran/image/upload/v1764289793/Group_21_cseaob.png"
              alt="pattern"
              className="w-[200px] rotate-12"
            />
          </div>
          {/* ?\ */}
          {/* KEY MILESTONES SECTION */}
          <div className="mt-24 relative overflow-hidden">
            {/* Left orange pattern (optional background decoration) */}

            <div className="grid grid-cols-1 md:grid-cols-[0.8fr_1.2fr] gap-10 relative z-10 px-4 md:px-14">
              {/* LEFT SECTION */}
              <div data-aos="fade-right">
                <h2 className="text-4xl md:text-5xl font-semibold leading-snug">
                  Key Milestones <br /> in Our Journey
                </h2>
              </div>

              {/* RIGHT SECTION — TIMELINE */}
              <div className="relative">
                {/* Vertical Line */}
                <div className="absolute left-4 md:left-6 top-0 w-[4px] bg-black h-full rounded-full"></div>

                {/* TIMELINE ITEMS */}
                <div className="space-y-16 ml-12 md:ml-16">
                  {/* ————— 1987 ————— */}
                  <div data-aos="fade-up" className="relative">
                    {/* Dot */}
                    <div className="absolute -left-10 md:-left-12 top-1">
                      <div className="w-5 h-5 bg-[#E58600] rounded-full border-4 border-white shadow-md"></div>
                    </div>

                    {/* Content */}
                    <h3 className="text-[#E58600] font-semibold text-xl">
                      1987
                    </h3>
                    <h4 className="font-semibold text-lg">
                      First Branch Opened
                    </h4>
                    <p className="text-gray-600 text-sm mt-2 max-w-lg leading-relaxed">
                      The Lift Above Poverty Organization (LAPO) started as a
                      non-profit entity at Ogwashi-Uku in present-day Delta
                      State, Nigeria.
                    </p>
                  </div>

                  {/* ————— 1991 ————— */}
                  <div data-aos="fade-up" className="relative">
                    {/* Dot */}
                    <div className="absolute -left-10 md:-left-12 top-1">
                      <div className="w-5 h-5 bg-[#E58600] rounded-full border-4 border-white shadow-md"></div>
                    </div>

                    <h3 className="text-[#E58600] font-semibold text-xl">
                      1991
                    </h3>
                    <h4 className="font-semibold text-lg">Ford Grant</h4>
                    <p className="text-gray-600 text-sm mt-2 max-w-lg leading-relaxed">
                      Ford Foundation gave the first ever grant to the Lift
                      Above Poverty Organization (LAPO).
                    </p>
                  </div>

                  {/* ————— 1993 ————— */}
                  <div data-aos="fade-up" className="relative">
                    {/* Dot */}
                    <div className="absolute -left-10 md:-left-12 top-1">
                      <div className="w-5 h-5 bg-[#E58600] rounded-full border-4 border-white shadow-md"></div>
                    </div>

                    <h3 className="text-[#E58600] font-semibold text-xl">
                      1993
                    </h3>
                    <h4 className="font-semibold text-lg">CAC Incorporation</h4>
                    <p className="text-gray-600 text-sm mt-2 max-w-lg leading-relaxed">
                      LAPO scaled up as a sustainable and effective lending
                      institution, drawing inspiration from the best practice
                      model of Grameen and ASA methodology in Bangladesh.
                    </p>
                  </div>

                  {/* ————— 2004 ————— */}
                  <div data-aos="fade-up" className="relative pb-10">
                    {/* Dot */}
                    <div className="absolute -left-10 md:-left-12 top-1">
                      <div className="w-5 h-5 bg-[#E58600] rounded-full border-4 border-white shadow-md"></div>
                    </div>

                    <h3 className="text-[#E58600] font-semibold text-xl">
                      2004
                    </h3>
                    <h4 className="font-semibold text-lg">
                      Scaling as a Sustainable Institution
                    </h4>
                    <p className="text-gray-600 text-sm mt-2 max-w-lg leading-relaxed">
                      LAPO continued expansion and transformation into a full
                      microfinance institution built for long-term community
                      impact.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
