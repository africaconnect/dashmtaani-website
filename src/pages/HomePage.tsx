import React from 'react';
import {
  ArrowRight,
  Ban,
  Check,
  Clock,
  RefreshCw,
  ShieldCheck,
  Smartphone,
  Wallet,
} from 'lucide-react';
import { PageRoute, SITE_CONFIG } from '../config/site';
import { ERRAND_TYPES } from '../data/content';
import { AppStoreButtons } from '../components/AppStoreButtons';
import { AppWalkthrough } from '../components/AppWalkthrough';
import { PricingCalculator } from '../components/PricingCalculator';

interface HomePageProps {
  onNavigate: (route: PageRoute) => void;
  onOpenModal: (ctx: 'general' | 'google-play' | 'app-store' | 'customer' | 'runner') => void;
}

export const HomePage: React.FC<HomePageProps> = ({ onNavigate, onOpenModal }) => {
  return (
    <div className="bg-[#070B12]">
      {/* 1. HERO SECTION */}
      <section className="relative overflow-hidden pt-12 pb-16 sm:pt-16 sm:pb-22 lg:pt-20 lg:pb-24">
        {/* Subtle atmospheric radial glow (restraint, no neon slop) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-32 right-0 w-[620px] h-[620px] rounded-full bg-[#3B82F6]/[0.08] blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-40 -left-32 w-[480px] h-[480px] rounded-full bg-[#10B948]/[0.07] blur-3xl"
        />

        <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
            {/* Hero Left: Messaging & Actions */}
            <div className="lg:col-span-7 space-y-6">
              <p className="text-sm font-medium text-slate-300">
                <span className="text-[#10B948] font-semibold">DashMtaani</span>
                <span className="mx-2 text-slate-600" aria-hidden="true">·</span>
                <span>Nairobi, Kenya</span>
                <span className="mx-2 text-slate-600" aria-hidden="true">·</span>
                <span>Launching Soon</span>
              </p>

              <h1 className="text-[clamp(2.15rem,6vw,3.95rem)] font-extrabold text-white tracking-tight leading-[1.08]">
                Your errands.
                <br />
                Our runners.
              </h1>

              <p className="text-lg sm:text-xl font-medium text-slate-200 max-w-xl leading-snug">
                Your day is busy. Let us handle the errands right around your corner.
              </p>

              <p className="text-base text-slate-400 max-w-xl leading-relaxed">
                From document drop-offs and shop pickups to forgotten items and everyday
                local tasks, DashMtaani connects customers with verified nearby runners
                using transparent walking-distance pricing and automatic dispatch.
              </p>

              {/* Primary & Secondary CTAs */}
              <div className="flex flex-wrap items-center gap-3.5 pt-2">
                <button
                  type="button"
                  onClick={() => onOpenModal('customer')}
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[#10B948] hover:bg-[#19c953] text-[#070B12] text-sm sm:text-base font-bold transition-colors duration-150 whitespace-nowrap min-h-[48px]"
                >
                  Get an Errand Done
                  <ArrowRight className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('runners')}
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-transparent border border-white/20 hover:border-white/40 hover:bg-white/[0.05] text-white text-sm sm:text-base font-semibold transition-colors duration-150 whitespace-nowrap min-h-[48px]"
                >
                  Become a Runner
                </button>
              </div>

              {/* App Store & Google Play Buttons with Dark Runner App Icon */}
              <div className="pt-5 border-t border-white/[0.08]">
                <p className="text-xs font-medium text-slate-400 mb-3">
                  Download links for Google Play &amp; App Store · Connect live after launch
                </p>
                <AppStoreButtons
                  onStoreClick={(store) => onOpenModal(store)}
                  showAppIcon
                  variant="dark"
                />
              </div>
            </div>

            {/* Hero Right: Visual showcase pairing DashMtaani dark emblem + real app screen */}
            <div className="lg:col-span-5 flex flex-col items-center lg:items-end">
              <div className="relative w-full max-w-[380px]">
                <div className="rounded-3xl bg-[#0E1522] border border-white/12 p-4 shadow-2xl">
                  {/* Top identity bar inside showcase */}
                  <div className="flex items-center justify-between gap-3 pb-3 mb-3 border-b border-white/[0.08]">
                    <div className="flex items-center gap-2.5">
                      <div className="w-9 h-9 rounded-lg overflow-hidden bg-[#070B12] border border-white/10 shrink-0">
                        <img
                          src={SITE_CONFIG.assets.logoIconDark}
                          alt="DashMtaani runner mark"
                          referrerPolicy="no-referrer"
                          className="w-full h-full object-cover scale-110"
                        />
                      </div>
                      <div className="leading-tight">
                        <p className="text-sm font-bold text-white">DashMtaani App</p>
                        <p className="text-xs text-slate-400">Upfront walking route</p>
                      </div>
                    </div>
                    <span className="font-mono text-xs font-semibold text-[#10B948] tabular-nums">
                      KES 100
                    </span>
                  </div>

                  {/* Real Step 3 screenshot preview */}
                  <div className="overflow-hidden rounded-2xl bg-white border border-white/10 aspect-[3/4]">
                    <img
                      src={SITE_CONFIG.assets.step3PriceConfirm}
                      alt="DashMtaani app preview showing 0.64 km walking route, 9 min on foot, and KES 100 locked delivery charge"
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover object-top"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Grounded 4-column summary strip directly below hero split */}
          <div className="mt-14 pt-8 border-t border-white/[0.08] grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
            <div>
              <p className="font-mono text-2xl font-bold text-white tabular-nums">5 km</p>
              <p className="text-sm text-slate-400 mt-1">Intended max walking distance</p>
            </div>
            <div>
              <p className="font-mono text-2xl font-bold text-white tabular-nums">KES 100</p>
              <p className="text-sm text-slate-400 mt-1">Starting working band (0–1 km)</p>
            </div>
            <div>
              <p className="font-mono text-2xl font-bold text-white tabular-nums">~30 sec</p>
              <p className="text-sm text-slate-400 mt-1">Runner offer window per attempt</p>
            </div>
            <div>
              <p className="font-mono text-2xl font-bold text-[#10B948] tabular-nums">85%</p>
              <p className="text-sm text-slate-400 mt-1">Of every delivery fee kept by runners</p>
            </div>
          </div>
        </div>
      </section>

      {/* 2. INTERACTIVE 4-STEP APP WALKTHROUGH (All 4 screenshots + download icons) */}
      <AppWalkthrough onStoreClick={(store) => onOpenModal(store)} />

      {/* 3. ERRAND TYPES (Asymmetric Grid, Editorial Numbering) */}
      <section className="py-16 sm:py-22 border-t border-white/[0.07]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold tracking-wider text-[#3B82F6] uppercase mb-2">
                Everyday Local Tasks
              </p>
              <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight">
                What you can get done without leaving your spot
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('how-it-works')}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#10B948] hover:text-[#19c953] transition-colors whitespace-nowrap shrink-0"
            >
              See customer &amp; runner journeys
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {ERRAND_TYPES.map((item, idx) => (
              <div
                key={item.id}
                className="rounded-2xl bg-[#0E1522] border border-white/[0.08] p-6 flex flex-col justify-between hover:border-white/20 transition-colors"
              >
                <div>
                  <p className="text-xs font-medium text-slate-400 mb-3 tabular-nums">
                    0{idx + 1}. {item.audience}
                  </p>
                  <h3 className="text-lg font-bold text-white">{item.title}</h3>
                  <p className="text-sm text-slate-300 mt-2 leading-relaxed">
                    {item.description}
                  </p>
                </div>
                <p className="mt-5 pt-3 border-t border-white/[0.07] text-xs text-slate-400">
                  {item.example}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. PRICING PREVIEW & LIVE WALKING-DISTANCE CALCULATOR */}
      <section className="py-16 sm:py-22 border-t border-white/[0.07] bg-[#0A101B]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold tracking-wider text-[#10B948] uppercase mb-2">
                Transparent Pricing
              </p>
              <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight">
                Know the walking-distance charge before you confirm
              </h2>
              <p className="mt-3 text-base text-slate-300 leading-relaxed">
                Upfront prices calculated in KES from real walking route distance bands
                up to 5 km, locked before automatic runner matching begins.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('pricing')}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#3B82F6] hover:text-blue-400 transition-colors whitespace-nowrap shrink-0"
            >
              Full pricing details
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <PricingCalculator
            compact
            onCtaClick={() => onOpenModal('customer')}
          />
        </div>
      </section>

      {/* 5. BECOME A RUNNER & AUTOMATIC DISPATCH */}
      <section className="py-16 sm:py-22 border-t border-white/[0.07]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Left: Runner Opportunity */}
            <div className="lg:col-span-7 flex flex-col justify-between space-y-8">
              <div>
                <p className="text-xs font-semibold tracking-wider text-[#F59E0B] uppercase mb-2">
                  Earn Locally
                </p>
                <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight">
                  Turn nearby walking errands into flexible income
                </h2>
                <p className="mt-3 text-base text-slate-300 leading-relaxed max-w-xl">
                  DashMtaani runners are verified independent local service providers.
                  Submit your details, get approved, go online when available, and receive
                  automatically dispatched errands without competing in price wars.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div className="p-5 rounded-xl bg-[#0E1522] border border-white/[0.08]">
                  <Clock className="w-5 h-5 text-[#3B82F6] mb-3" />
                  <h3 className="text-sm font-semibold text-white">
                    ~30-second offer window
                  </h3>
                  <p className="text-sm text-slate-400 mt-1.5 leading-relaxed">
                    Offers go directly to an eligible available runner. If declined or
                    missed, the system automatically checks the next runner.
                  </p>
                </div>
                <div className="p-5 rounded-xl bg-[#0E1522] border border-white/[0.08]">
                  <RefreshCw className="w-5 h-5 text-[#10B948] mb-3" />
                  <h3 className="text-sm font-semibold text-white">
                    Up to 3 automatic attempts
                  </h3>
                  <p className="text-sm text-slate-400 mt-1.5 leading-relaxed">
                    Structured automatic matching checks up to three eligible nearby
                    runners so assignments stay fast, fair, and proximity-based.
                  </p>
                </div>
                <div className="p-5 rounded-xl bg-[#0E1522] border border-white/[0.08]">
                  <Wallet className="w-5 h-5 text-[#F59E0B] mb-3" />
                  <h3 className="text-sm font-semibold text-white">
                    Keep 85% of every delivery fee
                  </h3>
                  <p className="text-sm text-slate-400 mt-1.5 leading-relaxed">
                    Earn directly from customers and settle your 15% platform fee easily
                    via M-PESA.
                  </p>
                </div>
                <div className="p-5 rounded-xl bg-[#0E1522] border border-white/[0.08]">
                  <ShieldCheck className="w-5 h-5 text-[#10B948] mb-3" />
                  <h3 className="text-sm font-semibold text-white">
                    Verified &amp; accountable
                  </h3>
                  <p className="text-sm text-slate-400 mt-1.5 leading-relaxed">
                    Every runner is reviewed before approval, with digital pickup and
                    delivery verification on every task.
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-3.5">
                <button
                  type="button"
                  onClick={() => onOpenModal('runner')}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#10B948] hover:bg-[#19c953] text-[#070B12] text-sm font-bold transition-colors min-h-[44px] whitespace-nowrap"
                >
                  Apply to Become a Runner
                  <ArrowRight className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('runners')}
                  className="px-5 py-3 rounded-xl border border-white/15 hover:bg-white/[0.05] text-white text-sm font-semibold transition-colors min-h-[44px] whitespace-nowrap"
                >
                  Learn how earnings work
                </button>
              </div>
            </div>

            {/* Right: Clear positioning card */}
            <div className="lg:col-span-5 rounded-2xl bg-[#0E1522] border border-white/10 p-6 sm:p-8 space-y-5">
              <div>
                <h3 className="text-lg font-bold text-white">
                  What DashMtaani is — and is not
                </h3>
                <p className="text-sm text-slate-400 mt-1.5 leading-relaxed">
                  Built specifically as an automatic-matching local errands network with
                  clear upfront pricing.
                </p>
              </div>

              <ul className="space-y-3 text-sm text-slate-300 pt-4 border-t border-white/[0.08]">
                <li className="flex items-start gap-2.5">
                  <Ban className="w-4 h-4 text-[#F59E0B] shrink-0 mt-0.5" />
                  <span>Not a ride-hailing app or restaurant-only food service</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Check className="w-4 h-4 text-[#10B948] shrink-0 mt-0.5" />
                  <span>Automatic runner matching based on proximity and availability</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Check className="w-4 h-4 text-[#10B948] shrink-0 mt-0.5" />
                  <span>Upfront walking-distance fares in KES up to 5 km</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* 6. BOTTOM CONVERSION BANNER WITH WORDMARK LOGO */}
      <section className="py-16 sm:py-20 border-t border-white/[0.07] bg-[#0A101B]">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="mx-auto mb-5 h-14 sm:h-16 w-[238px] sm:w-[264px] overflow-hidden flex items-center justify-center">
            <img
              src={SITE_CONFIG.assets.logoWordmarkDark}
              alt="DashMtaani — Local errands. Delivered."
              referrerPolicy="no-referrer"
              className="h-[132px] sm:h-[146px] w-auto max-w-none object-contain mix-blend-lighten select-none"
            />
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight max-w-2xl mx-auto">
            Get things done. Right around your corner.
          </h2>
          <p className="mt-4 text-base text-slate-300 max-w-xl mx-auto leading-relaxed">
            Built for Nairobi’s busy professionals, small businesses, everyday consumers,
            and local runners. Join early access or save the download links for launch day.
          </p>

          <div className="mt-8 flex flex-col items-center gap-5">
            <AppStoreButtons
              onStoreClick={(store) => onOpenModal(store)}
              showAppIcon
              className="justify-center"
            />
            <div className="flex flex-wrap items-center justify-center gap-6 text-sm text-slate-400">
              <span className="inline-flex items-center gap-1.5">
                <Smartphone className="w-4 h-4 text-[#3B82F6]" />
                Android &amp; iPhone coming soon
              </span>
              <button
                type="button"
                onClick={() => onNavigate('faqs')}
                className="text-slate-300 hover:text-white underline underline-offset-4 transition-colors"
              >
                Read common questions
              </button>
              <button
                type="button"
                onClick={() => onNavigate('contact')}
                className="text-slate-300 hover:text-white underline underline-offset-4 transition-colors"
              >
                Contact our team
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
