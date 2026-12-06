import { Faq } from "@/components/sections/Faq";
import { Features } from "@/components/sections/Features";
import { Hero } from "@/components/sections/Hero";
import { HowItWorks } from "@/components/sections/HowItWorks";
import { Nav } from "@/components/sections/Nav";
import { Privacy } from "@/components/sections/Privacy";
import { Roadmap } from "@/components/sections/Roadmap";
import { SmallPayments } from "@/components/sections/SmallPayments";
import { WorksWith } from "@/components/sections/WorksWith";

export default function Home() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <HowItWorks />
        <SmallPayments />
        <WorksWith />
        <Features />
        <Privacy />
        <Roadmap />
        <Faq />
        <div className="h-[60vh]" />
      </main>
    </>
  );
}
