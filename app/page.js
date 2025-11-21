import LogoScroller from "@/components/BrandScroll";
import CTO from "@/components/CTO";
import Hero from "@/components/Hero";
import Image from "next/image";

export default function Home() {
  return (
    <main className="font-aeonik">
    <Hero/>
    <LogoScroller/>
    <CTO/>
      </main>
  );
}
