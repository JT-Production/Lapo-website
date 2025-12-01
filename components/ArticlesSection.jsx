"use client";
import { useState } from "react";
import { FiSearch } from "react-icons/fi";
import { IoChevronDown } from "react-icons/io5";
import Image from "next/image";

// Dummy Articles
const articlesData = [
  {
    id: 1,
    category: "Insight",
    date: "Tue May 20 2025",
    title:
      "LAPO Microfinance Bank Champions Climate Resilience Through Sustainable Finance Dialogue",
    excerpt:
      "LAPO Microfinance Bank, one of Nigeria’s leading microfinance institutions, is driving conversation on climate and sustainable finance...",
    image:
      "https://res.cloudinary.com/dbpjskran/image/upload/v1764609500/324339e0af314f5f8ede64a7dd1844480fdd8027_nczb7l.png",
  },
  {
    id: 2,
    category: "Insight",
    date: "Tue May 20 2025",
    title:
      "LAPO Microfinance Bank Champions Climate Resilience Through Sustainable Finance Dialogue",
    excerpt:
      "LAPO Microfinance Bank, one of Nigeria’s leading microfinance institutions, is driving conversation on climate and sustainable finance...",
    image:
      "https://res.cloudinary.com/dbpjskran/image/upload/v1764609500/324339e0af314f5f8ede64a7dd1844480fdd8027_nczb7l.png",
  },
  {
    id: 3,
    category: "Insight",
    date: "Tue May 20 2025",
    title:
      "LAPO Microfinance Bank Champions Climate Resilience Through Sustainable Finance Dialogue",
    excerpt:
      "LAPO Microfinance Bank, one of Nigeria’s leading microfinance institutions, is driving conversation on climate and sustainable finance...",
    image:
      "https://res.cloudinary.com/dbpjskran/image/upload/v1764609500/324339e0af314f5f8ede64a7dd1844480fdd8027_nczb7l.png",
  },
];

export default function ArticlesSection() {
  const [search, setSearch] = useState("");
  const [sortType, setSortType] = useState("Newest");

  const filteredArticles = articlesData.filter((article) =>
    article.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="w-full bg-[#F7F7F7] py-16">
      {/* SEARCH & FILTER */}
      <div className="lg:mx-30 md:mx-10 mx-5 flex flex-col md:flex-row items-center justify-between gap-4 mb-10">
        {/* Search Bar */}
        <div className="relative w-full md:w-2/3">
          <FiSearch className="absolute left-4 top-3 text-gray-400 text-xl" />

          <input
            type="text"
            placeholder="Search News"
            className="w-full rounded-full py-3 pl-12 pr-6 border border-gray-300 bg-white outline-none"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        {/* Sort Dropdown */}
        <div className="relative w-full md:w-1/3">
          <button className="w-full border border-gray-300 py-3 px-4 rounded-full bg-white flex justify-between items-center cursor-pointer">
            {sortType}
            <IoChevronDown />
          </button>
        </div>
      </div>

      {/* HEADING */}
      <h2 className="text-3xl  mb-8">All Articles</h2>

      {/* ARTICLES GRID */}
      <div className=" grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {filteredArticles.map((article) => (
          <div
            key={article.id}
            className="bg-white rounded-2xl overflow-hidden shadow-md"
          >
            {/* IMAGE */}
            <Image
              src={article.image}
              width={1000}
              height={1000}
              alt="Article Image"
              className="w-full h-64 object-cover"
            />

            {/* CONTENT */}
            <div className="p-5 space-y-2">
              <div className="flex justify-between text-sm text-gray-500">
                <p>{article.category}</p>
                <p>{article.date}</p>
              </div>

              <h3 className="font-semibold text-lg leading-snug">
                {article.title}
              </h3>

              <p className="text-gray-600 text-sm leading-relaxed">
                {article.excerpt}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
