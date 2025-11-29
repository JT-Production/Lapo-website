"use client";

import Link from "next/link";
import React, { useState, useEffect } from "react";
import logo from "../assets/images/lapo-logo.png";
import Image from "next/image";
import AOS from "aos";
import "aos/dist/aos.css";
import { AiOutlineMenu } from "react-icons/ai";
import { AiOutlineClose } from "react-icons/ai";

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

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

  const navLinks = [
    { label: "About", href: "/about" },
    { label: "Product", href: "/" },
    { label: "Sustainability", href: "/" },
    { label: "Media", href: "/" },
    { label: "Contact Us", href: "/" },
  ];

  return (
    <div
      className={`${
        isScrolled
          ? "fixed mt-5 z-9999 right-0 left-0 mx-5 lg:mx-30 md:mx-10"
          : "lg:mx-30 md:mx-10 mx-5 mt-2"
      } bg-no-repeat bg-cover bg-center`}
      data-aos="fade-down"
    >
      <div
        className={`bg-[#FFCA95] p-3.5 px-7 flex justify-between items-center rounded-[40px] shadow-md`}
        data-aos={`${isScrolled ? "fade-down" : undefined}`}
      >
        <Link href={"/"}>
          <Image src={logo} className="w-28" width={1000} height={1000} />
        </Link>

        <ul className="lg:flex justify-between gap-6 items-center text-whit hidden">
          {navLinks.map((link) => (
            <li key={link.label}>
              <Link href={link.href}>{link.label}</Link>
            </li>
          ))}
        </ul>

        <div className="lg:flex justify-between gap-2 text-whit hidden">
          <button className="border-2 border-primary py-2 px-6 rounded-4xl text-l cursor-pointer">
            Sign in
          </button>
          <Link href={"https://instant-account.lapo-nigeria.org/"} className="bg-primary text-white rounded-4xl px-8 py-3 text-l cursor-pointer">
            Create Account
          </Link>
        </div>

        <div
          className="lg:hidden block p-3 bg-white rounded-4xl cursor-pointer"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? (
            <AiOutlineClose className="text-xl" />
          ) : (
            <AiOutlineMenu className="text-xl" />
          )}
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      <div
        className={`lg:hidden overflow-hidden transition-all duration-300 ease-in-out ${
          menuOpen ? "max-h-98 z-10" : "max-h-0"
        }`}
      >
        <div className="bg-[#FFCA95] p-4 mt-2 shadow-md h-full rounded-2xl">
          <ul className="flex flex-col gap-4">
            {navLinks.map((link) => (
              <li key={link.label} className="border-b border-orange-200 pb-1">
                <Link
                  href={link.href}
                  className="text-black hover:text-primary transition-colors"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
          <div className="flex flex-col gap-2 mt-4 w-fit">
            <button className="border-2 border-primary py-2.5 px-6 rounded-4xl text-sm cursor-pointer">
              Sign in
            </button>
            <button className="bg-primary text-white rounded-4xl px-8 py-3 text-sm cursor-pointer">
              Join LAPO
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
