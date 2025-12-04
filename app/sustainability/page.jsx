"use client";
import React from "react";
import Navbar from "@/components/Navbar";
import OrangeHero from "@/components/products/OrangeHero";
import Footer from "@/components/Footer";
import SustainabilitySection from "@/components/SustainabilitySection";
import SustainabilityHero from "@/components/SustainabilityHero";
import ProductCTA from "@/components/products/ProductCTA";

export default function SustainabilityPage() {
  return (
    <div className="bg-[#F3F3F3] min-h-screen">
      <Navbar />
      <div className="lg:mx-30 md:mx-10 mx-4  pt-32">
        <OrangeHero
          title="Creating a Better Tomorrow, Today."
          highlight=""
          subtitle="LAPO Microfinance Bank integrates sustainability into every aspect of  banking—ensuring prosperity for businesses, empowerment for individuals, and protection for our planet"
        />
        <SustainabilitySection />
      </div>

      <Footer />
    </div>
  );
}
