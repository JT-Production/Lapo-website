"use client";
import React, { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";

export default function TabBoard() {
  useEffect(() => {
    AOS.init({ duration: 900, once: true, easing: "ease-out" });
  }, []);

  const directors = [
    {
      role: "Board Chairman",
      name: "Godwin Eseiwi Ehigiamusoe",
      img: "https://res.cloudinary.com/dbpjskran/image/upload/v1764322252/e21d43e17a33b6608b8b983f80ad2e3665152fbc_fs49k0.png",
    },
    {
      role: "Managing Director/CEO",
      name: "Cynthia Ikponmwosa",
      img: "https://res.cloudinary.com/dbpjskran/image/upload/v1764321879/88ad024a996ca9ad5913a66d38b98b1c70cf9da6_vtw4mz.png",
    },
    {
      role: "Non-Executive Director",
      name: "Joshua James Etopidiok",
      img: "https://res.cloudinary.com/dbpjskran/image/upload/v1764322200/2809626513954550b22bf9a0e3e19b7fdfcf2621_uqwn0h.png",
    },
    {
      role: "Independent Non-Executive Director",
      name: "Aigbo Ootu",
      img: "https://res.cloudinary.com/dbpjskran/image/upload/v1764322200/3d39ee4c97aea842f3cacb31c4ab64ba3962d3f7_owj5hh.png",
    },
    {
      role: "Independent Non-Executive Director",
      name: "Angela Omeiza",
      img: "https://res.cloudinary.com/dbpjskran/image/upload/v1764322190/8e3ae2ad6694ddb158a2e5407baab61f82249d43_mxmt8u.png",
    },
    {
      role: "Executive Director, Business Support Division",
      name: "Israel Ableudefe",
      img: "https://res.cloudinary.com/dbpjskran/image/upload/v1764322118/66f9ece4c8f75ab0f4b0341b2ba382902e424fe4_hi7k5t.png",
    },
    {
      role: "Executive Director, Corporate Services Division",
      name: "Bako Gloria",
      img: "https://res.cloudinary.com/dbpjskran/image/upload/v1764322105/b207db28835f8f4408d29867b441ac72e81f210f_jnhcqf.png",
    },
    {
      role: "Executive Director, Operations",
      name: "Lilian Ehigiamusoe",
      img: "https://res.cloudinary.com/dbpjskran/image/upload/v1764322100/a66eaf11399827449261f59fd202cd7e94a522f0_ikwsly.png",
    },
  ];

  const executives = [
    {
      role: "Managing Director/CEO",
      name: "Cynthia Ikponmwosa",
      img: "https://res.cloudinary.com/dbpjskran/image/upload/v1764321879/88ad024a996ca9ad5913a66d38b98b1c70cf9da6_vtw4mz.png",
    },
    {
      role: "Executive Director, Business Support Division.",
      name: "Israel Aibuedefe",
      img: "https://res.cloudinary.com/dbpjskran/image/upload/v1764322118/66f9ece4c8f75ab0f4b0341b2ba382902e424fe4_hi7k5t.png",
    },
    {
      role: "Executive Director, Corporate Services Division.",
      name: "Bako Gloria",
      img: "https://res.cloudinary.com/dbpjskran/image/upload/v1764322105/b207db28835f8f4408d29867b441ac72e81f210f_jnhcqf.png",
    },
    {
      role: "Executive Director, Operations",
      name: "Lilian Ehigiamusoe",
      img: "https://res.cloudinary.com/dbpjskran/image/upload/v1764322100/a66eaf11399827449261f59fd202cd7e94a522f0_ikwsly.png",
    },
    {
      role: "Independent Non-Executive Director",
      name: "Angela Omeiza",
      img: "https://res.cloudinary.com/dbpjskran/image/upload/v1764322190/8e3ae2ad6694ddb158a2e5407baab61f82249d43_mxmt8u.png",
    },
    {
      role: "Executive Director, Business Support Division",
      name: "Israel Ableudefe",
      img: "https://res.cloudinary.com/dbpjskran/image/upload/v1764322118/66f9ece4c8f75ab0f4b0341b2ba382902e424fe4_hi7k5t.png",
    },
    {
      role: "Executive Director, Corporate Services Division",
      name: "Bako Gloria",
      img: "https://res.cloudinary.com/dbpjskran/image/upload/v1764322105/b207db28835f8f4408d29867b441ac72e81f210f_jnhcqf.png",
    },
    {
      role: "Executive Director, Operations",
      name: "Lilian Ehigiamusoe",
      img: "https://res.cloudinary.com/dbpjskran/image/upload/v1764322100/a66eaf11399827449261f59fd202cd7e94a522f0_ikwsly.png",
    },
  ];

  return (
    <div>
      <div className="mt-10 px-4 md:px-12 lg:px-20">
        {/* HEADER */}
        <div className="mb-12" data-aos="fade-right">
          <h2 className="text-4xl font-semibold">Board of Directors</h2>
          <p className="text-gray-600 max-w-xl mt-2 text-sm md:text-base leading-relaxed">
            Meet the minds behind our mission to empower communities through
            accessible and sustainable financial solutions.
          </p>
        </div>

        {/* GRID */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {directors.map((d, index) => (
            <div
              key={index}
              data-aos="fade-up"
              data-aos-delay={index * 100}
              className="rounded-3xl overflow-hidden shadow-sm bg-white"
            >
              {/* IMAGE */}
              <div className="relative h-[400px] w-full overflow-hidden">
                <img
                  src={d.img}
                  alt={d.name}
                  className="w-full h-full object-cover"
                />

                {/* GRADIENT OVERLAY */}
                <div className="absolute inset-0 bg-linear-to-t from-black/60 to-transparent"></div>

                {/* TEXT */}
                <div className="absolute bottom-4 left-4 text-white">
                  <p className="text-[13px] font-semibold text-[#F39200]">
                    {d.role}
                  </p>
                  <p className="text-sm ">{d.name}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
      <div className="mt-10 px-4 md:px-12 lg:px-20">
        {/* HEADER */}
        <div className="mb-12" data-aos="fade-right">
          <h2 className="text-4xl font-semibold">Executives</h2>
          <p className="text-gray-600 max-w-xl mt-2 text-sm md:text-base leading-relaxed">
            Meet the minds behind our mission to empower communities through
            accessible and sustainable financial solutions.
          </p>
        </div>

        {/* GRID */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {executives.map((d, index) => (
            <div
              key={index}
              data-aos="fade-up"
              data-aos-delay={index * 100}
              className="rounded-3xl overflow-hidden shadow-sm bg-white"
            >
              {/* IMAGE */}
              <div className="relative h-[400px] w-full overflow-hidden">
                <img
                  src={d.img}
                  alt={d.name}
                  className="w-full h-full object-cover"
                />

                {/* GRADIENT OVERLAY */}
                <div className="absolute inset-0 bg-linear-to-t from-black/60 to-transparent"></div>

                {/* TEXT */}
                <div className="absolute bottom-4 left-4 text-white">
                  <p className="text-[13px] font-semibold text-[#F39200]">
                    {d.role}
                  </p>
                  <p className="text-sm ">{d.name}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
