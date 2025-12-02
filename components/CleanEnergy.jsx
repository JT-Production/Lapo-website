"use client";

import Image from "next/image";
import { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";

export default function CleanEnergyPrograms() {
  useEffect(() => {
    AOS.init({ duration: 800 });
  }, []);

  return (
    <section className="bg-[#F2F2F4] py-16 px-6 md:px-0">
      {/* Heading */}
      <div className="text-center mb-14">
        <h2 className="text-3xl md:text-4xl  mb-4">Clean Energy Programs</h2>
        <p className="text-gray-700 max-w-3xl mx-auto text-sm md:text-base leading-relaxed">
          LAPO MfB has implemented various clean energy initiatives to help
          clients reduce their environmental impact while improving their
          quality of life and business operations.
        </p>
      </div>

      {/* 2-COLUMN GRID */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
        {/* O-Gas Initiative */}
        <div data-aos="fade-up">
          <div className="rounded-2xl overflow-hidden shadow-sm bg-white">
            <Image
              src="https://res.cloudinary.com/dbpjskran/image/upload/v1764691914/aa0472452b76fb1366983747cf689543c0e79429_g1b1ep.png"
              alt="O-Gas"
              width={1000}
              height={600}
              className="w-full h-[260px] md:h-[300px] object-cover"
            />
          </div>

          <h3 className="text-xl md:text-2xl font-semibold text-[#E58600] mt-4">
            O-Gas Initiative
          </h3>

          <p className="text-gray-700 mt-3 text-sm md:text-base leading-relaxed">
            LAPO MfB teamed up with Oando since 2012 to distribute and market
            O-Gas, a liquefied natural cooking gas cylinder of different sizes
            that enables our clients to reduce and eventually eliminate their
            reliance on firewood and charcoal. <br />
            <br />
            <span className="font-medium">Recent Impact:</span> 2,414 gas
            cylinders provided to clients with ₦70,631,602 disbursed.
          </p>
        </div>

        {/* Solar Lending */}
        <div data-aos="fade-up" data-aos-delay="150">
          <div className="rounded-2xl overflow-hidden shadow-sm bg-white">
            <Image
              src="https://res.cloudinary.com/dbpjskran/image/upload/v1764691914/b0fa183c57ccf858d5cc02289e94023e2165b8ac_dthzqn.png"
              alt="Solar Light Lending"
              width={1000}
              height={600}
              className="w-full h-[260px] md:h-[300px] object-cover"
            />
          </div>

          <h3 className="text-xl md:text-2xl font-semibold text-[#E58600] mt-4">
            Solar Light Lending
          </h3>

          <p className="text-gray-700 mt-3 text-sm md:text-base leading-relaxed">
            LAPO MfB has partnered with major distributors of solar products in
            Nigeria to promote power supply to the most vulnerable in society,
            particularly those with reduced access to national electricity due
            to their rural locations.
            <br />
            <br />
            <span className="font-medium">Recent Impact:</span> 26,659 solar
            products provided to clients with ₦1,809,162,033 disbursed.
          </p>
        </div>
      </div>
    </section>
  );
}
