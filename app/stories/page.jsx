"use client";
import React from "react";
import Navbar from "@/components/Navbar";
import ProductHero from "@/components/products/ProductsHero";
import Footer from "@/components/Footer";
import ResourceCategories from "@/components/ResourceCategories";
import ArticlesSection from "@/components/ArticlesSection";

export default function StoryPage() {
  return (
    <div className="bg-[#F3F3F3] min-h-screen">
      <Navbar />
      <div className="lg:mx-30 md:mx-10 mx-4 pt-32">
        <ProductHero
          title="Stories that Inspire"
          highlight=""
          subtitle="Dive into experts tips, insight and real-life stories that drives change and impact"
        />
        <ArticlesSection />
      </div>
      <Footer />
    </div>
  );
}
