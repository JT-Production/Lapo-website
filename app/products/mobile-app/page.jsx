"use client";
import React from "react";
import Navbar from "@/components/Navbar";
import ProductHero from "@/components/products/ProductsHero";
import LoanGrid from "@/components/products/LoanGrid";
import LoanStepsSection from "@/components/products/LoanStep";
import ProductFAQ from "@/components/products/ProductFAQ";
import Footer from "@/components/Footer";
import AppPromoSection from "@/components/products/AppPromoSection";
import FeaturesSection from "@/components/products/FeatureSection";
import WhyChooseApp from "@/components/products/WhyChoose";

export default function MobilePage() {
  const faqData = [
    {
      question: "What information do I need to register?",
      answer: "Full name, phone number, email, and BVN.",
    },
    {
      question: "How do I reset my online banking password?",
      answer:
        "You can reset your password through the 'Forgot Password' option on the login page or by contacting LAPO MFB customer support.",
    },
    {
      question: "Can I manage my LAPO MFB account online?",
      answer:
        "Yes. You can manage your account, check balances, view transactions, and perform basic banking activities online.",
    },
    {
      question: "How do I download the LAPO Mobile App?",
      answer:
        "The app can be downloaded from the Google Play Store or Apple App Store by searching for “LAPO MFB Mobile App.”",
    },
    {
      question:
        "What should I do if I encounter issues with online transactions?",
      answer:
        "If you experience issues, contact LAPO MFB customer support, visit any branch, or report the problem through the mobile app.",
    },
    {
      question: "What if someone else tries to access my account?",
      answer:
        "Immediately change your password, enable security features such as PIN or biometric login, and notify LAPO MFB customer support.",
    },
    {
      question: "Does LAPO MFB have a mobile app?",
      answer:
        "Yes. LAPO MFB provides a mobile app that allows customers to manage their accounts and access banking services conveniently.",
    },
  ];

  return (
    <div className="bg-[#F3F3F3] min-h-screen">
      <Navbar />
      <div className="lg:mx-30 md:mx-10   pt-32">
        <AppPromoSection />
        <FeaturesSection />
        <WhyChooseApp />
        <LoanStepsSection />
        <div className="px-4">
          {" "}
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
      </div>
      <Footer />
    </div>
  );
}
