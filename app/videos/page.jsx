"use client";
import React from "react";
import Navbar from "@/components/Navbar";
import ProductHero from "@/components/products/ProductsHero";
import Footer from "@/components/Footer";
import ArticlesSection from "@/components/ArticlesSection";
import VideosGallery from "@/components/Videos";

export default function VideoPage() {
  return (
    <div className="bg-[#F3F3F3] min-h-screen">
      <Navbar />
      <div className="lg:mx-30 md:mx-10 mx-4 pt-32">
        <ProductHero
          title="A Video Is Worth More"
          highlight=""
          subtitle="Explore our galleries to see videos of past seminars, training, meetings and other events"
        />
        <VideosGallery />
      </div>
      <Footer />
    </div>
  );
}
