import LogoScroller from "@/components/BrandScroll";
import CTO from "@/components/CTO";
import CTO2 from "@/components/CTO2";
import CTO3 from "@/components/CTO3";
import CTO4 from "@/components/CTO4";
import Features from "@/components/Features";
import Footer from "@/components/Footer";
import Hero from "@/components/Hero";
import StepsScroller from "@/components/SetUpAccount";
import Image from "next/image";

export default function Home() {
  return (
    <main className="font-aeonik">
    <Hero/>
    <LogoScroller/>
    <CTO/>
  
    <CTO2/>
    <CTO3/>
    <StepsScroller/> 
   <CTO4/>
   <Footer/>
      </main>
  );
}
