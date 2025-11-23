import LogoScroller from "@/components/BrandScroll";
import CTO from "@/components/CTO";
import CTO3 from "@/components/CTO3";
import CTO4 from "@/components/CTO4";
import Footer from "@/components/Footer";
import Grid from "@/components/Grid";
import Hero from "@/components/Hero";
import Bento from "@/components/Bento";



export default function Home() {
  
  return (
    <main className="font-aeonik">
    <Hero/>
    <LogoScroller/>
    <CTO/>
    <Grid/>
    <Bento/>
  
    {/* <CTO2/> */}
    <CTO3/>
    {/* <StepsScroller/>  */}
   <CTO4/>
   <Footer/>
      </main>
  );
}
