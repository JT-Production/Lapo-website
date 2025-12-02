"use client";

import React from "react";
import GreenPrinciple from "./GreenPrinciple";
import OrangePrinciple from "./OrangePrinciple";
import WhitePrinciple from "./WhitePrinciple";
import ProductCTA from "./products/ProductCTA";

export default function PrinciplesTab() {
  return (
    <div>
      <section className="mt-16 md:mt-24">
        {/* Heading */}
        <h2 className="text-2xl md:text-4xl  mb-6 text-black">
          Nigeria's Sustainable
          <span className="text-primary"> Banking Principles</span>
        </h2>

        {/* First Paragraph */}
        <p className="text-gray-700 leading-relaxed text-sm md:text-base ">
          LAPO Microfinance Bank aligns with the Nigerian Sustainable Banking
          Principles and United Nations Sustainable Development Goals and has
          integrated into the Microfinance Business activities and operations
          the provisions of the nine (9) principles of Nigerian Sustainable
          Banking Principles (NSBP)
        </p>

        {/* Second Paragraph */}
        <p className="text-gray-700 leading-relaxed text-sm md:text-base mt-6">
          The table below highlights some of our key achievements in the
          implementation of CBN's NSBP in the year 2022
        </p>
      </section>
      <GreenPrinciple
        title="Principle 1: Our Business Activities"
        highlight="Environmental & Social Risk Management: Integration of Environmental and Social considerations into our lending activities."
        bullets={[
          "LAPO MfB implemented its bespoke Environment & Social Management System (ESMS) using the e-leader platform since 2016.",
          "Since the integration of our new Core Banking System (CBS) The Environment and Social Management System (ESMS) has been integrated and aids and assesses our E& S risk on loans /funds prior to the disbursement using the globally best practice tool. A total of 39,486 Loans were screened under this year of review.",
        ]}
      />
      <OrangePrinciple
        title="Principle 1: Our Business Activities"
        highlight="Environmental & Social Risk Management: Integration of Environmental and Social considerations into our lending activities."
        bullets={[
          "LAPO MfB implemented its bespoke Environment & Social Management System (ESMS) using the e-leader platform since 2016.",
          "Since the integration of our new Core Banking System (CBS) The Environment and Social Management System (ESMS) has been integrated and aids and assesses our E& S risk on loans /funds prior to the disbursement using the globally best practice tool. A total of 39,486 Loans were screened under this year of review.",
        ]}
      />
      <WhitePrinciple
        title="Principle 1: Our Business Activities"
        highlight="Environmental & Social Risk Management: Integration of Environmental and Social considerations into our lending activities."
        bullets={[
          "LAPO MfB implemented its bespoke Environment & Social Management System (ESMS) using the e-leader platform since 2016.",
          "Since the integration of our new Core Banking System (CBS) The Environment and Social Management System (ESMS) has been integrated and aids and assesses our E& S risk on loans /funds prior to the disbursement using the globally best practice tool. A total of 39,486 Loans were screened under this year of review.",
        ]}
      />
      <GreenPrinciple
        title="Principle 1: Our Business Activities"
        highlight="Environmental & Social Risk Management: Integration of Environmental and Social considerations into our lending activities."
        bullets={[
          "LAPO MfB implemented its bespoke Environment & Social Management System (ESMS) using the e-leader platform since 2016.",
          "Since the integration of our new Core Banking System (CBS) The Environment and Social Management System (ESMS) has been integrated and aids and assesses our E& S risk on loans /funds prior to the disbursement using the globally best practice tool. A total of 39,486 Loans were screened under this year of review.",
        ]}
      />
      <OrangePrinciple
        title="Principle 1: Our Business Activities"
        highlight="Environmental & Social Risk Management: Integration of Environmental and Social considerations into our lending activities."
        bullets={[
          "LAPO MfB implemented its bespoke Environment & Social Management System (ESMS) using the e-leader platform since 2016.",
          "Since the integration of our new Core Banking System (CBS) The Environment and Social Management System (ESMS) has been integrated and aids and assesses our E& S risk on loans /funds prior to the disbursement using the globally best practice tool. A total of 39,486 Loans were screened under this year of review.",
        ]}
      />
      <WhitePrinciple
        title="Principle 1: Our Business Activities"
        highlight="Environmental & Social Risk Management: Integration of Environmental and Social considerations into our lending activities."
        bullets={[
          "LAPO MfB implemented its bespoke Environment & Social Management System (ESMS) using the e-leader platform since 2016.",
          "Since the integration of our new Core Banking System (CBS) The Environment and Social Management System (ESMS) has been integrated and aids and assesses our E& S risk on loans /funds prior to the disbursement using the globally best practice tool. A total of 39,486 Loans were screened under this year of review.",
        ]}
      />
      <GreenPrinciple
        title="Principle 1: Our Business Activities"
        highlight="Environmental & Social Risk Management: Integration of Environmental and Social considerations into our lending activities."
        bullets={[
          "LAPO MfB implemented its bespoke Environment & Social Management System (ESMS) using the e-leader platform since 2016.",
          "Since the integration of our new Core Banking System (CBS) The Environment and Social Management System (ESMS) has been integrated and aids and assesses our E& S risk on loans /funds prior to the disbursement using the globally best practice tool. A total of 39,486 Loans were screened under this year of review.",
        ]}
      />
      <ProductCTA />
    </div>
  );
}
