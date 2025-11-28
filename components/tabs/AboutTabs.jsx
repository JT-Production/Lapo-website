"use client";
import React, { useState } from "react";
import TabStory from "./TabStory";
import TabBoard from "./TabBoard";
import TabGovernance from "./TabGovernance";
import TabAwards from "./TabAwards";

export default function AboutTabs() {
  const tabs = [
    { id: "story", label: "LAPO Story" },
    { id: "board", label: "Board and Executives" },
    { id: "governance", label: "Corporate Governance" },
    { id: "awards", label: "Awards & Recognition" },
  ];

  const [active, setActive] = useState("story");

  const renderContent = () => {
    switch (active) {
      case "story":
        return <TabStory />;
      case "board":
        return <TabBoard />;
      case "governance":
        return <TabGovernance />;
      case "awards":
        return <TabAwards />;
      default:
        return null;
    }
  };

  return (
    <section className="mt-12">
      {/* Tabs */}
      <div className="bg-[#0A1519] mt-24 rounded-2xl py-4 px-4 flex items-center justify-between overflow-x-auto">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActive(tab.id)}
            className={`px-6 py-5 rounded-xl cursor-pointer text-sm md:text-base whitespace-nowrap transition-all ${
              active === tab.id
                ? "bg-[#E58600] text-white font-medium"
                : "text-white/70"
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Tab Content */}
      <div className="mt-12">{renderContent()}</div>
    </section>
  );
}
