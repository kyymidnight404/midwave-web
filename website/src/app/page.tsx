import { AIShowcase } from "@/components/AIShowcase";
import { CommandExplorer } from "@/components/CommandExplorer";
import { CreativeTools } from "@/components/CreativeTools";
import { FAQ } from "@/components/FAQ";
import { FeatureOverview } from "@/components/FeatureOverview";
import { FinalCTA } from "@/components/FinalCTA";
import { Footer } from "@/components/Footer";
import { Games } from "@/components/Games";
import { GettingStarted } from "@/components/GettingStarted";
import { Hero } from "@/components/Hero";
import { MediaUtilities } from "@/components/MediaUtilities";
import { Multiplayer } from "@/components/Multiplayer";
import { Navbar } from "@/components/Navbar";

export default function HomePage() {
  return (
    <>
      <Navbar />
      <main className="flex-1 bg-snow">
        <Hero />
        <FeatureOverview />
        <Games />
        <Multiplayer />
        <CreativeTools />
        <MediaUtilities />
        <AIShowcase />
        <CommandExplorer />
        <GettingStarted />
        <FAQ />
        <FinalCTA />
      </main>
      <Footer />
    </>
  );
}
