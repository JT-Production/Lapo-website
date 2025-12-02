"use client";

import React from "react";
import SDGCard from "./SDGCard";

export default function SDGTab() {
  return (
    <div>
      <section className="mt-16 md:mt-24">
        {/* Heading */}
        <h2 className="text-2xl md:text-4xl  mb-6 text-primary">
          United Nations
          <span className="text-black">
            {" "}
            Sustainable Development Goals (SDGs)
          </span>
        </h2>

        {/* First Paragraph */}
        <p className="text-gray-700 leading-relaxed text-sm md:text-base ">
          LAPO Microfinance Bank plays an active role in the actualization of
          the United Nations Sustainable Development Goals in Nigeria. This is a
          clear indication of our commitment to a better environment and a
          sustainable planet.
        </p>

        {/* Second Paragraph */}
        <p className="text-gray-700 leading-relaxed text-sm md:text-base mt-6">
          Explore our contributions toward each of the 17 Sustainable
          Development Goals below and see how we're making a difference in
          communities across Nigeria.
        </p>
      </section>
      <div className="mt-20 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        <SDGCard
          icon="https://res.cloudinary.com/dbpjskran/image/upload/v1764695794/d821e99d95ca5457a23643d1403f6bf9df2ec69c_pj481j.png"
          headerBg="#FFE1E8"
          headerColor="#D90429"
          title="SDG 1: No Poverty"
          subtitle="Eradicate extreme poverty for all people everywhere"
          description={`LAPO MFB contributed to poverty reduction by providing 
accessible credit, sponsoring skills training for 993 youths, and empowering
over 4,500 beneficiaries through this project.`}
        />

        <SDGCard
          icon="https://res.cloudinary.com/dbpjskran/image/upload/v1764696344/d058f95f96a4d65302057a393122ddd882c081ee_cnqnuy.png"
          headerBg="#FFF3D8"
          headerColor="#D8960C"
          title="SDG 2: Zero Hunger"
          subtitle="End hunger, achieve food security"
          description={`We combat hunger by providing targeted and affordable agricultural 
loans to farmers and agro-allied enterprises, supporting 5,295 beneficiaries.`}
        />

        <SDGCard
          icon="https://res.cloudinary.com/dbpjskran/image/upload/v1764696344/1319f1384e8433ab56534b1742e0ab25baa4b744_o5abmi.png"
          headerBg="#E2F4DD"
          headerColor="#1A8F2D"
          title="SDG 3: Good Health"
          subtitle="Ensure healthy lives and promote well-being"
          description={`LAPO MFB promotes good health and well-being through funding of free 
medical screenings for HIV, malaria, blood sugar, BP, and hepatitis.`}
        />
        <SDGCard
          icon="https://res.cloudinary.com/dbpjskran/image/upload/v1764696344/1f5ba3929891a24009e9e14229bac588f9075184_vkvubn.png"
          headerBg="#FFE1E5"
          headerColor="#D90429"
          title="SDG 4: Quality Education"
          subtitle="Eradicate extreme poverty for all people everywhere"
          description={`LAPO MFB contributed to poverty reduction by providing easily
accessible credit for low-income people, sponsoring Skills Acquisition
for 993 young people across various skills such as Fashion designing,
Shoe making, ICT, Hair making, and others. LAPO has empowered over
4,500 beneficiaries through this project.`}
        />

        {/* SDG 5 */}
        <SDGCard
          icon="https://res.cloudinary.com/dbpjskran/image/upload/v1764696344/495a54023e343d37d079f27578b94fb888ce8207_jd1gqp.png"
          headerBg="#FFE8E2"
          headerColor="#E84B1E"
          title="SDG 5: Gender Equality"
          subtitle="Achieve gender equality and empowerment"
          description={`We support gender equality through the equitable distribution of
opportunities and HR policies. As of December 2024, women make up
63.7% of our total workforce, while 33.3% of our Management team
are women.`}
        />

        {/* SDG 6 */}
        <SDGCard
          icon="https://res.cloudinary.com/dbpjskran/image/upload/v1764696343/eb805ad5e68ed78f35f29f175dffd7ffc4cfb320_zc5lvj.png"
          headerBg="#D9F1FB"
          headerColor="#03A3E8"
          title="SDG 6: Clean Water"
          subtitle="Ensure availability and sustainable management"
          description={`All offices are equipped with water dispensers to provide free
access to clean drinking water for staff and visitors. Housing Loan
clients are encouraged to incorporate proper sanitation facilities
(water cisterns) in all financed projects.`}
        />
        <SDGCard
          icon="https://res.cloudinary.com/dbpjskran/image/upload/v1764696343/d381cdf978594940333ab9bc3557fb5ec9b9e50e_sswq0t.png"
          headerBg="#FFE9C7"
          headerColor="#F4A600"
          title="SDG 7: Clean Energy"
          subtitle="Ensure access to affordable, reliable energy"
          description={`We use energy-saving bulbs and inverters in all our over 500 offices to reduce consumption. 
We also encourage clients to adopt renewable energy products such as solar lamps, cooking gas, and inverter systems 
to create a greener environment for all.`}
        />

        {/* SDG 8 */}
        <SDGCard
          icon="https://res.cloudinary.com/dbpjskran/image/upload/v1764696343/fd4d0d11aeb9fdc4718da5125861f042d0b1b252_fqtpjc.png"
          headerBg="#F7D1DA"
          headerColor="#C2185B"
          title="SDG 8: Decent Work"
          subtitle="Promote sustainable and inclusive growth"
          description={`We foster sustainable economic growth by ensuring regular payment of salaries, 
supporting efficient service delivery, and prioritizing the well-being of employees.
Implementation of Occupational Health & Safety (OHS) continues across all branches.`}
        />

        {/* SDG 9 */}
        <SDGCard
          icon="https://res.cloudinary.com/dbpjskran/image/upload/v1764696343/9ac2055773ed5b63423ccbe74ad6261e4b222424_keifio.png"
          headerBg="#FFE1D2"
          headerColor="#F46A1A"
          title="SDG 9: Innovation"
          subtitle="Build resilient infrastructure"
          description={`We remain committed to using innovative banking products to improve Nigeria’s social infrastructure. 
Our affordable loan products support small businesses across a wide range of industries, 
especially those at the bottom of the economic pyramid.`}
        />
        <SDGCard
          icon="https://res.cloudinary.com/dbpjskran/image/upload/v1764696991/db4b517002b93cea4473d5e5d628b48e5aad2a48_muuxe0.png"
          headerBg="#F9DDE8"
          headerColor="#C2185B"
          title="SDG 10: Reduced Inequalities"
          subtitle="Reduce inequality within and among countries"
          description={`We embrace a diverse workforce, welcoming individuals from various backgrounds and nationalities.
Also:
• 63.7% of MFB employees are female, compared to 36.3% male.
• The board includes nine members: five women and four men.`}
        />

        {/* SDG 11 */}
        <SDGCard
          icon="https://res.cloudinary.com/dbpjskran/image/upload/v1764696991/06566c3275d6f5fa593990c45ec8021fe15311e3_ur2o9n.png"
          headerBg="#F6E7C3"
          headerColor="#D39E00"
          title="SDG 11: Sustainable Cities"
          subtitle="Make cities inclusive, safe, and sustainable"
          description={`We work to make cities safer and more habitable by sponsoring advocacy programs that support 
creating sustainable urban communities. Our WASH campaign focuses on avoiding open defecation 
and improving access to clean water.`}
        />

        {/* SDG 12 */}
        <SDGCard
          icon="https://res.cloudinary.com/dbpjskran/image/upload/v1764696991/9961dd9597b2f4f30b858599c003607d6aed7781_ipsrl3.png"
          headerBg="#EFE1C6"
          headerColor="#B68400"
          title="SDG 12: Responsible Consumption"
          subtitle="Ensure sustainable consumption patterns"
          description={`We implemented multiple initiatives for efficient resource usage — reducing cost and environmental impact.
For example, we monitor and reduce paper use through our paperless banking initiative.
We also ensure appliances are turned off when not in use to conserve energy and minimize emissions.`}
        />
        <SDGCard
          icon="https://res.cloudinary.com/dbpjskran/image/upload/v1764696991/a26a85a20c53d86152b69501df0a397244440d06_lyvhsk.png"
          headerBg="#D4E7D4"
          headerColor="#3C7D3C"
          title="SDG 13: Climate Action"
          subtitle="Take urgent action to combat climate change"
          description={`To minimize the effects of climate change in our clients’ operations,
we conduct due diligence on clients whose activities may negatively impact the environment.
This ensures mitigation and remediation of their impacts.

Through our Climate Change Mitigation (Afforestation) Project,
LAPO MfB partnered with IITA to implement tree-planting initiatives that reduce environmental degradation.`}
        />

        {/* SDG 14 */}
        <SDGCard
          icon="https://res.cloudinary.com/dbpjskran/image/upload/v1764696990/ce5507f8cc3a99de4292eddc871e402b158206e9_ibrlbu.png"
          headerBg="#D6ECFA"
          headerColor="#1A75BB"
          title="SDG 14: Life Below Water"
          subtitle="Conserve and sustainably use marine resources"
          description={`In agricultural lending, we do not fund farmers who use drift nets.
Drift nets indiscriminately capture various fish species, sharks, turtles, seabirds,
and marine mammals — often leading to their death.

This policy protects marine biodiversity by preventing destructive fishing practices.`}
        />

        {/* SDG 15 */}
        <SDGCard
          icon="https://res.cloudinary.com/dbpjskran/image/upload/v1764696990/92736f799999cc151594a7e44eba7a4f5a932108_yetjyn.png"
          headerBg="#D9F2D9"
          headerColor="#2E8A2E"
          title="SDG 15: Life on Land"
          subtitle="Protect and restore terrestrial ecosystems"
          description={`We encourage agricultural clients to avoid bush burning and harmful chemicals that damage the soil.
We also require timber traders to plant additional trees to reduce environmental depletion
and support ecosystem restoration.`}
        />
        <SDGCard
          icon="https://res.cloudinary.com/dbpjskran/image/upload/v1764696990/3bbc157cf79524f5c69339bc8da607e172bb5101_slyi9a.png"
          headerBg="#D7E5F3"
          headerColor="#1B75BC"
          title="SDG 16: Peace and Justice"
          subtitle="Promote peaceful and inclusive societies"
          description={`LAPO MfB continues to provide legal aid to support the rights of women who are victims of gender-based violence and social injustices tied to harmful traditional practices.
Our strategies include counseling, mediation, litigation, and referrals to ensure justice and protection.`}
        />

        {/* SDG 17 */}
        <SDGCard
          icon="https://res.cloudinary.com/dbpjskran/image/upload/v1764696990/0f48c40d3ef26290f45bac752451060697162b05_thia4d.png"
          headerBg="#CFE1F4"
          headerColor="#195C9E"
          title="SDG 17: Partnerships"
          subtitle="Strengthen global partnerships"
          description={`At LAPO MfB, we recognize the importance of partnerships in driving sustainable development.
We collaborate with several global and national organizations, including but not limited to:

• Global Alliance for Banking on Values (GABV)
• Central Bank of Nigeria (CBN)
• African Development Bank (AfDB)
• International Finance Corporation (IFC)
• Global Reporting Initiative (GRI)`}
        />
      </div>
    </div>
  );
}
