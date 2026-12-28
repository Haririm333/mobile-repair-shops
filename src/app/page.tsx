import React from 'react';
import { SmoothScrollProvider } from '@/components/providers/SmoothScrollProvider';
import { RepairFlowProvider } from '@/components/providers/RepairFlowProvider';
import { ScrollAnimations } from '@/components/providers/ScrollAnimations';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { Hero } from '@/components/sections/Hero';
import { ExplodedPhone } from '@/components/sections/ExplodedPhone';
import { Services } from '@/components/sections/Services';
import { HowItWorks } from '@/components/sections/HowItWorks';
import { PriceEstimator } from '@/components/sections/PriceEstimator';
import { WhyUs } from '@/components/sections/WhyUs';
import { FAQ } from '@/components/sections/FAQ';
import { BookingForm } from '@/components/sections/BookingForm';

export default function HomePage() {
  return (
    <SmoothScrollProvider>
      <RepairFlowProvider>
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-xl focus:bg-accent focus:px-4 focus:py-2.5 focus:text-sm focus:font-semibold focus:text-white"
        >
          Skip to main content
        </a>

        {/* Section 1: Header */}
        <Header />

        <ScrollAnimations>
          {/* Section 2: Hero */}
          <Hero />

          {/* Section 3: Interactive Exploded Phone View */}
          <ExplodedPhone />

          {/* Section 4: Repair Services */}
          <Services />

          {/* Section 5: How It Works */}
          <HowItWorks />

          {/* Section 6: Price Estimator */}
          <PriceEstimator />

          {/* Section 7: Why Choose Us */}
          <WhyUs />

          {/* Section 8: FAQ */}
          <FAQ />

          {/* Section 9: Book A Repair */}
          <BookingForm />
        </ScrollAnimations>

        {/* Section 10: Footer */}
        <Footer />
      </RepairFlowProvider>
    </SmoothScrollProvider>
  );
}
