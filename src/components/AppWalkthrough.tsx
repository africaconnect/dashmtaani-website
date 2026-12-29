import React, { useState } from 'react';
import { ArrowRight, CheckCircle2, Maximize2 } from 'lucide-react';
import { REQUEST_STEPS } from '../data/content';
import { AppStoreButtons } from './AppStoreButtons';
import { ImageLightbox } from './ImageLightbox';
import { SITE_CONFIG } from '../config/site';

interface AppWalkthroughProps {
  onStoreClick: (store: 'google-play' | 'app-store') => void;
  heading?: string;
  subheading?: string;
}

export const AppWalkthrough: React.FC<AppWalkthroughProps> = ({
  onStoreClick,
  heading = 'How to request an errand in the app',
  subheading = 'Follow four real screens from the DashMtaani app — from tapping "Post a new errand" to automatic runner dispatch.',
}) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);

  const activeStep = REQUEST_STEPS[activeIndex];

  return (
    <section className="py-16 sm:py-22 border-t border-white/[0.07]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-2xl mb-10">
          <p className="text-xs font-semibold tracking-wider text-[#10B948] uppercase mb-2">
            Step-by-Step App Guide
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight leading-tight">
            {heading}
          </h2>
          <p className="mt-3 text-base text-slate-300 leading-relaxed">{subheading}</p>
        </div>

        {/* Interactive Step Tabs */}
        <div
          className="grid grid-cols-2 sm:grid-cols-4 gap-2 p-1.5 rounded-xl bg-[#0E1522] border border-white/[0.08] mb-8"
          role="tablist"
          aria-label="Errand request steps"
        >
          {REQUEST_STEPS.map((step, index) => {
            const isActive = index === activeIndex;
            return (
              <button
                key={step.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveIndex(index)}
                className={`flex flex-col items-start text-left px-3.5 py-2.5 rounded-lg transition-colors duration-150 min-h-[48px] ${
                  isActive
                    ? 'bg-[#172338] text-white border border-white/12'
                    : 'text-slate-400 hover:text-white hover:bg-white/[0.04] border border-transparent'
                }`}
              >
                <span
                  className={`text-xs font-semibold ${
                    isActive ? 'text-[#10B948]' : 'text-slate-400'
                  }`}
                >
                  {step.label}
                </span>
                <span className="text-xs sm:text-sm font-medium mt-0.5 truncate w-full">
                  {step.id === 1 && 'Post errand'}
                  {step.id === 2 && 'Pick route'}
                  {step.id === 3 && 'See price'}
                  {step.id === 4 && 'Match runner'}
                </span>
              </button>
            );
          })}
        </div>

        {/* Main Split Showcase */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Left: Step Description & Callouts */}
          <div className="lg:col-span-6 space-y-6 order-2 lg:order-1">
            <div>
              <p className="text-xs font-medium text-slate-400 mb-2">
                {activeStep.label} of 4 · Actual DashMtaani screen preview
              </p>
              <h3 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
                {activeStep.title}
              </h3>
              <p className="mt-3 text-base text-slate-300 leading-relaxed">
                {activeStep.summary}
              </p>
            </div>

            <div className="divide-y divide-white/[0.08] border-y border-white/[0.08]">
              {activeStep.callouts.map((c) => (
                <div key={c.marker} className="py-4 flex items-start gap-4">
                  <span className="shrink-0 w-11 h-7 rounded-md bg-[#F59E0B]/15 text-[#F59E0B] font-mono text-xs font-semibold flex items-center justify-center">
                    {c.marker}
                  </span>
                  <div>
                    <h4 className="text-sm font-semibold text-white">{c.heading}</h4>
                    <p className="text-sm text-slate-300 mt-1 leading-relaxed">
                      {c.detail}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* Step 5 summary note right after Step 4 */}
            {activeStep.id === 4 && (
              <div className="flex items-start gap-3 p-4 rounded-xl bg-[#10B948]/10 border border-[#10B948]/25">
                <CheckCircle2 className="w-5 h-5 text-[#10B948] shrink-0 mt-0.5" />
                <div>
                  <p className="text-sm font-semibold text-white">
                    Step 5 — Pickup verification &amp; completion
                  </p>
                  <p className="text-sm text-slate-300 mt-0.5 leading-relaxed">
                    Once matched, the runner verifies pickup inside the app, completes
                    delivery, and you receive confirmation with a permanent transaction
                    record.
                  </p>
                </div>
              </div>
            )}

            {/* Next / Prev controls */}
            <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() =>
                    setActiveIndex((prev) =>
                      prev === 0 ? REQUEST_STEPS.length - 1 : prev - 1
                    )
                  }
                  className="px-4 py-2 rounded-lg text-sm font-medium text-slate-200 border border-white/15 hover:bg-white/[0.06] transition-colors min-h-[40px] whitespace-nowrap"
                >
                  Previous
                </button>
                <button
                  type="button"
                  onClick={() =>
                    setActiveIndex((prev) => (prev + 1) % REQUEST_STEPS.length)
                  }
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-semibold text-[#070B12] bg-[#10B948] hover:bg-[#19c953] transition-colors min-h-[40px] whitespace-nowrap"
                >
                  {activeIndex === REQUEST_STEPS.length - 1 ? 'Start over' : 'Next step'}
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>

          {/* Right: Crisp Phone Screenshot Preview */}
          <div className="lg:col-span-6 order-1 lg:order-2 flex justify-center">
            <div className="relative w-full max-w-[360px]">
              <button
                type="button"
                onClick={() => setLightboxOpen(true)}
                className="group block w-full rounded-[26px] p-2.5 bg-[#0E1522] border border-white/14 shadow-2xl hover:border-[#10B948]/50 transition-colors focus-visible:outline-2 focus-visible:outline-[#3B82F6]"
                aria-label={`Expand ${activeStep.label} screenshot`}
              >
                <div className="overflow-hidden rounded-[18px] bg-white aspect-[3/4]">
                  {activeStep.image && (
                    <img
                      src={activeStep.image}
                      alt={activeStep.imageAlt || activeStep.title}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover object-top"
                    />
                  )}
                </div>
                <div className="mt-2.5 px-1 flex items-center justify-between text-xs text-slate-300">
                  <span className="font-medium">
                    {activeStep.label} · {activeStep.id === 1 ? 'Dashboard' : activeStep.id === 2 ? 'Route & Type' : activeStep.id === 3 ? 'Locked Fare' : 'Auto Dispatch'}
                  </span>
                  <span className="inline-flex items-center gap-1 text-[#10B948] group-hover:underline">
                    <Maximize2 className="w-3.5 h-3.5" />
                    Tap to enlarge
                  </span>
                </div>
              </button>
            </div>
          </div>
        </div>

        {/* All 4 Screenshots Quick Strip */}
        <div className="mt-10 grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4">
          {REQUEST_STEPS.map((step, index) => {
            const isSelected = index === activeIndex;
            return (
              <button
                key={step.id}
                type="button"
                onClick={() => setActiveIndex(index)}
                className={`group text-left rounded-xl p-2 bg-[#0E1522] border transition-colors ${
                  isSelected
                    ? 'border-[#10B948]'
                    : 'border-white/[0.08] hover:border-white/25'
                }`}
              >
                <div className="overflow-hidden rounded-lg bg-white aspect-[3/4] mb-2">
                  {step.image && (
                    <img
                      src={step.image}
                      alt={step.imageAlt || step.label}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover object-top group-hover:scale-[1.02] transition-transform duration-150"
                    />
                  )}
                </div>
                <p
                  className={`text-xs font-semibold ${
                    isSelected ? 'text-[#10B948]' : 'text-slate-300'
                  }`}
                >
                  {step.label}
                </p>
                <p className="text-xs text-slate-400 truncate mt-0.5">
                  {step.id === 1 && 'Post a new errand'}
                  {step.id === 2 && 'Select type & route'}
                  {step.id === 3 && 'Confirm walking fare'}
                  {step.id === 4 && 'Finding a runner'}
                </p>
              </button>
            );
          })}
        </div>

        {/* Dedicated App Store & Play Store Download Strip directly below the 4 steps */}
        <div className="mt-10 rounded-2xl bg-[#0E1522] border border-white/12 p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="flex items-start sm:items-center gap-4">
            <div className="w-14 h-14 rounded-2xl overflow-hidden bg-white border border-white/10 shrink-0 shadow-sm">
              <img
                src={SITE_CONFIG.assets.logoIconLight}
                alt="DashMtaani mobile app icon"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover scale-110"
              />
            </div>
            <div>
              <h3 className="text-lg sm:text-xl font-bold text-white">
                Ready to request your first errand?
              </h3>
              <p className="text-sm text-slate-300 mt-1 max-w-xl">
                Get DashMtaani on Android or iPhone as soon as we launch. Store links
                will be connected directly to Google Play and the App Store right here.
              </p>
            </div>
          </div>

          <AppStoreButtons onStoreClick={onStoreClick} className="shrink-0" />
        </div>
      </div>

      <ImageLightbox
        imageSrc={lightboxOpen ? activeStep.image || null : null}
        imageAlt={activeStep.imageAlt || activeStep.title}
        caption={`${activeStep.label}: ${activeStep.title}`}
        onClose={() => setLightboxOpen(false)}
      />
    </section>
  );
};
