"use client";

import Image from "next/image";
import React, { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import Link from "next/link";

export default function ContactCards() {
  useEffect(() => {
    AOS.init({ duration: 1000, once: true });
  }, []);

  return (
    <section className="mt-20">
      {/* Header */}
      <div className="text-center mb-12" data-aos="fade-up">
        <p className="text-xs bg-[#FFE6C9] px-4 py-1 rounded-full w-fit mx-auto text-primary">
          Contact Us
        </p>

        <h2 className="text-3xl md:text-4xl font-bold mt-4">
          We would love to <span className="text-primary">hear</span> from you
        </h2>
      </div>

      {/* Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-10 max-w-5xl mx-auto">
        {/* EMAIL */}
        <div
          className="rounded-2xl p-10 text-center bg-[#012413] hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
          data-aos="zoom-in"
        >
          <Image
            src="https://res.cloudinary.com/dbpjskran/image/upload/v1764651604/f27fae64248344fb569763f1fcddcd61b6016737_jp1ot3.png"
            width={100}
            height={100}
            alt="email"
            className="mx-auto mb-4"
            data-aos="fade-up"
            data-aos-delay="200"
          />
          <h3 className="font-semibold text-lg mb-2 text-white">Email</h3>
          <p className="text-white text-sm">
            We're here to help
            <br />
            customersupport@lapo-nigeria.org
          </p>
        </div>

        {/* CALL US */}
        <div
          className="rounded-2xl p-10 text-center bg-[#012413] hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
          data-aos="zoom-in"
          data-aos-delay="150"
        >
          <Image
            src="https://res.cloudinary.com/dbpjskran/image/upload/v1764651594/e44731c2dd8821525e79e3712f2ddd60d823920f_uf9oab.png"
            width={90}
            height={90}
            alt="call"
            className="mx-auto mb-4"
            data-aos="fade-up"
            data-aos-delay="350"
          />
          <h3 className="font-semibold text-lg mb-2  text-white">Call us</h3>
          <p className="text-white text-sm">
            Mon–Fri from 8am to 5pm.
            <br />
            +2348139840230
          </p>
        </div>

        {/* INSTANT RESPONSE */}
        <Link
          className="rounded-2xl p-10 text-center bg-[#012413] hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
          data-aos="zoom-in"
          href={"https://api.whatsapp.com/send/?phone=08150553264&text&type=phone_number&app_absent=0"}
        >
          <Image
            src="https://res.cloudinary.com/dbpjskran/image/upload/v1764651594/256c63ba37e94694ac0c03bd7ae61a0d09ee0b2d_gqwq9u.png"
            width={90}
            height={90}
            alt="whatsapp"
            className="mx-auto mb-4"
            data-aos="fade-up"
            data-aos-delay="200"
          />

          <h3 className="font-semibold text-lg mb-2  text-white">
            Get Instant response
          </h3>
          <p className="text-white text-sm">Speak to our friendly team</p>
        </Link>

        {/* HEAD OFFICE */}
        <div
          className="rounded-2xl p-10 text-center bg-[#012413] hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
          data-aos="zoom-in"
          data-aos-delay="150"
        >
          <Image
            src="https://res.cloudinary.com/dbpjskran/image/upload/v1764651594/0a9e6264a8da9cb030eeaf40754e9cd686d46c78_bk4byp.png"
            width={90}
            height={90}
            alt="office"
            className="mx-auto mb-4"
            data-aos="fade-up"
            data-aos-delay="350"
          />
          <h3 className="font-semibold text-lg mb-2  text-white">
            Head Office
          </h3>
          <p className="text-white text-sm leading-relaxed">
            Visit our office HQ.
            <br />
            LAPO PLACE, 15A Ikorodu–Ososun Road,
            <br />
            Maryland, Ikeja, Lagos, Nigeria.
          </p>
        </div>
      </div>
    </section>
  );
}
