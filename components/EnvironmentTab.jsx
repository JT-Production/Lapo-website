"use client";

import React from "react";
import SustainabilityCommitment from "./SustainabilityCommitment";
import ESGPillars from "./Pillars";
import ESGImplementation from "./ESGImplementation";
import AHLSSection from "./AHLSection";
import CleanEnergyPrograms from "./CleanEnergy";
import WorkplaceSafety from "./WorkPlaceSafety";
import ProductCTA from "./products/ProductCTA";

export default function EnvironmentTab() {
  return (
    <div>
      <SustainabilityCommitment />
      <ESGPillars />
      <ESGImplementation />
      <section className="mt-16">
        <div className="bg-[#DA7A00] text-white rounded-3xl p-10 md:p-14 w-full">
          {/* TITLE */}
          <h2 className="text-2xl md:text-3xl font-semibold mb-6">
            Areas Assessed Under ESMS:
          </h2>

          {/* BULLET LIST */}
          <ul className="list-disc ml-6 space-y-1 text-sm md:text-base leading-relaxed">
            <li>Housing</li>
            <li>Agriculture</li>
            <li>Supporting Female Entrepreneurs in Nigeria (SUFEN)</li>
            <li>Small Medium Enterprises (SME)</li>
            <li>Small Business Loans (SBL)</li>
          </ul>

          {/* DESCRIPTION TEXT */}
          <p className="text-sm md:text-base leading-relaxed mt-8 max-w-4xl">
            This helps to reduce the environmental and social investment risk in
            projects with environmental liabilities or social conflicts that may
            compromise the client&apos;s ability to pay; it also ensures that
            the loans given out are sustainable for the client as well as the
            bank.
          </p>
        </div>
      </section>
      <AHLSSection />
      <CleanEnergyPrograms />
      <WorkplaceSafety />
      <ProductCTA />
    </div>
  );
}
