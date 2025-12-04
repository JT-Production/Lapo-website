"use client";
import React from "react";
import Navbar from "@/components/Navbar";
import ProductHero from "@/components/products/ProductsHero";
import ProductDetails from "@/components/products/ProductDetails";
import ProductInterest from "@/components/products/ProductInterest";
import ProductBenefits from "@/components/products/ProductBenefits";
import ProductDocuments from "@/components/products/ProductDocuments";
import ProductFAQ from "@/components/products/ProductFAQ";
import RelatedProducts from "@/components/products/RelatedProducts";
import ProductCTA from "@/components/products/ProductCTA";
import Footer from "@/components/Footer";
const faqData = [
  {
    question: "Who can open this account?",
    answer:
      "Any individual with valid identification can open an Xpress Savings Account.",
  },
  {
    question: "How can I withdraw money?",
    answer:
      "Withdrawals can be made via LAPO branches or using Pocket Money banking service.",
  },
  {
    question: "What is the minimum balance?",
    answer: "The minimum operating balance is ₦1,000.",
  },
  {
    question: "Do I earn interest?",
    answer: "Yes, the account offers competitive interest rates.",
  },
];
export default function SavingsPage() {
  return (
    <div className="bg-[#F3F3F3] min-h-screen ">
      <Navbar />

      <div className="lg:mx-30 md:mx-10 mx-4  pt-32">
        <ProductHero
          title="X-press"
          highlight="Saving Account"
          subtitle="With a minimum opening deposit of NGN 1,000 you can start taking important steps to secure your financial future."
        />

        {/* MAIN TWO-COLUMN LAYOUT */}
        <div className="grid grid-cols-1 md:grid-cols-[0.65fr_0.35fr] gap-8 items-stretch mt-16">
          {/* LEFT COLUMN */}
          <div className="flex flex-col gap-8 h-full">
            <ProductDetails
              text=" The Xpress Savings Account provides a convenient and flexible savings
          option for clients who wish to save voluntarily. This account allows
          for easy access to funds, making it ideal for managing day-to-day
          expenses while earning interest on the balance."
            />
            <ProductBenefits />
          </div>

          {/* RIGHT COLUMN */}
          <div className="flex flex-col gap-8 h-full">
            <ProductInterest />
            <ProductDocuments
              title="Documents"
              items={[
                "Duly completed application form",
                "Two passport photographs",
                "Current utility bill",
                "A valid means of ID (National ID, Driver’s License, Voter’s Card, or International Passport)",
              ]}
              image="https://res.cloudinary.com/dbpjskran/image/upload/v1764529311/e504e52425c2946ca48b6033286a31b3e7281b0e_fuw7wz.png"
            />
          </div>
        </div>
        <ProductFAQ
          subtitle={
            <>
              Find answers to your questions about our savings <br />
              offerings and application process.
            </>
          }
          faqs={faqData}
        />
        <RelatedProducts />
        <ProductCTA />
      </div>
      <Footer />
    </div>
  );
}
