"use client";
import React, { useState, useEffect } from "react";
import people from "../assets/images/people.png";
import people2 from "../assets/images/people2.png";

export default function Carosuel() {
  const [bgImage, setBgImage] = useState(people.src);
  const [fade, setFade] = useState(true);
  const images = [people.src, people2.src];
  const [imageIndex, setImageIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setFade(false);
      setTimeout(() => {
        setImageIndex((prev) => (prev + 1) % images.length);
        setBgImage(images[(imageIndex + 1) % images.length]);
        setFade(true);
      }, 700);
    }, 3000);

    return () => clearInterval(interval);
  }, [imageIndex, images]);

  return (
    <div
      className={`lg:mx-30 md:mx-10 mx-5 mt-30 md:rounded-3xl rounded-2xl ctob md:p-10 p-5 transition-opacity duration-500 md:h-[650px] h-[300px] ${
        fade ? "opacity-100" : "opacity-70"
      }`}
      style={{
        backgroundImage: `linear-gradient(to bottom, rgba(0,0,0,0.5), rgba(0,0,0,0.7)), url(${bgImage})`,
        backgroundSize: "cover",
        // height:"650px"
      }}
    >
      <div className="grid grid-row-2 h-full text-white">
        <p className="md:text-xl font-bold">
          The First and the Best to ever do it
        </p>
        <div className="place-self-end md:w-[600px] space-y-3">
          <p className="md:text-5xl text-2xl">
            Serving Nigerians for More Than{" "}
            <span className="text-primary">30 Years</span>
          </p>
          <p className="md:w-[400px] float-end">
            Whether day or night, you can access your funds with ease through
            our always-available banking services.
          </p>
        </div>
      </div>
    </div>
  );
}
