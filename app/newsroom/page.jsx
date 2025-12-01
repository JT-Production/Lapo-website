"use client";
import React, { useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Image from "next/image";
import { IoChevronDown } from "react-icons/io5";

// HERO MAIN ARTICLE IMAGE
import heroImg from "../../assets/images/press-hero.png";

// PRESS CARD IMAGES
import news from "../../assets/images/news.png";

export default function NewsRoom() {
  const pressItems = [
    {
      src: news,
      title:
        "LAPO Microfinance Bank Champions Climate Resilience Through Sustainable Finance Dialogue",
      date: "Tue May 30 2025",
    },
    {
      src: news,
      title:
        "LAPO Microfinance Bank Champions Climate Resilience Through Sustainable Finance Dialogue",
      date: "Tue May 30 2025",
    },
    {
      src: news,
      title:
        "LAPO Microfinance Bank Champions Climate Resilience Through Sustainable Finance Dialogue",
      date: "Tue May 30 2025",
    },
    {
      src: news,
      title:
        "LAPO Microfinance Bank Champions Climate Resilience Through Sustainable Finance Dialogue",
      date: "Tue May 30 2025",
    },
    {
      src: news,
      title:
        "LAPO Microfinance Bank Champions Climate Resilience Through Sustainable Finance Dialogue",
      date: "Tue May 30 2025",
    },
    {
      src: news,
      title:
        "LAPO Microfinance Bank Champions Climate Resilience Through Sustainable Finance Dialogue",
      date: "Tue May 30 2025",
    },
    {
      src: news,
      title:
        "LAPO Microfinance Bank Champions Climate Resilience Through Sustainable Finance Dialogue",
      date: "Tue May 30 2025",
    },
    {
      src: news,
      title:
        "LAPO Microfinance Bank Champions Climate Resilience Through Sustainable Finance Dialogue",
      date: "Tue May 30 2025",
    },
    {
      src: news,
      title:
        "LAPO Microfinance Bank Champions Climate Resilience Through Sustainable Finance Dialogue",
      date: "Tue May 30 2025",
    },
  ];

  // 🔥 Dynamic Search State
  const [searchQuery, setSearchQuery] = useState("");

  // 🔥 Filtered Results
  const filteredPress = pressItems.filter((item) =>
    item.title.toLowerCase().includes(searchQuery.toLowerCase())
  );

  // 🔥 Sort Dropdown State
  const [sortOption, setSortOption] = useState("Newest");
  const [dropdownOpen, setDropdownOpen] = useState(false);

  // 🔥 Sort logic (newest ↔ oldest)
  const sortedPress = [...filteredPress].sort((a, b) => {
    if (sortOption === "Newest") {
      return new Date(b.date) - new Date(a.date);
    }
    return new Date(a.date) - new Date(b.date);
  });

  return (
    <div className="bg-[#EDEDED] min-h-screen">
      <Navbar />

      {/* TITLE */}
      <div className="pt-28 pb-8 text-center">
        <h1 className="text-4xl font-semibold">News Room</h1>
        <p className="text-gray-500 mt-2">
          Stay updated with announcements, milestones, and events shaping our
          journey.
        </p>
      </div>

      {/* MAIN FEATURED PRESS */}
      <div className="max-w-7xl mx-auto px-6">
        <div className="bg-white rounded-xl shadow-md overflow-hidden flex flex-col lg:flex-row">
          {/* TEXT */}
          <div className="p-8 lg:w-1/2">
            <p className="text-xs font-semibold text-gray-400 mb-2">INSIGHT</p>

            <h2 className="text-2xl font-semibold leading-tight">
              LAPO Microfinance Bank Honoured with Multiple National Awards for
              Impact in MSME Growth, Women Empowerment, Agricultural Finance,
              and Human Capital Development
            </h2>

            <p className="text-gray-600 text-sm mt-4 leading-relaxed">
              LAPO Microfinance Bank has received multiple high-profile awards
              from key national institutions in recognition of its significant
              contributions to enterprise development…
            </p>

            <p className="text-xs text-gray-500 mt-6">Tue May 20 2025</p>
          </div>

          {/* IMAGE */}
          <div className="lg:w-1/2 h-80 lg:h-auto relative">
            <Image
              src={heroImg}
              alt="Press hero"
              fill
              className="object-cover"
            />
          </div>
        </div>
      </div>

      {/* PRESS LIST */}
      <div className="max-w-7xl mx-auto px-6 mt-16">
        <h2 className="text-xl font-semibold mb-6">All Press Releases</h2>

        {/* SEARCH + SORT */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-10">
          
          {/* SEARCH */}
          <div className="flex items-center w-full md:w-1/2 bg-white shadow-sm border rounded-full px-4 h-12">
            <input
              type="text"
              placeholder="Search News"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="flex-1 focus:outline-none text-sm text-gray-600"
            />
          </div>

          {/* FILTER DROPDOWN */}
          <div className="relative">
            <div
              className="flex items-center gap-2 bg-white shadow-sm border rounded-full px-4 h-12 w-full md:w-fit cursor-pointer"
              onClick={() => setDropdownOpen(!dropdownOpen)}
            >
              <p className="text-sm text-gray-600">{sortOption}</p>
              <IoChevronDown
                className={`text-gray-600 text-xl transition-transform ${
                  dropdownOpen ? "rotate-180" : ""
                }`}
              />
            </div>

            {dropdownOpen && (
              <div className="absolute mt-2 w-full md:w-40 bg-white shadow-md border rounded-lg py-2 z-20">
                <p
                  className="px-4 py-2 text-sm hover:bg-gray-100 cursor-pointer"
                  onClick={() => {
                    setSortOption("Newest");
                    setDropdownOpen(false);
                  }}
                >
                  Newest
                </p>
                <p
                  className="px-4 py-2 text-sm hover:bg-gray-100 cursor-pointer"
                  onClick={() => {
                    setSortOption("Oldest");
                    setDropdownOpen(false);
                  }}
                >
                  Oldest
                </p>
              </div>
            )}
          </div>
        </div>

        {/* GRID OF PRESS CARDS */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {sortedPress.map((item, index) => (
            <div
              key={index}
              style={{ animationDelay: `${index * 0.15}s` }}
              className="
                bg-white shadow rounded-xl overflow-hidden transition-all duration-300
                hover:shadow-xl hover:-translate-y-2

                opacity-0 animate-[fadeUp_.6s_ease_forwards]
              "
            >
              <div className="h-48 relative overflow-hidden">
                <Image
                  src={item.src}
                  alt={item.title}
                  fill
                  className="object-cover transition-transform duration-500 hover:scale-110"
                />
              </div>

              <div className="p-4">
                <div className="flex items-center justify-between text-xs text-gray-500">
                  <span>Insight</span>
                  <span>{item.date}</span>
                </div>

                <h3 className="font-semibold text-sm mt-3 leading-snug">
                  {item.title}
                </h3>

                <p className="text-xs text-gray-500 mt-2">
                  LAPO Microfinance Bank, one of Nigeria’s leading microfinance
                  institutions, held a strong conversation on climate and
                  sustainable finance…
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <Footer />
    </div>
  );
}
