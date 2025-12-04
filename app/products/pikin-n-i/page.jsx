"use client";
import React from "react";
import Navbar from "@/components/Navbar";
import ProductHero from "@/components/products/ProductsHero";
import ProductDetails from "@/components/products/ProductDetails";

import ProductDocuments from "@/components/products/ProductDocuments";
import ProductFAQ from "@/components/products/ProductFAQ";
import RelatedProducts from "@/components/products/RelatedProducts";
import ProductCTA from "@/components/products/ProductCTA";
import Footer from "@/components/Footer";

import PikinBenefits from "@/components/products/PikinBenefits";
import PikinInterest from "@/components/products/PikinInterests";
const faqData = [
  {
    question: "What is the My Pikin & I Savings Account?",
    answer:
      "It is a specialized savings account designed to help parents or guardians build long-term financial security for their children.",
  },
  {
    question: "Who can open this account?",
    answer:
      "Parents, guardians, or sponsors can open the account on behalf of a child with valid identification for both the adult and the child.",
  },
  {
    question: "What is the minimum opening balance?",
    answer:
      "The account requires a low minimum opening deposit, making it easy for families to start saving early.",
  },
  {
    question: "Do I earn interest on the savings?",
    answer:
      "Yes. The My Pikin & I account offers competitive interest rates, ensuring your child’s savings grow over time.",
  },
  {
    question: "Can I withdraw from the account anytime?",
    answer:
      "Withdrawals are allowed but may be guided by account terms to encourage long-term savings for the child’s future.",
  },
  {
    question: "Are there special benefits for the child?",
    answer:
      "Yes. The account is structured to encourage consistent saving and can be used for education, health, or future financial needs.",
  },
  {
    question: "Can I deposit money at any time?",
    answer:
      "Absolutely. You can make deposits anytime via branches, agents, or supported digital channels.",
  },
];

export default function SavingsPage() {
  return (
    <div className="bg-[#F3F3F3] min-h-screen">
      <Navbar />

      <div className="lg:mx-30 md:mx-10 mx-4 pt-32">
        <ProductHero
          title="My Pikin & I "
          highlight="Savings Account"
          subtitle="Sieze the opportunity to save funds that you do not immediately have need for and in addition, generate high interest on it."
        />

        {/* MAIN TWO-COLUMN LAYOUT */}
        <div className="grid grid-cols-1 md:grid-cols-[0.65fr_0.35fr] gap-8 lg:items-stretch mt-16">
          {/* LEFT COLUMN */}
          <div className="flex flex-col gap-8 h-full">
            <ProductDetails text=" My Pikin & I Savings Account is one of the bank’s deposit product targeted at parents who want to  invest in their children’s future. It gives clients opportunity to save and earn attractive interest,  get free insurance for the first one year (subject to qualification criteria).  With opening balance as little as N200, the savings account enables parents save for the  future of their wards and the account can be handed over to the child/ward at 18 years and above." />

            <PikinBenefits />
          </div>

          {/* RIGHT COLUMN */}
          <div className="flex flex-col gap-8 h-full">
            <PikinInterest />
            <ProductDocuments
              title="Documents"
              image="https://res.cloudinary.com/dbpjskran/image/upload/v1764529311/e504e52425c2946ca48b6033286a31b3e7281b0e_fuw7wz.png"
              items={[
                "Duly completed account opening forms",
                "Four (4) Recent passport photographs of the parent and two (2) of the child/ward",
                "A valid means of ID: Parent / Guardian – National ID, Driver’s license, Voter's card or International passport",
                "Utility Bill: BEDC Bill, Refuse Disposal Receipt, Water Supply Bill or Store Rent Receipt.",
                "Duly completed account opening forms including Mandate Signature Card",
              ]}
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
