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
const faqData = [
  {
    question: "Eligibility?",
    answer: "For individual lending but group liability.",
  },
  {
    question: "Loan amount range?",
    answer: "Loan amounts vary based on assessment and business capacity.",
  },
  {
    question: "What is a Regular Loan?",
    answer:
      "A Regular Loan is a standard credit facility designed to support small businesses with working capital and operational needs.",
  },
  {
    question: "Repayment period?",
    answer:
      "Repayment is typically done weekly or monthly depending on the loan structure.",
  },
  {
    question: "Required documents?",
    answer:
      "Completed application form, passport photograph, valid ID, and a recent utility bill.",
  },
];

export default function RegularPage() {
  return (
    <div className="bg-[#F3F3F3] min-h-screen">
      <Navbar />

      <div className="lg:mx-30 md:mx-10 mx-4 pt-32">
        <OrangeHero
          title="Regular"
          highlight="Loan"
          subtitle="Designed for small and medium enterprises looking to expand, purchase  inventory, or enhance operations. Irrespective of the sector your  enterprise is operating, LAPO MfB is willing to support you with a  credit facility up to NGN5,000,000.00 to expand the enterprise."
        />
        <LoanSummary
          items={[
            { value: "₦50K - ₦100M", label: "Loan Amount" },
            { value: "12 Months", label: "Repayment Duration" },
            {
              value: "Individual lending but group liability",
              label: "Methodology",
            },
            { value: "Not Required*", label: "Collateral" },
          ]}
        />
        {/* MAIN TWO-COLUMN LAYOUT */}
        <div className="grid grid-cols-1 md:grid-cols-[0.65fr_0.35fr] gap-8 lg:items-stretch mt-16">
          {/* LEFT COLUMN */}
          <div className="flex flex-col gap-8 h-full">
            <ProductDetails text=" This loan product is designed to operate on a group (union) methodology. A union is a self-selected group of people who access loans individually but have group guarantees. Regular Loan is created to help meet the working capital needs of clients that run small businesses" />
            <RegularBenefits />
          </div>

          {/* RIGHT COLUMN */}
          <div className="flex flex-col gap-8 h-full">
            <RegularFeatures />
            <ProductDocuments
              title="Documents"
              items={[
                "Savings account with LAPO MfB",
                " Duly completed application form",
                " 2 guarantors",
                " A valid means of ID (national ID, driver's license, voter's card or international passport)",
                "Current utility bill",
                "2 recent passport-size photographs",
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
