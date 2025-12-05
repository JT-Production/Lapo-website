"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import React, { useState, useEffect, useRef } from "react";
import Image from "next/image";
import logo from "../assets/images/lapo-logo.png";
import AOS from "aos";
import "aos/dist/aos.css";
import { AiOutlineMenu, AiOutlineClose } from "react-icons/ai";

export default function Navbar() {
  const pathname = usePathname();

  const [menuOpen, setMenuOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [mediaOpen, setMediaOpen] = useState(false);

  // store timer safely
  const closeTimer = useRef(null);

  useEffect(() => {
    AOS.init();
  }, []);

  const startCloseTimer = () => {
    closeTimer.current = setTimeout(() => {
      setDropdownOpen(false); // closes products dropdown
      setMediaOpen(false); // closes media dropdown
    }, 200);
  };

  const cancelCloseTimer = () => {
    clearTimeout(closeTimer.current);
  };

  const navLinks = [
    { label: "About", href: "/about" },
    { label: "Product", href: "/products/save", dropdown: true },
    { label: "Sustainability", href: "/sustainability" },
    { label: "Media", href: "/press-release", dropdownMedia: true },
    { label: "Contact Us", href: "/contact" },
  ];

  return (
    <div className="">
      <div className="fixed z-50 w-full px-4">
        <div
          className="bg-[#FFCA95] p-3.5 w-full flex justify-between items-center  
               rounded-[40px] shadow-md"
          data-aos="fade-down"
        >
          {/* your navbar content */}

          {/* Logo */}
          <Link href="/">
            <Image
              src={logo}
              className="w-28"
              width={1000}
              height={1000}
              alt="logo"
            />
          </Link>

          {/* Desktop Menu */}
          <ul className="lg:flex justify-between gap-6 items-center hidden">
            {/* ABOUT */}

            {/* OTHER LINKS */}
            {navLinks.map((link) => (
              <li
                key={link.label}
                className={`cursor-pointer relative ${
                  pathname === link.href ? "text-primary font-semibold" : ""
                }`}
                onMouseEnter={() => {
                  if (link.dropdown) {
                    cancelCloseTimer();
                    setDropdownOpen(true);
                  }
                  if (link.dropdownMedia) {
                    cancelCloseTimer();
                    setMediaOpen(true);
                  }
                }}
                onMouseLeave={() => {
                  if (link.dropdown) startCloseTimer();
                  if (link.dropdownMedia) startCloseTimer();
                }}
              >
                {link.dropdown || link.dropdownMedia ? (
                  <span>{link.label}</span>
                ) : (
                  <Link href={link.href}>{link.label}</Link>
                )}
              </li>
            ))}
          </ul>

          {/* Desktop CTA */}
          <div className="lg:flex justify-between gap-2 hidden">
            <Link
              href="https://retail-mvp.lapo-nigeria.org/auth/login"
              className="border-2 border-primary py-2 px-6 rounded-4xl"
            >
              Sign in
            </Link>
            <Link
              href="https://test-instant-account.lapo-nigeria.org/"
              className="bg-primary text-white rounded-4xl px-8 py-3"
            >
              Create Account
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <div
            className="lg:hidden block p-3 bg-white rounded-4xl cursor-pointer"
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            {menuOpen ? (
              <AiOutlineClose className="text-xl" />
            ) : (
              <AiOutlineMenu className="text-xl" />
            )}
          </div>
        </div>

        {/* MOBILE MENU */}
        {menuOpen && (
          <div className="lg:hidden mt-3 bg-[#FFCA95] rounded-3xl p-6 shadow-md animate-fade-in z-50">
            <ul className="flex flex-col gap-4">
              {navLinks.map((link) => (
                <li
                  key={link.label}
                  className="border-b border-orange-300 pb-2"
                >
                  <Link
                    href={link.href}
                    className="text-black text-lg"
                    onClick={() => setMenuOpen(false)}
                  >
                    {link.label}
                  </Link>

                  {/* PRODUCT ACCORDION */}
                  {link.dropdown && (
                    <div className="mt-3 space-y-3 pl-3 text-sm text-gray-700">
                      <p className="font-semibold">Savings</p>
                      <p>Xpress Savings Account</p>
                      <p className="font-semibold mt-2">Loans</p>
                      <p>MSME Loan</p>
                      <p>Regular Loan</p>
                      <p className="font-semibold mt-2">Digital Banking</p>
                      <p>Mobile App</p>
                      <p>LAPO MfB Card</p>
                      <p className="font-semibold mt-2">POS Terminal</p>
                      <p>LAPO MfB PoS</p>
                    </div>
                  )}
                </li>
              ))}
            </ul>

            {/* MOBILE CTA */}
            <div className="flex flex-col gap-3 mt-6">
              <button className="border-2 border-primary py-2 rounded-2xl text-center">
                Sign in
              </button>
              <Link
                href="https://instant-account.lapo-nigeria.org/"
                className="bg-primary text-white rounded-2xl py-3 text-center"
              >
                Create Account
              </Link>
            </div>
          </div>
        )}
        {/* MEDIA DROPDOWN */}
        {mediaOpen && (
          <div
            className="
      absolute left-0 right-0 top-[85px]
      bg-white p-10 rounded-3xl shadow-xl z-0
    "
            onMouseEnter={cancelCloseTimer}
            onMouseLeave={startCloseTimer}
          >
            <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
              {/* BLOGS */}
              <div>
                <p className="font-semibold text-xs mb-4 text-gray-500 tracking-wide">
                  BLOGS
                </p>

                <DropMediaLink
                  href="/newsroom"
                  pathname={pathname}
                  title="Press Release"
                  desc="Read about the breaking news of the Bank"
                />

                <DropMediaLink
                  href="/stories"
                  pathname={pathname}
                  title="Articles"
                  desc="Read about our articles to keep you up to date"
                />
              </div>

              {/* GALLERY */}
              <div>
                <p className="font-semibold text-xs mb-4 text-gray-500 tracking-wide">
                  GALLERY
                </p>

                <DropMediaLink
                  href="/press"
                  pathname={pathname}
                  title="Pictures"
                  desc="View pictures from our archive"
                />

                <DropMediaLink
                  href="/videos"
                  pathname={pathname}
                  title="Videos"
                  desc="Watch and learn more about our impact stories."
                />
              </div>

              {/* RESOURCES */}
              <div>
                <p className="font-semibold text-xs mb-4 text-gray-500 tracking-wide">
                  RESOURCES
                </p>

                <DropMediaLink
                  href="/resources"
                  pathname={pathname}
                  title="Resources"
                  desc="See our yearly reports, brand kits and more"
                />
              </div>
            </div>
          </div>
        )}

        {/* FULL-WIDTH DROPDOWN — NOW OUTSIDE NAVBAR (NO OVERLAP ISSUE) */}
        {dropdownOpen && (
          <div
            className="
            absolute left-0 right-0 top-[85px]
            bg-white p-10 rounded-3xl shadow-xl z-0
          "
            onMouseEnter={cancelCloseTimer}
            onMouseLeave={startCloseTimer}
          >
            {/* GRID */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
              {/* SAVINGS */}
              <div>
                <p className="font-semibold text-xs mb-4 tracking-wide text-gray-600">
                  SAVINGS
                </p>

                <div className="space-y-4">
                  <DropLink
                    href="/products/xpress-saving"
                    pathname={pathname}
                    title="Xpress Savings Account"
                    desc="A very flexible and convenient savings account"
                  />

                  <DropLink
                    href="/products/pikin-n-i"
                    pathname={pathname}
                    title="My Pikin and I Savings"
                    desc="Save with your children for your children"
                  />

                  <DropLink
                    href="/products/fixed-deposit"
                    pathname={pathname}
                    title="Fixed Deposit"
                    desc="Earn more with fixed-term deposits"
                  />

                  <Link
                    href="/products/save"
                    className="inline-block mt-3 cursor-pointer bg-primary text-white px-5 py-2 rounded-full text-sm"
                  >
                    View all Savings Products →
                  </Link>
                </div>
              </div>

              {/* LOANS */}
              <div>
                <p className="font-semibold text-xs mb-4 tracking-wide text-gray-600">
                  LOANS
                </p>

                <div className="space-y-4">
                  <DropLink
                    href="/products/msme"
                    pathname={pathname}
                    title="MSME Loan"
                    desc="Loans to grow your business"
                  />

                  <DropLink
                    href="/products/regular-loans"
                    pathname={pathname}
                    title="Regular Loan"
                    desc="Designed for group methodology"
                  />

                  <DropLink
                    href="/products/agriculture-loan"
                    pathname={pathname}
                    title="Agriculture Loan"
                    desc="Helping farmers achieve better results"
                  />

                  <Link
                    href="/products/easy-access"
                    className="inline-block mt-3 bg-primary text-white px-5 py-2 rounded-full text-sm"
                  >
                    View all Loan Products →
                  </Link>
                </div>
              </div>

              {/* DIGITAL BANKING */}
              <div>
                <p className="font-semibold text-xs mb-4 tracking-wide text-gray-600">
                  DIGITAL BANKING
                </p>

                <div className="space-y-4">
                  <DropLink
                    href="/products/mobile-app"
                    pathname={pathname}
                    title="Mobile App"
                    desc="Bank on the go"
                  />

                  <DropLink
                    href="/products/card"
                    pathname={pathname}
                    title="LAPO MfB Card"
                    desc="Shop. Pay. Withdraw."
                  />
                </div>
              </div>

              {/* POS TERMINAL */}
              <div>
                <p className="font-semibold text-xs mb-4 tracking-wide text-gray-600">
                  POS TERMINAL
                </p>

                <div className="space-y-4">
                  <DropLink
                    href="/products/save"
                    pathname={pathname}
                    title="LAPO MfB PoS"
                    desc="Payment Solution to fuel your growth"
                  />
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
function DropMediaLink({ href, pathname, title, desc }) {
  const isActive = pathname === href;

  return (
    <Link
      href={href}
      className={`
        block p-3 rounded-xl transition
        ${isActive ? "bg-[#FFEFD9]" : "hover:bg-gray-100"}
      `}
    >
      <p className="text-sm font-semibold">{title}</p>
      <p className="text-xs text-gray-600">{desc}</p>
    </Link>
  );
}

/* Component for dropdown links */
function DropLink({ href, pathname, title, desc }) {
  return (
    <Link
      href={href}
      className={`
        block p-3 rounded-xl transition
        ${pathname === href ? "bg-[#FFE4C7]" : "hover:bg-gray-100"}
      `}
    >
      <p className=" text-xl">{title}</p>
      <p className="text-xs text-gray-600">{desc}</p>
    </Link>
  );
}
