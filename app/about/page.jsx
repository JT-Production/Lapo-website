"use client";
import React from "react";
import Navbar from "@/components/Navbar";
import AboutHero from "@/components/AboutHero";
import AboutStats from "@/components/AboutStats";
import AboutTabs from "@/components/tabs/AboutTabs";
import Footer from "@/components/Footer";
export default function AboutPage() {
  return (
    <div className="min-h-screen bg-[#F3F3F3]">
      <Navbar />

      {/* MAIN CONTENT WRAPPER */}
      <div className="max-wxl lg:mx-30 px-4 lg:px-0 py-10">
        <AboutHero />

        {/* STATS SECTION */}
        <AboutStats />
        <AboutTabs />
      </div>
      <Footer />
    </div>
  );
}
