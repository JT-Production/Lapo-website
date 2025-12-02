"use client";
import React, { useState } from "react";
import CountUpStats from "./CountUpStats";
import ProductCTA from "./products/ProductCTA";
import SustainabilityHero from "./SustainabilityHero";
import HeroOverlaySection from "./SustainabilityHero";
import SustainabilityIntegrationSection from "./SustainabilityIntegrationSection";
import RelatedSustain from "./RelatedSustain";
import EnvironmentTab from "./EnvironmentTab";
import PrinciplesTab from "./PriniplesTab";
import SDGTab from "./SDGTab";
export default function SustainabilityTabs() {
  const tabs = [
    { id: "overview", label: "Overview" },
    { id: "social", label: "Social Dimension" },
    { id: "environment", label: "Environmental Dimension" },
    { id: "nsbp", label: "NSBP Principles" },
    { id: "sdgs", label: "SDGs" },
  ];

  const [active, setActive] = useState("overview");

  const renderContent = () => {
    switch (active) {
      case "overview":
        return (
          <div>
            <h2 className="text-center text-2xl md:text-3xl  mt-14 mb-10">
              Sustainability Statement
            </h2>

            <div className="grid md:grid-cols-2 gap-10 md:gap-16 mt-10">
              {/* LEFT TEXT */}
              <div>
                <h3 className="text-3xl md:text-4xl font-bold leading-tight">
                  <span className="text-primary">People.</span> Planet.
                  <br /> Prosperity
                </h3>

                <p className="text-gray-600 mt-6 leading-relaxed text-sm md:text-base">
                  At LAPO Microfinance Bank, we are dedicated to empowering
                  low-income households by providing access to sustainable
                  financial services that improve lives and drive economic
                  growth. As an offshoot of the Lift Above Poverty Organization
                  (LAPO), our journey began in the late 1980s with a mission to
                  tackle financial exclusion, poor health, and social
                  inequalities.
                  <br />
                  <br />
                  Today, we lead the way in microfinance development,
                  integrating Environmental, Social, and Governance (ESG)
                  principles into our operations. Through strategic initiatives
                  and dedicated board oversight, we remain committed to
                  fostering financial inclusion while promoting sustainability
                  and long-term prosperity for individuals and communities.
                </p>
              </div>

              {/* RIGHT QUOTE BOX */}
              <div className="bg-[#FFF3E0] p-8 rounded-xl border border-[#F3C37A] relative">
                <span className="text-primary text-9xl">“</span>
                <p className="text-gray-700  leading-relaxed text-sm md:text-base">
                  To be a sustainable Microfinance bank that supports its
                  partners to become proactive participants in positively
                  impacting the environment and society through best sustainable
                  practices and meeting the economic and social needs of its
                  clients while fulfilling the expectations of its stakeholders.
                </p>
                <span className="text-primary text-9xl absolute bottom-4 right-6">
                  ”
                </span>
              </div>
            </div>
            <CountUpStats />

            <HeroOverlaySection
              title="Creating a Better Tomorrow, Today."
              image="https://res.cloudinary.com/dbpjskran/image/upload/v1764647072/Photo_hands_closeup_of_group_black_afro_gqmaoa.jpg"
              heading="Putting People First"
              text="At LAPO Microfinance Bank, our commitment goes beyond financial
    services—we prioritize the well-being of our clients. Through transparency,
    responsible pricing, and ethical banking practices, we ensure fair and accessible
    financial solutions. We protect clients from over-indebtedness, design products
    that meet their needs, safeguard their data, and provide clear feedback channels
    to address concerns. By putting people first, we create a banking experience
    built on trust, empowerment, and long-term financial stability."
              buttonText="Learn more"
              buttonLink="/about"
            />

            <ProductCTA />
          </div>
        );
      case "social":
        return (
          <div>
            <h2 className="text-center text-2xl md:text-3xl  mt-14 mb-10">
              LAPO MfB’s Social Dimension
            </h2>
            <div className="mt-16">
              <div className="grid md:grid-cols-2 gap-10 md:gap-16">
                {/* LEFT TEXT */}
                <div>
                  <h3 className="text-3xl md:text-4xl font-bold leading-tight">
                    LAPO <span className="text-primary">Scholarship</span>
                    <br />
                    Scheme.
                  </h3>

                  <p className="text-gray-600 mt-6 leading-relaxed text-sm md:text-base">
                    At LAPO Microfinance Bank, we are dedicated to empowering
                    low-income households by providing access to sustainable
                    financial services that improve lives and drive economic
                    growth. As an offshoot of the Lift Above Poverty
                    Organization (LAPO), our journey began in the late 1980s
                    with a mission to tackle financial exclusion, poor health,
                    and social inequalities.
                    <br />
                    <br />
                    Today, we lead the way in microfinance development,
                    integrating Environmental, Social, and Governance (ESG)
                    principles into our operations. Through strategic
                    initiatives and dedicated board oversight, we remain
                    committed to fostering financial inclusion while promoting
                    sustainability and long-term prosperity for individuals and
                    communities.
                  </p>
                </div>

                {/* RIGHT QUOTE BOX */}
                <div className="bg-[#FFF3E0] p-8 rounded-xl border border-[#F3C37A] relative">
                  <span className="text-primary text-7xl md:text-8xl">“</span>

                  <p className="text-gray-700 leading-relaxed text-sm md:text-base -mt-6 md:-mt-8">
                    LAPO MfB has deepened its social performance approach by
                    engaging in activities that enhance our client protection
                    principles and support, such as Transparency and Responsible
                    pricing. Others are Prevention of over-indebtedness,
                    Appropriate product design, Privacy of clients’ data, and
                    feedback methods, giving LAPO MfB ways to address clients’
                    complaints so that they can be served more effectively. LAPO
                    Microfinance Bank has demonstrated its commitment to support
                    its clients to provide
                  </p>

                  <span className="text-primary text-7xl md:text-8xl absolute bottom-4 right-4">
                    ”
                  </span>
                </div>
              </div>
            </div>

            <HeroOverlaySection
              title="LAPO Scholarship Scheme."
              image="https://res.cloudinary.com/dbpjskran/image/upload/v1764648064/RJ95qeMpAbvcA8hMyYhZaZaKpIHXL8s1wKlL7TUj_hok4dz.jpg"
              heading="LAPO Scholarship Scheme."
              text={`Quality education is critical to the development of a child for a productive adulthood. 
LAPO Microfinance Bank recognizes the importance of education in personal and national development. 
Unfortunately, access to quality education for children from low-income households is constrained 
by limited financial resources. This informed the establishment of the LAPO Scholarship and Skill 
Acquisition Support Scheme. The seed fund for this program was the cash prize of USD 10,000 of the 
Grameen Foundation's Excellence in Microfinance Award in 2006. The primary focus is on support for 
the Secondary level, as children from low-income households usually drop out of the educational 
system at the stage.`}
              buttonText="Learn more"
              buttonLink="#"
            />
            <SustainabilityIntegrationSection />
            <RelatedSustain />
          </div>
        );
      case "environment":
        return (
          <div>
            <EnvironmentTab />
          </div>
        );
      case "nsbp":
        return (
          <div>
            <PrinciplesTab />
          </div>
        );
      case "sdgs":
        return (
          <div>
            <SDGTab />
          </div>
        );
      default:
        return (
          <div className="text-gray-500 mt-10">
            <span className="font-semibold">{active}</span> Is coming soon
          </div>
        );
    }
  };

  return (
    <section className="mt-12">
      {/* HEADING */}

      {/* TABS */}
      <div className="bg-[#0A1519] rounded-2xl py-4 px-4 flex items-center justify-between overflow-x-auto">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActive(tab.id)}
            className={`px-6 py-4 rounded-xl cursor-pointer text-sm md:text-base whitespace-nowrap transition-all 
              ${
                active === tab.id
                  ? "bg-primary text-white font-medium"
                  : "text-white/70"
              }
            `}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* TAB CONTENT */}
      <div className="mt-12">{renderContent()}</div>
    </section>
  );
}
