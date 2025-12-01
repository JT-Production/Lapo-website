"use client";
import React from "react";
import Navbar from "@/components/Navbar";
import ProductHero from "@/components/products/ProductsHero";
import LoanGrid from "@/components/products/LoanGrid";
import LoanShowcase from "@/components/products/LoanGrid";
import LoanStepsSection from "@/components/products/LoanStep";
import ProductFAQ from "@/components/products/ProductFAQ";
import Footer from "@/components/Footer";

export default function EasyPage() {
  const faqData = [
    {
      question: "What happens if I miss a loan repayment?",
      answer:
        "Every loan that is not repaid in due time is treated as delinquent. Recollection of delinquent loans falls under the joint responsibility of the Relationship Manager and the Branch Manager.",
    },
    {
      question: "Can I apply for LAPO MFB loan online?",
      answer:
        "Yes. Applications can be initiated online, and a loan officer will follow up to complete assessment and documentation.",
    },
    {
      question: "What is the interest rate on LAPO MFB loans?",
      answer:
        "Interest rates vary depending on the loan product, amount, and assessment outcome. Clients are informed of applicable rates during onboarding.",
    },
    {
      question: "Can I restructure my loan repayment plan?",
      answer:
        "Loan restructuring may be considered for eligible clients experiencing genuine financial difficulty, subject to assessment and approval.",
    },
    {
      question: "What is the general eligibility?",
      answer:
        "Applicants must have a verifiable source of income and meet LAPO MFB's assessment criteria for the chosen loan product.",
    },
    {
      question: "Are guarantors required?",
      answer:
        "Yes. Most LAPO MFB loan products require one or more guarantors depending on the loan type and amount.",
    },
    {
      question: "What types of loans does LAPO MFB offer?",
      answer:
        "LAPO MFB offers MSME Loans, Agricultural Loans, Education Loans, Public Sector Loans, Regular Loans, and various specialized credit products.",
    },
    {
      question: "How do I repay my LAPO MFB loan?",
      answer:
        "Repayments can be made through LAPO branches, payment agents, or mobile banking options provided by LAPO MFB.",
    },
    {
      question: "How do I apply for a LAPO MFB loan?",
      answer:
        "You can apply by visiting any LAPO MFB branch, contacting a loan officer, or starting the application process through the online portal.",
    },
  ];

  return (
    <div className="bg-[#F3F3F3] min-h-screen">
      <Navbar />
      <div className="lg:mx-30 md:mx-10  pt-32">
        <ProductHero
          title="Get Easy Access Loans to Fund your Business"
          highlight=""
          subtitle="Enjoy flexible Loan options that meets all your life goals from your personal to business to education and property."
        />

        <LoanShowcase />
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
      </div>
      <Footer />
    </div>
  );
}
