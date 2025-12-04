"use client";
import React from "react";
import Navbar from "@/components/Navbar";
import OrangeHero from "@/components/products/OrangeHero";
import ProductDetails from "@/components/products/ProductDetails";
import ProductInterest from "@/components/products/ProductInterest";
import ProductDocuments from "@/components/products/ProductDocuments";
import ProductFAQ from "@/components/products/ProductFAQ";
import RelatedProducts from "@/components/products/RelatedProducts";
import LoanStepsSection from "@/components/products/LoanStep";
import Footer from "@/components/Footer";
import LoanSummary from "@/components/products/LoanSummary";
import MsmeFeatures from "@/components/products/MsmeFeatures";
import RegularBenefits from "@/components/products/RegularBenefits";
import PremiumSupport from "@/components/products/PremieumSupport";
import RegularFeatures from "@/components/products/RegularFeatures";
import RelatedLoans from "@/components/products/RelatedLoans";
import AgricrBenefits from "@/components/products/AgricBenefits";
import AgricFeatures from "@/components/products/AgricFeatures";
const faqData = [
  {
    question: "What are Agricultural Loans?",
    answer:
      "Loans for farmers and agribusinesses to finance production, processing, and marketing activities.",
  },
  {
    question: "Loan amount range?",
    answer:
      "Loan amounts vary depending on the type of farming activity and the client's capacity after assessment.",
  },
  {
    question: "Who qualifies?",
    answer:
      "Practicing farmers and agribusiness owners with verifiable evidence of active farming or agricultural operations.",
  },
  {
    question: "How is repayment structured?",
    answer:
      "Repayment is structured based on the crop or production cycle and may include flexible options aligned with harvest periods.",
  },
  {
    question: "Are there special requirements?",
    answer:
      "Applicants may be required to provide proof of farm ownership, cooperative membership, or other supporting documents depending on the loan type.",
  },
];

export default function AgriculturePage() {
  return (
    <div className="bg-[#F3F3F3] min-h-screen">
      <Navbar />

      <div className="lg:mx-30 md:mx-10 mx-4 pt-32">
        <OrangeHero
          title="Agriculture"
          highlight="Loan"
          subtitle="Agricultural financing is designed to help farmers achieve better  results through the provision of agricultural loans. Loan size is  between ₦30,000- ₦5,000,000"
        />
        <LoanSummary
          items={[
            { value: "₦50K - ₦100M", label: "Loan Amount" },
            { value: "12 Months", label: "Repayment Duration" },
            {
              value: "Individual, Group and Corporate",
              label: "Methodology",
            },
            { value: "Not Required*", label: "Collateral" },
          ]}
        />
        {/* MAIN TWO-COLUMN LAYOUT */}
        <div className="grid grid-cols-1 md:grid-cols-[0.65fr_0.35fr] gap-8 items-stretch mt-16">
          {/* LEFT COLUMN */}
          <div className="flex flex-col gap-8 h-full">
            <ProductDetails text=" Providing financial support to farmers and agribusinesses for cultivation, equipment, and expansion,  the agricultural financing is designed to help farmers achieve better results through the provision  of agricultural loans. Loan size is between ₦50,000- ₦500,000" />
            <AgricrBenefits />
          </div>

          {/* RIGHT COLUMN */}
          <div className="flex flex-col gap-8 h-full">
            <AgricFeatures />
            <ProductDocuments
              title="Documents"
              items={[
                "Duly completed application form",
                "2 guarantors",
                "A valid means of ID (national ID, driver's license, voter's card or international passport)",
                "Current utility bill",
                "4 recent passport-size photographs",
              ]}
              image="https://res.cloudinary.com/dbpjskran/image/upload/v1764529311/e504e52425c2946ca48b6033286a31b3e7281b0e_fuw7wz.png"
            />
          </div>
        </div>

        <LoanStepsSection />

        <ProductFAQ
          subtitle={
            <>
              Find answers to your questions about our fixed deposit <br />
              offerings and application process.
            </>
          }
          faqs={faqData}
        />
        <RelatedLoans />
        <PremiumSupport />
      </div>
      <Footer />
    </div>
  );
}
