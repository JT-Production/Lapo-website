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
import MsmeBenefits from "@/components/products/MsmeBenefits";
import PremiumSupport from "@/components/products/PremieumSupport";
const faqData = [
  {
    question: "Repayment terms?",
    answer: "12 months repayment duration",
  },
  {
    question: "Loan range?",
    answer: "₦50,000 – ₦100,000,000 depending on eligibility and assessment.",
  },
  {
    question: "Eligibility?",
    answer:
      "Applicants must have a verifiable source of income and meet LAPO’s assessment requirements.",
  },
  {
    question: "What are MSME Loans?",
    answer:
      "MSME Loans are tailored financial products designed to support Micro, Small, and Medium Enterprises for business expansion, working capital, and operational needs.",
  },
  {
    question: "Are collateral/guarantors required?",
    answer:
      "Collateral is generally not required. However, guarantors or additional documentation may be requested depending on the loan amount and assessment.",
  },
];

export default function MsmePage() {
  return (
    <div className="bg-[#F3F3F3] min-h-screen">
      <Navbar />

      <div className="lg:mx-30 md:mx-10 mx-4  pt-32">
        <OrangeHero
          title="MSME"
          highlight="Loan"
          subtitle="Designed for small and medium enterprises looking to expand, purchase  inventory, or enhance operations. Irrespective of the sector your  enterprise is operating, LAPO MfB is willing to support you with a  credit facility up to NGN5,000,000.00 to expand the enterprise."
        />
        <LoanSummary
          items={[
            { value: "₦50K - ₦100M", label: "Loan Amount" },
            { value: "12 Months", label: "Repayment Duration" },
            { value: "Individual lending", label: "Methodology" },
            { value: "Not Required*", label: "Collateral" },
          ]}
        />
        {/* MAIN TWO-COLUMN LAYOUT */}
        <div className="grid grid-cols-1 md:grid-cols-[0.65fr_0.35fr] gap-8 lg:items-stretch mt-16">
          {/* LEFT COLUMN */}
          <div className="flex flex-col gap-8 h-full">
            <ProductDetails text=" Irrespective of the sector your enterprise is operating, LAPO MfB is willing to support you with  a credit facility up to N5,000,000 to expand the enterprise.. Big businesses require big loans. The LAPO Microfinance Bank “MSME Loan” is a credit product  designed specifically to support Micro, Small and Medium Enterprises (MSMEs) operators in Nigeria. Irrespective of the sector your enterprise is operating, LAPO MfB is willing to support you with a  credit facility as low as 50,000 and as high as 100 million to expand the enterprise.  At an affordable interest rate, Nigerian MSMEs can now maximize their potentials with our loan  scheme for the expansion of their businesses." />
            <MsmeBenefits />
          </div>

          {/* RIGHT COLUMN */}
          <div className="flex flex-col gap-8 h-full">
            <MsmeFeatures />
            <ProductDocuments
              title="Documents"
              items={[
                " Loan application letter",
                " Duly completed application form",
                " 2 guarantors",
                " A valid means of ID (national ID, driver's license, voter's card or international passport)",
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
        <RelatedProducts />
        <PremiumSupport />
      </div>
      <Footer />
    </div>
  );
}
