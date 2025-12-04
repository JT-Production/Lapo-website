"use client";
import React from "react";
import Navbar from "@/components/Navbar";
import ProductHero from "@/components/products/ProductsHero";
import ProductDetails from "@/components/products/ProductDetails";
import ProductInterest from "@/components/products/ProductInterest";
import ProductDocuments from "@/components/products/ProductDocuments";
import ProductFAQ from "@/components/products/ProductFAQ";
import RelatedProducts from "@/components/products/RelatedProducts";
import ProductCTA from "@/components/products/ProductCTA";
import Footer from "@/components/Footer";
import FixedBenefits from "@/components/products/FixedBenefits";
const faqData = [
  {
    question: "What is a Fixed Deposit Account?",
    answer:
      "A Fixed Deposit Account allows you to lock a specific amount of money for an agreed period while earning a higher interest rate than a regular savings account.",
  },
  {
    question: "What do I stand to gain from this account?",
    answer:
      "You earn attractive, guaranteed interest on your funds, enjoy secure investment, and receive your capital plus interest at maturity.",
  },
  {
    question: "What is the minimum amount I can fix?",
    answer:
      "The minimum opening amount varies, but typically starts from ₦50,000 depending on the chosen tenure.",
  },
  {
    question: "Do I earn interest?",
    answer:
      "Yes. Interest is fixed for the duration of your deposit and paid on maturity based on the agreed rate.",
  },
  {
    question: "Can I withdraw before the maturity date?",
    answer:
      "Early withdrawal is possible but may attract a reduced interest rate or penalties depending on the bank’s terms.",
  },
  {
    question: "What are the available tenures?",
    answer:
      "Tenure options usually range from 30 days to 360 days, depending on how long you want to lock your funds.",
  },
];

export default function SavingsPage() {
  return (
    <div className="bg-[#F3F3F3] min-h-screen">
      <Navbar />

      <div className="lg:mx-30 md:mx-10  mx-4 pt-32">
        <ProductHero
          title="Fixed"
          highlight="Deposit Account"
          subtitle="Sieze the opportunity to save funds that you do not immediately have need for and in addition, generate high interest on it."
        />

        {/* MAIN TWO-COLUMN LAYOUT */}
        <div className="grid grid-cols-1 md:grid-cols-[0.65fr_0.35fr] gap-8 items-stretch mt-16">
          {/* LEFT COLUMN */}
          <div className="flex flex-col gap-8 h-full">
            <ProductDetails text="This is a savings product available to individuals, unions, clubs, and registered business  organizations. It allows clients to save funds that they do not immediately have need for and  generate interest on it." />
            <FixedBenefits />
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
              Find answers to your questions about our fixed deposit <br />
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
