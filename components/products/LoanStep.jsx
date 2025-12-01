"use client";
import React from "react";

export default function LoanStepsSection() {
  return (
    <section className="py-20 bg-[#F5F5F5]">
      <div className="mb-4 flex justify-center items-center ms-5">
        <span className="border text-center border-orange-400 text-orange-500 px-4 py-1 rounded-full text-sm">
          Application
        </span>
      </div>
      <div className="max-w-6xl mx-auto px-6 lg:px-0 grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
        {/* LEFT SIDE */}
        <div data-aos="fade-right">
          <h2 className="text-4xl lg:text-5xl leading-tight">
            Simple Steps to Secure Your <br />
            <span className="text-[#E58600]">Loan</span>
          </h2>

          <p className="text-gray-500 mt-6 text-lg max-w-md leading-relaxed">
            Our application process is designed to be straightforward and
            efficient. Follow these easy steps to get started on your loan
            journey.
          </p>
        </div>

        {/* RIGHT SIDE — STEPS */}
        <div className="relative pl-10 lg:pl-14" data-aos="fade-left">
          {/* Vertical Line */}
          <div className="absolute left-0 top-0 bottom-0 w-1 bg-black rounded-full"></div>

          <div className="space-y-12">
            {/* Step 1 */}
            <div>
              <h3 className="text-[#E58600] text-xl font-semibold">Step 1</h3>
              <p className="text-xl font-medium mt-1">Choose Your Loan Type</p>
              <p className="text-gray-500 text-sm mt-1">
                Select from various loan options that suit your needs.
              </p>
            </div>

            {/* Step 2 */}
            <div>
              <h3 className="text-[#E58600] text-xl font-semibold">Step 2</h3>
              <p className="text-xl font-medium mt-1">
                Choose your loan amount
              </p>
              <p className="text-gray-500 text-sm mt-1">
                Select your eligible amount.
              </p>
            </div>

            {/* Step 3 */}
            <div>
              <h3 className="text-[#E58600] text-xl font-semibold">Step 3</h3>
              <p className="text-xl font-medium mt-1">Choose repayment plan</p>
              <p className="text-gray-500 text-sm mt-1 leading-relaxed">
                The Lift Above Poverty Organization (LAPO) scaled up as a
                sustainable and effective lending institution drawing
                inspiration from the best practice model of Grameen and ASA
                methodology in Bangladesh.
              </p>
            </div>

            {/* Step 4 */}
            <div>
              <h3 className="text-[#E58600] text-xl font-semibold">Step 4</h3>
              <p className="text-xl font-medium mt-1">Submit for approval</p>
              <p className="text-gray-500 text-sm mt-1">Wait to get approval</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
