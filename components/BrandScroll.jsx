import React from 'react'
import logo1 from '../assets/images/Frame-1.png'
import logo2 from '../assets/images/Frame-2.png'
import logo3 from '../assets/images/Frame-3.png'
import logo4 from '../assets/images/Frame-4.png'
import logo5 from '../assets/images/Frame-4.png'
import Image from 'next/image'


export default function LogoScroller() {
  const logos = [
    logo1,
    logo2,
    logo3,
    logo4,
    // logo5,
   
  ];

  return (
     <div className="relative overflow-hidden bg-[#d87c00] py-5 rounded-full lg:mx-30 md:mx-10 mx-5 mt-20">
      {/* Fades */}
      <div className="pointer-events-none absolute left-0 top-0 h-full w-28 bg-gradient-to-r from-[#d87c00] to-transparent z-20" />
      <div className="pointer-events-none absolute right-0 top-0 h-full w-28 bg-gradient-to-l from-[#d87c00] to-transparent z-20" />

      {/* Track container */}
      <div className="flex gap-20 animate-marquee whitespace-nowrap">
        {logos.map((logo, i) => (
          <div key={i} className="flex items-center gap-2 shrink-0">
            <Image src={logo} width={1000} height={1000} alt='' className="md:w-48 w-32 h-auto" />
           
          </div>
        ))}
      </div>

      {/* SECOND TRACK (This is the key for true looping) */}
      <div className="flex gap-20 animate-marquee2 whitespace-nowrap absolute top-5 left-3">
        {logos.map((logo, i) => (
          <div key={i} className="flex items-center gap-2 shrink-0">
            <Image src={logo} width={1000} height={1000} alt='' className="md:w-48 w-32 h-auto" />

          </div>
        ))}
      </div>
    </div>
  );
}
