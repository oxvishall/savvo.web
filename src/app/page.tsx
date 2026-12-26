import { IntroLoader } from "@/components/IntroLoader";
import { JsonLd } from "@/components/JsonLd";
import { StageRows } from "@/components/StageRows";
import { Cta } from "@/components/sections/Cta";
import { Faq } from "@/components/sections/Faq";
import { Features } from "@/components/sections/Features";
import { Footer } from "@/components/sections/Footer";
import { Hero } from "@/components/sections/Hero";
import { HowItWorks } from "@/components/sections/HowItWorks";
import { Nav } from "@/components/sections/Nav";
import { Privacy } from "@/components/sections/Privacy";
import { Recaps } from "@/components/sections/Recaps";
import { Roadmap } from "@/components/sections/Roadmap";
import { SmallPayments } from "@/components/sections/SmallPayments";
import { WorksWith } from "@/components/sections/WorksWith";

export default function Home() {
  return (
    <>
      {/* The loading screen plays on the home page only, not on policy pages. */}
      <IntroLoader />
      <JsonLd />
      <Nav />
      <main>
        <Hero />
        <HowItWorks />
        <SmallPayments />
        <WorksWith />
        <Features />
        <Recaps />
        <Privacy />
        <Roadmap />
        <Faq />
        <Cta />
      </main>
      <StageRows />
      <Footer />
    </>
  );
}
