'use client';

import React, { useMemo, useState } from 'react';
import { ArrowRight, Calculator, Clock, IndianRupee, Info } from 'lucide-react';
import {
  formatINR,
  getRepairEstimate,
  PHONE_BRANDS,
  REPAIR_PROBLEMS,
  type PhoneBrand,
  type RepairProblem,
} from '@/data/repair-pricing';
import { useRepairFlow } from '@/components/providers/RepairFlowProvider';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { Button } from '@/components/ui/Button';

export function PriceEstimator() {
  const [selectedBrand, setSelectedBrand] = useState<PhoneBrand | ''>('');
  const [selectedProblem, setSelectedProblem] = useState<RepairProblem | ''>('');
  const { selectRepairForBooking } = useRepairFlow();

  const estimate = useMemo(() => {
    if (!selectedBrand || !selectedProblem) return null;
    return getRepairEstimate(selectedBrand, selectedProblem);
  }, [selectedBrand, selectedProblem]);

  return (
    <section
      id="price-estimator"
      aria-labelledby="estimator-heading"
      className="border-b border-border/70 bg-bg py-16 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Sample Estimator"
          title="Estimate your repair cost & turnaround"
          description="Select a phone brand and repair problem to view an illustrative sample price range and estimated repair duration."
          titleId="estimator-heading"
        />

        <div
          data-reveal-block
          className="mt-10 grid gap-8 lg:grid-cols-12 lg:items-start"
        >
          {/* Selectors */}
          <div className="space-y-7 rounded-2xl border border-border bg-surface p-5 shadow-xs sm:p-7 lg:col-span-7">
            <fieldset>
              <legend className="font-heading text-sm font-semibold uppercase tracking-wider text-text">
                1. Phone brand
              </legend>
              <div className="mt-3 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
                {PHONE_BRANDS.map((brand) => {
                  const isChecked = selectedBrand === brand;
                  return (
                    <label
                      key={brand}
                      className={`flex min-h-11 cursor-pointer items-center justify-center rounded-xl border px-3 py-2 text-center text-sm font-medium transition-colors duration-150 focus-within:ring-2 focus-within:ring-accent ${
                        isChecked
                          ? 'border-accent bg-accent text-white font-semibold shadow-xs'
                          : 'border-border bg-surface-elevated text-text hover:border-accent/50 hover:bg-[#EFF6FF]'
                      }`}
                    >
                      <input
                        type="radio"
                        name="estimator-brand"
                        value={brand}
                        checked={isChecked}
                        onChange={() => setSelectedBrand(brand)}
                        className="sr-only"
                      />
                      <span>{brand}</span>
                    </label>
                  );
                })}
              </div>
            </fieldset>

            <fieldset>
              <legend className="font-heading text-sm font-semibold uppercase tracking-wider text-text">
                2. Repair problem
              </legend>
              <div className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
                {REPAIR_PROBLEMS.map((problem) => {
                  const isChecked = selectedProblem === problem;
                  return (
                    <label
                      key={problem}
                      className={`flex min-h-11 cursor-pointer items-center justify-center rounded-xl border px-3 py-2.5 text-center text-sm font-medium transition-colors duration-150 focus-within:ring-2 focus-within:ring-accent ${
                        isChecked
                          ? 'border-accent bg-accent text-white font-semibold shadow-xs'
                          : 'border-border bg-surface-elevated text-text hover:border-accent/50 hover:bg-[#EFF6FF]'
                      }`}
                    >
                      <input
                        type="radio"
                        name="estimator-problem"
                        value={problem}
                        checked={isChecked}
                        onChange={() => setSelectedProblem(problem)}
                        className="sr-only"
                      />
                      <span>{problem}</span>
                    </label>
                  );
                })}
              </div>
            </fieldset>
          </div>

          {/* Live Output Panel */}
          <div className="rounded-2xl border border-border-strong bg-surface p-6 shadow-sm sm:p-7 lg:col-span-5">
            <div className="flex items-center justify-between gap-3 border-b border-border pb-4">
              <div className="flex items-center gap-2.5">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-border bg-surface-elevated text-text">
                  <Calculator className="h-5 w-5 text-accent" aria-hidden="true" />
                </span>
                <div>
                  <h3 className="font-heading text-base font-semibold text-text">
                    Sample Estimate
                  </h3>
                  <p className="text-xs text-text-secondary">
                    Illustrative demonstration pricing
                  </p>
                </div>
              </div>
              <span className="rounded-full border border-border bg-surface-elevated px-2.5 py-1 text-[11px] font-medium text-text-secondary">
                Sample Only
              </span>
            </div>

            {estimate && selectedBrand && selectedProblem ? (
              <div className="mt-6 space-y-5" aria-live="polite">
                <div className="flex flex-wrap items-center gap-2 text-xs text-text-secondary">
                  <span className="rounded-md border border-border bg-surface-elevated px-2.5 py-1 font-medium text-text">
                    {selectedBrand}
                  </span>
                  <span aria-hidden="true">&middot;</span>
                  <span className="rounded-md border border-border bg-surface-elevated px-2.5 py-1 font-medium text-text">
                    {selectedProblem}
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-3.5">
                  <div className="rounded-xl border border-border bg-bg p-4">
                    <p className="flex items-center gap-1 text-xs font-medium text-text-secondary">
                      <IndianRupee className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
                      Sample Min Price
                    </p>
                    <p className="mt-1.5 font-heading text-2xl font-bold text-text">
                      {formatINR(estimate.minPrice)}
                    </p>
                  </div>

                  <div className="rounded-xl border border-border bg-bg p-4">
                    <p className="flex items-center gap-1 text-xs font-medium text-text-secondary">
                      <IndianRupee className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
                      Sample Max Price
                    </p>
                    <p className="mt-1.5 font-heading text-2xl font-bold text-text">
                      {formatINR(estimate.maxPrice)}
                    </p>
                  </div>
                </div>

                <div className="rounded-xl border border-border bg-bg p-4">
                  <div className="flex items-center gap-2 text-xs font-medium text-text-secondary">
                    <Clock className="h-4 w-4 text-accent" aria-hidden="true" />
                    <span>Estimated repair time</span>
                  </div>
                  <p className="mt-1.5 font-heading text-base font-semibold text-text">
                    {estimate.turnaround}
                  </p>
                  <p className="mt-1.5 text-xs leading-relaxed text-text-secondary">
                    {estimate.note}
                  </p>
                </div>

                <Button
                  type="button"
                  variant="primary"
                  size="lg"
                  className="w-full"
                  onClick={() =>
                    selectRepairForBooking(selectedProblem, selectedBrand)
                  }
                >
                  Book This Repair
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Button>
              </div>
            ) : (
              <div className="mt-6 rounded-xl border border-dashed border-border-strong bg-bg p-6 text-center">
                <p className="font-heading text-base font-semibold text-text">
                  {!selectedBrand && !selectedProblem
                    ? 'Select a phone brand and repair problem'
                    : !selectedBrand
                      ? 'Now select a phone brand'
                      : 'Now select a repair problem'}
                </p>
                <p className="mt-2 text-sm text-text-secondary">
                  Once both options are selected, your sample minimum/maximum
                  price range and turnaround estimate will appear here
                  immediately.
                </p>
              </div>
            )}

            <div className="mt-5 flex items-start gap-2.5 rounded-xl border border-border bg-bg p-3.5 text-xs leading-relaxed text-text-secondary">
              <Info
                className="mt-0.5 h-4 w-4 shrink-0 text-accent"
                aria-hidden="true"
              />
              <p>
                These are sample estimates for demonstration purposes. Actual
                pricing depends on device condition, parts availability, and
                technician diagnosis.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
