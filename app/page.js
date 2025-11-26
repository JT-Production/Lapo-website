import LogoScroller from "@/components/BrandScroll";
import Carosuel from "@/components/Carosuel";
import CTO from "@/components/CTO";
import CTO2 from "@/components/CTO2";
import Discover from "@/components/Discover";
import Footer from "@/components/Footer";
import Grid from "@/components/Grid";
import Hero from "@/components/Hero";
import Step from "@/components/Step";

export default function Home() {
  
  return (
    <main className="font-aeonik">
    <Hero/>
    <LogoScroller/>
    <CTO/>
    <CTO2/>
    <Carosuel/>
    <Step/>
    <Discover/>
   <Footer/>
      </main>
  );
}
