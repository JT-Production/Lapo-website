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
    <div className={`mx-30  mt-2  bg-no-repeat bg-cover bg-center `}>
        <div className='bg-[#FFCA95] p-3.5 px-7 flex justify-between items-center rounded-[40px] shadow-md'>
            <Link href={"/"}> <Image src={logo} className='w-28' width={1000} height={1000}/></Link>
            <ul className='flex justify-between gap-6 items-center text-whit'>
                <li>About</li>
                <li>Product</li>
                <li>Sustainability</li>
                <li>Media</li>
                <li>Contact Us</li>
            </ul>
            <div className='flex justify-between gap-2 text-whit'>
                <button className='border-2 border-primary py-2 px-6 rounded-4xl text-l'>Sign in</button>
                <button className='bg-primary text-white rounded-4xl px-8 text-l'>Join LAO</button>
            </div>
           

        </div>
      </div>
    
  );
}
