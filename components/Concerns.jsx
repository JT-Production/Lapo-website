"use client";

import Image from "next/image";
import React, { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import Link from "next/link";

export default function ComplaintsSection() {
  useEffect(() => {
    AOS.init({ duration: 1000, once: true });
  }, []);

  return (
    <section className="mt-20">
      <div
        className="
        bg-white rounded-3xl px-10 md:p-16 
        shadow-sm border-2 border-gray-200
        mx-auto border-b-amber-500 
      "
        data-aos="fade-up"
      >
        <div className="grid grid-cols-1 md:grid-cols-2 items-center gap-10 ">
          {/* LEFT TEXT */}
          <div data-aos="fade-right">
            <h2 className="text-2xl md:text-3xl font-bold mb-4">
              Concerns and Complaints
            </h2>

            <p className="text-gray-600 text-sm md:text-base leading-relaxed">
              At LAPO MfB, we are committed to continuously enhancing our
              services to serve you better. If you've experienced any issues or
              difficulties with our services, we'd like to hear from you.
            </p>

            <p className="font-semibold mt-6">Share Your Concerns</p>

            <p className="text-gray-600 text-sm md:text-base leading-relaxed mt-2">
              Please take a moment to fill out our complaint form, and we’ll
              work to resolve the issue promptly.
              <br />
              Click the button below to fill the complaint form.
            </p>
            <br />

            <Link
              className="
              bg-primary text-white text-sm px-6 py-3 rounded-lg mt-20 
              hover:bg-primary/90 transition
            "
            href="https://forms.cloud.microsoft/pages/responsepage.aspx?id=v7KkaHTAt0SCLD6KFMusbTrFDJt9VQdHseqng7lsr61UMTZFSDBGTDc2UU9GWjczQ1lLOEozQTIyRS4u&route=shorturl"
            >
              Click Here
            </Link>
          </div>

          {/* RIGHT IMAGE */}
          <div className="flex justify-center" data-aos="fade-left">
            <Image
              src="https://res.cloudinary.com/dbpjskran/image/upload/v1764651594/f653e3f5fb1a184e89fef8fcc3d49eaf5715e0cd_shssg7.png"
              alt="complaints"
              width={450}
              height={450}
              className="object-contain"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
