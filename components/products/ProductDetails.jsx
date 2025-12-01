"use client";
import React from "react";

export default function ProductDetails(props) {
  return (
    <div
      className="bg-white rounded-3xl p-8 shadow-sm flex flex-col md:flex-row items-center gap-6"
      data-aos="fade-right"
    >
      <div className="flex-1">
        <h2 className="text-2xl  mb-3">Details</h2>
        <p className="text-gray-600  text-lg ">{props.text}</p>
      </div>

      <img
        src="https://res.cloudinary.com/dbpjskran/image/upload/v1764527054/098bf963fa2e453668418a20d0d8acbbc87783bd_g8quvt.png"
        alt="details icon"
        className="w-[200px] md:w-[250px]"
      />
    </div>
  );
}
