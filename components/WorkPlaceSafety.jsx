"use client";

import { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";

export default function WorkplaceSafety() {
  useEffect(() => {
    AOS.init({ duration: 800 });
  }, []);

  return (
    <section className="bg-[#F2F2F4] py- px-6 md:px-16">
      {/* Heading */}
      <h2
        className="text-center text-3xl md:text-4xl  mb-14"
        data-aos="fade-up"
      >
        Workplace Safety and Health Initiatives
      </h2>

      {/* 2-COLUMN GRID */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
        {/* LEFT – OHS */}
        <div
          className="bg-[#E58600] text-white p-10 rounded-3xl"
          data-aos="fade-up"
        >
          <h3 className="text-2xl font-semibold mb-4">
            Occupational Health & Safety (OHS)
          </h3>

          <p className="leading-relaxed text-sm md:text-base">
            LAPO MfB provides first aid boxes and fire safety equipment in all
            its branches nationwide yearly and restocks as and when due. Our
            staff are being trained periodically by state and Federal fire
            service personnel on fire safety, surveillance, and emergency first
            aid in the workplace.
            <br />
            <br />
            Energy-saving bulbs and inverters have been installed to reduce
            energy consumption. Also, our Head and Zonal offices have industrial
            printers to reduce paper usage due to having multiple printers. That
            way, paper usage is strictly tracked and monitored to minimize
            wastage.
          </p>
        </div>

        {/* RIGHT – HEALTH AWARENESS */}
        <div
          className="bg-[#002313] text-white p-10 rounded-3xl"
          data-aos="fade-up"
          data-aos-delay="150"
        >
          <h3 className="text-2xl font-semibold mb-4">
            Health Awareness Programs
          </h3>

          <p className="leading-relaxed text-sm md:text-base mb-6">
            Poor health, nutrition and health service exclusion are all
            indicators of poverty. To address these challenges, we provide
            health intervention and awareness programs on:
          </p>

          <ul className="space-y-2 text-sm md:text-base">
            <li className="text-[#E58600]">• HIV</li>
            <li className="text-[#E58600]">• Malaria</li>
            <li className="text-[#E58600]">• Blood Pressure</li>
            <li className="text-[#E58600]">• Blood Sugar</li>
            <li className="text-[#E58600]">• Hepatitis</li>
            <li className="text-[#E58600]">• Diabetes</li>
          </ul>
        </div>
      </div>

      {/* FOOTNOTE */}
      <p
        className="text-center text-[#E58600] mt-10 text-lg md:text-4xl"
        data-aos="fade-up"
      >
        The early detection of these ailments will aid in better health
        management and life longevity.
      </p>
    </section>
  );
}
