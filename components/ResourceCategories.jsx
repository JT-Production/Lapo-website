"use client";

import React, { useState } from "react";
import { IoDownloadOutline } from "react-icons/io5";
// import file from "/files/REQUEST FOR SUCCESSION PLANNING MANAGEMENT.pdf"
export default function ResourceCategories() {
  const tabs = [
    { label: "All Resources", key: "all" },
    { label: "Annual Reports", key: "annual" },
    { label: "Brochures", key: "brochures" },
    { label: "Forms", key: "forms" },
    { label: "SDG Resources", key: "sdg" },
  ];

  const resources = {
    all: [
      {
        title: "REQUEST FOR PROPOSALS (RFP) FOR SUCCESSION PLANNING",
        type: "PDF",
        description:
          "LAPO Microfinance Bank Limited is seeking a qualified consultant to develop and implement   a comprehensive succession planning program. The goal is to identify, develop, and prepare   future leaders to take on key roles within the organization as well as mitigate risk of leadership   departure, develop internal talent, ensure business continuity to improve bench strength for   critical roles.",
        filePath : "/files/REQUEST FOR SUCCESSION PLANNING MANAGEMENT.pdf"
        },
      {
        title: "Annual Financial Report 2023",
        type: "PDF",
        description:
          "A detailed financial summary showing audited statements, performance insights, and growth metrics for the 2023 fiscal year.",
           filePath : "/files/2023 Audited Financial Report.pdf"
        },
      {
        title: "MSME Loan Brochure",
        type: "PDF",
        description:
          "An overview of the MSME loan products, benefits, eligibility criteria, and application steps.",
      },
      {
        title: "Account Opening Form",
        type: "PDF",
        description:
          "A form required for opening a new LAPO Microfinance Bank account.",
      },
      {
        title: "SDG Implementation Guide",
        type: "PDF",
        description:
          "A guide outlining LAPO’s sustainability initiatives aligned with global SDG standards.",
      },
    ],

    annual: [
      {
        title: "Annual Financial Report 2023",
        type: "PDF",
        description:
          "A comprehensive audited report covering LAPO's 2023 financial performance.",
             filePath : "/files/2023 Audited Financial Report.pdf"
      },
      {
        title: "Annual Financial Report 2022",
        type: "PDF",
        description:
          "An audited financial statement featuring the bank’s 2022 fiscal activities.",
             filePath : "/files/2022 Audited Financial Report.pdf"
      },
    ],

    brochures: [
      {
        title: "MSME Loan Brochure",
        type: "PDF",
        description:
          "A breakdown of MSME loan offerings designed to support micro and small businesses.",
      },
      {
        title: "Savings Product Brochure",
        type: "PDF",
        description:
          "A guide detailing LAPO’s various savings products, benefits, and eligibility.",
      },
    ],

    forms: [
      {
        title: "Account Opening Form",
        type: "PDF",
        description:
          "Complete this form to open a new LAPO Microfinance Bank account.",
      },
    ],

    sdg: [
      {
        title: "SDG Implementation Guide",
        type: "PDF",
        description:
          "Documentation detailing LAPO’s sustainability strategies aligned with SDG goals.",
      },
    ],
  };

  const [activeTab, setActiveTab] = useState("all");


    const handleDownload = (fileUrl,name) => {
    // const fileUrl = "/files/sample.pdf"; // public folder path

   if(fileUrl){
     const link = document.createElement("a");
    link.href = fileUrl;
    link.download = `${name}.pdf`; // filename for user
    link.click();
   }
   return
  };

  return (
    <div className=" py-20 bg-[#F3F3F3]">
      {/* HEADING */}
      <h2 className="text-xl md:text-2xl  mb-6">Resource Categories</h2>

      {/* TABS */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mb-12 w-full">
        {tabs.map((tab) => {
          const count = resources[tab.key].length;
          const active = activeTab === tab.key;

          return (
            <button
              key={tab.key}
              onClick={() => setActiveTab(tab.key)}
              className={`w-full px-6 cursor-pointer py-3 rounded-full border transition flex items-center justify-center gap-2
          ${
            active
              ? "bg-primary text-white border-primary"
              : "bg-white border-gray-300 text-gray-700"
          }`}
            >
              {tab.label}
              <span
                className={`text-xs px-2 py-1 rounded-full 
            ${active ? "bg-white text-primary" : "bg-primary text-white"}`}
              >
                {count}
              </span>
            </button>
          );
        })}
      </div>

      {/* RESOURCE GRID */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {resources[activeTab].map((item, idx) => (
          <div
            key={idx}
            className="bg-[#002313] text-white rounded-xl p-6 relative flex flex-col justify-between shadow-lg"
          >
            {/* Download Icon */}
            <div className="absolute top-4 right-4 bg-primary p-2 rounded-full"   onClick={() => handleDownload(item.filePath,item.title)}>
              <IoDownloadOutline className="text-white text-xl" />
            </div>

            {/* Title */}
            <h3 className="text-lg font-semibold leading-tight mb-3">
              {item.title}
            </h3>

            <p id="description" className="text-sm opacity-80 mb-5">
              {item.description}
            </p>

            {/* PDF Label */}
            <button className="bg-primary text-white text-xs px-4 py-2 rounded-md w-fit">
              {item.type}
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
