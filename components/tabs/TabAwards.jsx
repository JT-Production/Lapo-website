import { GiTrophyCup } from "react-icons/gi";
import { useEffect, useRef, useState } from "react";

export default function TabAwards() {
   const awardDetails = [
    {
      awardName: "Development Bank of Nigeria (DBN) Awards",
      award: "Highest Impact on MSMEs in Nigeria",
      year: 2024,
    },
    {
      awardName:
        "Business Day Nigerian Bank and other Financial Institutions (BAFI) Awards",
      award: "Microfinance Bank of the Decade",
      year: 2024,
    },
    {
      awardName:
        "National Association of Microfinance Banks (NAMB) South-South Conference",
      award: "Most Outstanding Microfinance Bank in the South-South Zone",
      year: 2024,
    },
    {
      awardName:
        "Nigerian National Cooperative Awards, Symposium & Exhibitions",
      award:
        "Most Outstanding Cooperative Society of the Year (Banking Sector)",
      year: 2024,
    },
    {
      awardName:
        "Nigerian National Cooperative Awards, Symposium & Exhibitions",
      award: "Dr Godwin Ehigiamusoe, Cooperative Icon of the Year",
      year: 2024,
    },
    {
      awardName:
        "Business Day Nigerian Bank and other Financial Institutions (BAFI) Awards",
      award: "Microfinance Bank of the Year",
      year: 2023,
    },
    {
      awardName: "Development Bank of Nigeria (DBN) Awards",
      award: "MFB with the Highest Impact on MSMES in Nigeria",
      year: 2023,
    },
    {
      awardName: "Development Bank of Nigeria (DBN) Awards",
      award: "PFI with the Highest Impact in the South-South Zone",
      year: 2023,
    },
    {
      awardName: "Marketing Edge Brands & Advertising Excellence Award",
      award: "Microfinance Bank of the Decade",
      year: 2023,
    },
    {
      awardName: "National Association of Microfinance Banks (NAMB) Award",
      award:
        "Highest Employer of Labour in the Microfinance Sub-sector & 5th largest Employer of Labour in the National Employment Grid",
      year: 2022,
    },
    {
      awardName:
        "Business Day Nigerian Bank and other Financial Institutions (BAFI) Awards",
      award: "Microfinance Bank of the Year",
      year: 2022,
    },
    {
      awardName: "Financial Inclusion Awards",
      award: "Financially Inclusive MFB of the Year",
      year: 2022,
    },
    {
      awardName:
        "Central Bank Of Nigeria (CBN) Agricultural Credit Guarantee Scheme Funds",
      award: "Best Farmer of The Year",
      year: 2022,
    },
    {
      awardName:
        "Central Bank Of Nigeria (CBN) Agricultural Credit Guarantee Scheme Funds",
      award: "Best Microfinance Bank in Agricultural Financing in 2021",
      year: 2022,
    },
    {
      awardName:
        "Platinum Service Ambassador, Bank Category 2021 - Development Bank of Nigeria (DBN)",
      award: "Platinum Service Ambassador, Bank Category 2021",
      year: 2021,
    },
  ];

  const scrollContainerRef = useRef(null);
  const [isAutoScrolling, setIsAutoScrolling] = useState(true);

  useEffect(() => {
    const scrollContainer = scrollContainerRef.current;
    if (!scrollContainer || !isAutoScrolling) return;

    let scrollPosition = 0;
    const scrollSpeed = 2;
    const scrollInterval = setInterval(() => {
      scrollPosition += scrollSpeed;
      if (
        scrollPosition >
        scrollContainer.scrollWidth - scrollContainer.clientWidth
      ) {
        scrollPosition = 0;
      }
      scrollContainer.scrollLeft = scrollPosition;
    }, 30);

    return () => clearInterval(scrollInterval);
  }, [isAutoScrolling]);

  const handleMouseEnter = () => setIsAutoScrolling(false);
  const handleMouseLeave = () => setIsAutoScrolling(true);

  return (
    <div className="text-lg mt-5">
      <p className="text-4xl">Awards & Recognition</p>

      <div
        ref={scrollContainerRef}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        className="flex gap-5 text-white w-full overflow-scroll snap-x snap-mandatory mt-8 py-10"
        data-aos="fade-in" 
      >
        {awardDetails.map((item, ind) => (
          <div
            className="min-w-92 bg-[#012413] rounded-2xl p-5 flex justify-between flex-col"
            key={ind}
          >
            <div className="space-y-2">
              <p className="float-end rounded-lg border-primary border px-2 ">
                {item.year}
              </p>
              <div className="bg-white p-4 w-fit rounded-xl">
                <GiTrophyCup className="text-5xl text-primary " />
              </div>
            </div>
            <div>
              <p className="text-primary">{item.awardName}</p>
              <p className="text-sm ">{item.award}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
