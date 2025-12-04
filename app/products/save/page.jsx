"use client";
import React from "react";
import Navbar from "@/components/Navbar";
import OrangeHero from "@/components/products/OrangeHero";
import Footer from "@/components/Footer";
import PremiumSupport from "@/components/products/PremieumSupport";
import LoanShowcase from "@/components/products/LoanGrid";
import DebitCardCTA from "@/components/products/DebitCardCTA";
import SaveFeatures from "@/components/products/SaveFeatures";
import TestimonialSection from "@/components/Testimonial";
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

export default function SavePage() {
  return (
    <div className="bg-[#F3F3F3] min-h-screen">
      <Navbar />

      <div className="lg:mx-30 md:mx-10 mx-4 pt-32">
        <OrangeHero
          title="Save for Tomorrow, Start Today"
          highlight=""
          subtitle="Join countless satisfied customers who have taken the first step towards a secure financial future. Our savings plans are designed to help you achieve your goals with ease."
        />
        <SaveFeatures />
        <LoanShowcase />
        <TestimonialSection />
      </div>
      <Footer />
    </div>
  );
}
