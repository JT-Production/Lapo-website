"use client";

import Image from "next/image";
import React from "react";
import Link from "next/link";

export default function DebitCardCTA() {
  return (
    <section className="px-5 md:px-20 lg:px-32 py-20 bg-[#F3F3F3]">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
        {/* LEFT TEXT */}
        <div className="space-y-4">
          <h2 className="text-2xl md:text-3xl  leading-snug">
            Get your LAPO MfB Debit Card today <br />
            and unlock a world of financial freedom <br />
            and convenience!
          </h2>

          <p className="text-gray-500 text-sm md:text-base">
            Visit any of our branches to apply for your card
          </p>

          <Link
            href="/branches"
            className="inline-block bg-primary text-white px-6 py-2 rounded-lg text-sm font-medium hover:bg-orange-600 transition"
          >
            Find Branch
          </Link>
        </div>

        {/* RIGHT IMAGE */}
        <div className="flex justify-center lg:justify-end">
          <Image
            src="https://res.cloudinary.com/dbpjskran/image/upload/v1764604848/ebbaf7f56111e2e16e31d27e5c06804301634ffc_fayyh6.png"
            alt="LAPO MfB Debit Card"
            width={450}
            height={450}
            className="object-contain"
          />
        </div>
      </div>
    </section>
  );
}
