"use client";
import React from "react";
import Navbar from "@/components/Navbar";

import Footer from "@/components/Footer";
import ContactCards from "@/components/ContactCards";
import ComplaintsSection from "@/components/Concerns";

export default function SustainabilityPage() {
  return (
    <div className="bg-[#F3F3F3]  min-h-screen">
      <Navbar />
      <div className="lg:mx-30 md:mx-10 mx-4 pt-32">
        <ContactCards />
        <ComplaintsSection />
      </div>

      <Footer />
    </div>
  );
}
