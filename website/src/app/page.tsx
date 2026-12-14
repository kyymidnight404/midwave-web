import { FeatureOverview } from "@/components/FeatureOverview";
import { FinalCTA } from "@/components/FinalCTA";
import { Footer } from "@/components/Footer";
import { Hero } from "@/components/Hero";
import { HomeHashRedirect } from "@/components/HomeHashRedirect";
import { HomeSocialProof } from "@/components/HomeSocialProof";
import { Navbar } from "@/components/Navbar";

export default function HomePage() {
  return (
    <>
      <HomeHashRedirect />
      <Navbar />
      <main className="flex-1 bg-snow">
        <Hero />
        <FeatureOverview />
        <HomeSocialProof />
        <FinalCTA />
      </main>
      <Footer />
    </>
  );
}
