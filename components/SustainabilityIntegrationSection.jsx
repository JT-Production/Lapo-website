"use client";

import React from "react";

export default function SustainabilityIntegrationSection() {
  return (
    <div className="mt-20">
      {/* GRID WRAPPER */}
      <div className="grid md:grid-cols-2 gap-10 md:gap-16 items-start">
        {/* LEFT COLUMN */}
        <div className="flex flex-col gap-10 h-full">
          {/* Integration Programme */}
          <div className="bg-[#D57A00] p-8 rounded-3xl text-white shadow-md leading-relaxed">
            <h3 className="text-xl md:text-2xl font-semibold mb-4">
              Integration Programme
            </h3>
            <p className="text-sm md:text-base text-white/90">
              Focus on clients' social and health needs is paramount to the
              ultimate poverty alleviation goal of LAPO MfB. Our integration
              program enables clients to access health information and screening
              services for early detection of common ailments such as HIV,
              Malaria, blood pressure (BP), blood sugar, Hepatitis, and
              Diabetes.
              <br />
              <br />
              Under the program, we also provide our clients awareness and
              intervention on HIV, Malaria, Maternal and Childbirth, blood
              pressure, diabetes, and hepatitis.
            </p>
          </div>

          {/* Insurance */}
          <div className="bg-[#002313] p-8 rounded-3xl text-white shadow-md leading-relaxed">
            <h3 className="text-xl md:text-2xl font-semibold mb-4">
              Insurance
            </h3>
            <p className="text-sm md:text-base text-white/90">
              We provide micro-insurance to all clients through a third-party
              insurance service provider. All the borrowers are offered general
              and personal insurance throughout the loan tenor, even as clients'
              savings are insured.
            </p>
          </div>
        </div>

        {/* RIGHT COLUMN — STRETCH FULL HEIGHT OF LEFT SIDE */}
        <div className="h-full">
          <div className="bg-white p-8 rounded-3xl shadow-md h-full leading-relaxed text-gray-800 flex flex-col">
            <h3 className="text-xl md:text-2xl font-semibold mb-4">
              Health Awareness
            </h3>
            <p className="text-sm md:text-base text-gray-700">
              Poor health, nutrition and health service exclusion are all
              indicators of poverty. To address these challenges, we provide
              health intervention and awareness programs on HIV, malaria, blood
              pressure (BP), blood sugar, hepatitis, and diabetes.
              <br />
              <br />
              The early detection of these ailments will aid in better health
              management and life longevity.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
