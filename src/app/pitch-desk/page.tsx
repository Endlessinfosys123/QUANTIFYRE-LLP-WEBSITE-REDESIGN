import type { Metadata } from "next";

import { Hero } from "@iris/components/sections/hero";
import { Problem } from "@iris/components/sections/problem";
import { Solution } from "@iris/components/sections/solution";
import { DemoVideoSection } from "@/components/pitch-desk/DemoVideoSection";
import { ProductTraction } from "@iris/components/sections/product-traction";
import { CompetitiveAdvantage } from "@iris/components/sections/competitive-advantage";
import { MarketOpportunity } from "@iris/components/sections/market-opportunity";
import { Pricing } from "@iris/components/sections/pricing";
import { Financials } from "@iris/components/sections/financials";
import { RoiCalculator } from "@iris/components/ui/roi-calculator";
import { Roadmap } from "@iris/components/sections/roadmap";
import { FundingAsk } from "@iris/components/sections/funding-ask";
import { Closing } from "@iris/components/sections/closing";
import { SectionWrapper, SectionItem } from "@iris/components/ui/section-wrapper";

export const metadata: Metadata = {
  title: "QUANTIFYRE IRIS — Pitch Desk & Investor Overview",
  description:
    "QUANTIFYRE IRIS: AI-Powered Location Targeting That Proves Its Value. Raising ₹30 Lakhs — Seed Investment, Angel Round. DPIIT Recognized · DIPP165942.",
  openGraph: {
    title: "QUANTIFYRE IRIS — Pitch Desk",
    description:
      "AI-Powered Location Targeting That Proves Its Value. Raising ₹30 Lakhs Seed Round.",
    siteName: "QUANTIFYRE",
    type: "website",
  },
};

export default function PitchDeskPage() {
  return (
    <div className="bg-[#FAFAF9] text-stone-900 antialiased min-h-screen pt-20">
      <main className="!bg-[#FAFAF9]">
        <Hero />
        <Problem />
        <Solution />
        <DemoVideoSection />
        <ProductTraction />
        <CompetitiveAdvantage />
        <MarketOpportunity />
        <Pricing />
        
        {/* Interactive ROI Calculator Section */}
        <SectionWrapper id="calculator" className="py-20">
          <div className="mx-auto max-w-6xl px-6">
            <SectionItem>
              <RoiCalculator />
            </SectionItem>
          </div>
        </SectionWrapper>

        <Financials />
        <Roadmap />
        <FundingAsk />
        <Closing />
      </main>
    </div>
  );
}
