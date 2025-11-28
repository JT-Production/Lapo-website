import Image from "next/image";
import React from "react";

export default function AboutHero() {
  return (
    <section className="mt-10">
      <div className="grid grid-cols-1 md:grid-cols-[0.35fr_1fr] gap-6 items-start py-10">
        {/* LEFT */}
        <div>
          <h1 className="text-3xl md:text-4xl font-semibold">About Us</h1>
        </div>

        {/* RIGHT */}
        <div>
          <p className="text-gray-600 leading-relaxed text-[15px] md:text-[16px]">
            Since 1987, we have been on a mission to make financial services
            accessible to all. Along the way, we have reached key milestones
            that reflect our dedication to inclusion, innovation, and impact.
            Every achievement brings us closer to a future where individuals and
            businesses have the financial tools they need to succeed. Our
            journey is far from over, and we are excited about what's ahead!
          </p>
        </div>
      </div>

      {/* IMAGE */}
      <div className="mt-10">
        <div className="rounded-2xl overflow-hidden shadow-md">
          <Image
            src="https://res.cloudinary.com/dbpjskran/image/upload/v1764283403/d7a3fc80bcfbc6b413236db9ff0fc16495762b8d_yehgnl.png"
            alt="Team"
            width={2000}
            height={1200}
            className="w-full object-cover"
          />
        </div>
      </div>
    </section>
  );
}
