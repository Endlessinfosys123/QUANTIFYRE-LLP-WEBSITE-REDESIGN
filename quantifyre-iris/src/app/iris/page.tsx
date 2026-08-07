import type { Metadata } from "next";

import { Hero } from "@/components/sections/hero";
import { Problem } from "@/components/sections/problem";
import { Solution } from "@/components/sections/solution";
import { ProductTraction } from "@/components/sections/product-traction";
import { CompetitiveAdvantage } from "@/components/sections/competitive-advantage";
import { MarketOpportunity } from "@/components/sections/market-opportunity";
import { Pricing } from "@/components/sections/pricing";
import { Financials } from "@/components/sections/financials";
import { RoiCalculator } from "@/components/ui/roi-calculator";
import { Roadmap } from "@/components/sections/roadmap";
import { FundingAsk } from "@/components/sections/funding-ask";
import { Closing } from "@/components/sections/closing";
import { SectionWrapper, SectionItem } from "@/components/ui/section-wrapper";

export const metadata: Metadata = {
  title: "QUANTIFYRE IRIS — The Geo-Fencing AI Engine | Investor Overview",
  description:
    "QUANTIFYRE IRIS: AI-Powered Location Targeting That Proves Its Value. Raising ₹30 Lakhs — Seed Investment, Angel Round. DPIIT Recognized · DIPP165942.",
  openGraph: {
    title: "QUANTIFYRE IRIS — The Geo-Fencing AI Engine",
    description:
      "AI-Powered Location Targeting That Proves Its Value. Raising ₹30 Lakhs Seed Round.",
    siteName: "QUANTIFYRE",
    type: "website",
  },
};

export default function IrisPage() {
  return (
    <div className="bg-[#FAFAF9] text-stone-900 antialiased min-h-screen">
      <main>
        <Hero />
        <Problem />
        <Solution />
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
