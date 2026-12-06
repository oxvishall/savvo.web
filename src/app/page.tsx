import { Mark } from "@/components/brand/Mark";
import { Wordmark } from "@/components/brand/Wordmark";
import { Nav } from "@/components/sections/Nav";
import { site } from "@/lib/site";

export default function Home() {
  return (
    <>
      <Nav />
      <main id="top" className="grid min-h-dvh place-items-center bg-mint p-6">
        <div className="flex flex-col items-center gap-6 text-center">
          <Mark size={96} variant="onMint" animate />
          <Wordmark size={44} />
          <p className="text-xl font-semibold text-forest/80">{site.tagline}</p>
        </div>
      </main>
    </>
  );
}
