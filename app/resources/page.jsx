"use client";
import React from "react";
import Navbar from "@/components/Navbar";
import ProductHero from "@/components/products/ProductsHero";
import Footer from "@/components/Footer";
import ResourceCategories from "@/components/ResourceCategories";

export default function EasyPage() {
  return (
    <div className="bg-[#F3F3F3] min-h-screen">
      <Navbar />
      <div className="lg:mx-30 md:mx-10 mx-4 pt-32">
        <ProductHero
          title="Download Our Resources"
          highlight=""
          subtitle="Access and download our SDG badges, annual report, brochures, and other resources"
        />
        <ResourceCategories />
      </div>
      <Footer />
    </div>
  );
}
