"use client";

import { SectionWrapper, SectionItem } from "@/components/ui/section-wrapper";
import { Chip } from "@/components/ui/chip";

export function Closing() {
  return (
    <SectionWrapper id="closing" className="py-24 md:py-32" showDivider={true}>
      <div className="mx-auto max-w-5xl px-6 text-center">
        {/* Mission pull-quote */}
        <SectionItem>
          <blockquote className="font-display text-2xl md:text-4xl lg:text-5xl font-bold leading-tight tracking-tight text-stone-900">
            &ldquo;We Quantify Value.
            <br />
            We Prove ROI.
            <br />
            <span className="bg-gradient-to-r from-violet-600 to-orange-500 bg-clip-text text-transparent">
              We Are the Future of Location Marketing.
            </span>
            &rdquo;
          </blockquote>
        </SectionItem>

        {/* CTA */}
        <SectionItem>
          <div className="mt-12 flex flex-col items-center gap-4">
            <a
              href="mailto:info@quantifyrellp.space?subject=QUANTIFYRE%20IRIS%20-%20Investment%20Inquiry"
              className="group inline-flex items-center gap-2 rounded-full bg-violet-600 px-8 py-4 text-base font-semibold text-white shadow-lg shadow-violet-500/25 transition-all hover:bg-violet-700 hover:shadow-xl hover:shadow-violet-500/30 active:scale-[0.98]"
            >
              Schedule a Call with the Founder
              <svg
                className="h-4 w-4 transition-transform group-hover:translate-x-1"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M17 8l4 4m0 0l-4 4m4-4H3"
                />
              </svg>
            </a>
            <p className="text-sm text-stone-400">
              ₹30 Lakhs · Seed Investment · SISFS Eligible — Let&apos;s build India&apos;s AI Marketing Infrastructure together.
            </p>
          </div>
        </SectionItem>

        {/* Founder / Contact footer */}
        <SectionItem>
          <div className="mt-20 border-t border-stone-200/80 pt-10">
            <div className="flex flex-col items-center gap-3">
              <p className="text-base font-bold text-stone-900">Tishy Patel</p>
              <p className="text-sm text-stone-500">Founder &amp; CEO, QUANTIFYRE LLP</p>

              {/* Updated Contact Details */}
              <div className="mt-4 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm text-stone-500 font-medium">
                <a
                  href="tel:+917383095625"
                  className="hover:text-violet-600 transition-colors flex items-center gap-1.5"
                >
                  <svg className="h-4 w-4 text-violet-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                  </svg>
                  Mo: +91 7383095625
                </a>
                <a
                  href="mailto:info@quantifyrellp.space"
                  className="hover:text-violet-600 transition-colors flex items-center gap-1.5"
                >
                  <svg className="h-4 w-4 text-violet-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 002-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                  info@quantifyrellp.space
                </a>
                <a
                  href="https://quantifyrellp.space"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-violet-600 transition-colors flex items-center gap-1.5"
                >
                  <svg className="h-4 w-4 text-violet-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" d="M3.6 9h16.8M3.6 15h16.8" />
                  </svg>
                  quantifyrellp.space
                </a>
                <span className="text-stone-400">Gandhinagar, Gujarat, India</span>
              </div>

              <div className="mt-4 flex flex-wrap justify-center gap-2">
                <Chip variant="outline" size="sm">
                  DPIIT Reg. DIPP165942
                </Chip>
                <Chip variant="outline" size="sm">
                  SISFS Eligible
                </Chip>
              </div>
            </div>
          </div>
        </SectionItem>

        <p className="mt-8 text-xs text-stone-300">
          © {new Date().getFullYear()} QUANTIFYRE LLP. All rights reserved.
        </p>
      </div>
    </SectionWrapper>
  );
}
