"use client";
import React from "react";

export default function TestimonialSection() {
  return (
    <div className="w-full py-16 bg-[#F3F3F3]">
      <h2 className="text-4xl md:text-3xl  text-center mb-10">
        Hear From Our LAPO MfB Saver
      </h2>

      <div className="flex justify-center">
        <div className="w-full  aspect-video rounded-xl overflow-hidden shadow-md">
          <iframe
            className="w-full h-full rounded-xl"
            src="https://www.youtube.com/embed/CB95EGwGxRw"
            title="LAPO MFB Testimonial"
            allowFullScreen
          ></iframe>
        </div>
      </div>
    </div>
  );
}
