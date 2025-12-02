"use client";

import { useEffect, useState } from "react";

export default function AHLSSection() {
  const [clients, setClients] = useState(0);
  const [amount, setAmount] = useState(0);

  // Count-up animation
  useEffect(() => {
    let start = 0;
    const endClients = 2877;
    const endAmount = 4.08; // in billions

    const duration = 2000;
    const stepTime = 10;

    const timer = setInterval(() => {
      start += endClients / (duration / stepTime);
      if (start >= endClients) {
        clearInterval(timer);
        setClients(endClients);
        return;
      }
      setClients(Math.floor(start));
      setAmount(parseFloat(((start / endClients) * endAmount).toFixed(2)));
    }, stepTime);

    return () => clearInterval(timer);
  }, []);

  return (
    <section className="bg-[#F2F2F4] py-16 px-6 md:px-0">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
        {/* TEXT */}
        <div>
          <h2 className="text-3xl md:text-4xl  leading-tight mb-6">
            Affordable Housing Loan Scheme
            <br /> (AHLS)
          </h2>

          <p className="text-gray-700 leading-relaxed text-sm md:text-base max-w-xl">
            The LAPO Microfinance Bank's Affordable Housing Loan (AHL) product
            was designed to assist members of low income households to own or
            improve their dwelling places. It was initiated in 2013 in
            collaboration with LAFARGE, the French cement solutions company and
            the French Agency for Development (AFD).
          </p>
        </div>

        {/* STATS CARD */}
        <div className="bg-white rounded-2xl shadow-md px-10 py-10 flex items-center justify-between">
          <div className="text-center">
            <p className="text-3xl md:text-4xl  text-[#E58600]">
              {clients.toLocaleString()}
            </p>
            <p className="mt-2 text-gray-700 text-sm md:text-base">
              Clients Served
            </p>
          </div>

          <div className="text-center">
            <p className="text-3xl md:text-4xl  text-[#E58600]">₦{amount}B</p>
            <p className="mt-2 text-gray-700 text-sm md:text-base">
              Total Disbursement
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
