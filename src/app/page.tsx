import { Hero } from "@/components/sections/Hero";
import { HowItWorks } from "@/components/sections/HowItWorks";
import { Nav } from "@/components/sections/Nav";
import { SmallPayments } from "@/components/sections/SmallPayments";

export default function Home() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <HowItWorks />
        <SmallPayments />
        <div className="h-[60vh]" />
      </main>
    </>
  );
}
