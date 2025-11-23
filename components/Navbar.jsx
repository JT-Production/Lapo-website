"use client";

import Link from "next/link";
import React, { useState, useEffect } from "react";
import logo from "../assets/images/lapo-logo.png";
import Image from "next/image";
import AOS from "aos";
import "aos/dist/aos.css";

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    AOS.init();
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div
      className={`mx-30 mt-2 bg-no-repeat bg-cover bg-center transition-all duration-300 ${
        isScrolled ? "fixed top-0 left-0 right-0 z-50 mx-0" : ""
      }`}
      data-aos={isScrolled ? "fade-down" : undefined}
      data-aos-duration="300"
    >
      <div
        className={`bg-[#012413] p-3.5 px-7 flex justify-between items-center rounded-[40px] shadow-md transition-all duration-300`}
        data-aos={`${isScrolled ? "" : "fade-down"}`}
        data-aos-once="false"
      >
        <Link href={"/"}>
          {" "}
          <Image src={logo} alt="logo" className="w-28" width={1000} height={1000} />
        </Link>
        <ul className="flex justify-between gap-6 items-center text-white">
          <li>About</li>
          <li>Product</li>
          <li>Sustainability</li>
          <li>Media</li>
          <li>Contact Us</li>
        </ul>
        <div className="flex justify-between gap-2 text-white">
          <button className="border-2 border-primary py-2 px-6 rounded-4xl text-l">
            Sign in
          </button>
          <button className="bg-primary text-white rounded-4xl px-8 text-l">
            Join LAO
          </button>
        </div>
      </div>
    </div>
  );
}
