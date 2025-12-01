"use client";
import React from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Image from "next/image";
import press1 from "../../assets/images/press1.png";
import press2 from "../../assets/images/press2.png";
import press3 from "../../assets/images/press3.png";
import press4 from "../../assets/images/press4.png";
import press5 from "../../assets/images/press5.png";

export default function GalleryPage() {
  const images = [
    { src: press1, label: "Sustainable Finance Conference 2.0" },
    { src: press2, label: "Sustainable Finance Conference 2.0" },
    { src: press3, label: "Sustainable Finance Conference 2.0" },
    { src: press4, label: "Sustainable Finance Conference 2.0" },
    { src: press5, label: "Sustainable Finance Conference 2.0" },
    { src: press5, label: "Sustainable Finance Conference 2.0" },
    { src: press1, label: "Sustainable Finance Conference 2.0" },
    { src: press2, label: "Sustainable Finance Conference 2.0" },
    { src: press3, label: "Sustainable Finance Conference 2.0" },
    { src: press1, label: "Sustainable Finance Conference 2.0" },
    { src: press2, label: "Sustainable Finance Conference 2.0" },
    { src: press3, label: "Sustainable Finance Conference 2.0" },
    { src: press4, label: "Sustainable Finance Conference 2.0" },
    { src: press5, label: "Sustainable Finance Conference 2.0" },
    { src: press5, label: "Sustainable Finance Conference 2.0" },
  ];

  return (
    <div className="bg-[#F3F3F3] min-h-screen">
      <Navbar />

      {/* HERO SECTION */}
      <div className="pt-40 pb-16 bg-[#FF9900] w-full">
        <div className="text-center text-white px-6">
          <h1 className="text-4xl font-semibold">A Picture Worth More</h1>
          <p className="mt-4 max-w-2xl mx-auto text-sm">
            Explore our galleries to see pictures from past seminars, trainings,
            meetings and other events.
          </p>
        </div>
      </div>

      {/* GALLERY SECTION */}
      <div className="max-w-7xl mx-auto px-6 py-16">
        <h2 className="text-2xl font-semibold mb-8">Pictures Gallery</h2>

        {/* GRID */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {images.map((item, index) => (
            <div
              key={index}
              style={{
                animationDelay: `${index * 0.15}s`
              }}
              className={`
                rounded-lg overflow-hidden bg-white shadow transform transition-all duration-300
                hover:scale-[1.04] hover:shadow-xl hover:-translate-y-2

                /* ZIG-ZAG UP */
                ${index % 2 === 1 ? "-mt-10" : "mt-0"}
                ${index % 3 === 0 ? "lg:mt-0" : ""}

                /* STAGGER ANIMATION */
                opacity-0 animate-[fadeUp_.6s_ease_forwards]
              `}
            >
              <Image
                src={item.src}
                alt={item.label}
                className="w-full h-64 object-cover transition-transform duration-500 hover:scale-110"
                width={600}
                height={400}
              />
              <p className="text-sm p-4 text-gray-700">{item.label}</p>
            </div>
          ))}
        </div>

        {/* LOAD MORE BUTTON */}
        <div className="flex justify-center mt-12">
          <button className="px-6 py-3 border border-gray-400 rounded-lg text-sm hover:bg-gray-100 transition">
            Load More
          </button>
        </div>
      </div>

      <Footer />
    </div>
  );
}