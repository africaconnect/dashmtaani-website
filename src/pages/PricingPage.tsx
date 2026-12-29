import React from 'react';
import { AlertCircle, ArrowRight, Check, MapPin } from 'lucide-react';
import { PricingCalculator } from '../components/PricingCalculator';
import { AppStoreButtons } from '../components/AppStoreButtons';
import { PageRoute, SITE_CONFIG } from '../config/site';

interface PricingPageProps {
  onNavigate: (route: PageRoute) => void;
  onOpenModal: (ctx: 'general' | 'google-play' | 'app-store' | 'customer' | 'runner') => void;
}

export const PricingPage: React.FC<PricingPageProps> = ({
  onNavigate,
  onOpenModal,
}) => {
  return (
    <div className="bg-[#070B12]">
      <section className="pt-14 pb-16 sm:pt-20 sm:pb-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-12">
            <p className="text-xs font-semibold tracking-wider text-[#10B948] uppercase mb-3">
              Delivery Pricing
            </p>
            <h1 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight leading-tight">
              Transparent pricing based on real walking distance
            </h1>
            <p className="mt-4 text-base sm:text-lg text-slate-300 leading-relaxed">
              Instead of flat charges or guesswork by estate name, DashMtaani calculates
              the walking route between your pickup and drop-off points and shows your
              price before you confirm.
            </p>
          </div>

          <PricingCalculator onCtaClick={() => onOpenModal('customer')} />

          {/* Pre-Launch Transparency Notice */}
          <div className="mt-8 rounded-2xl bg-[#F59E0B]/[0.08] border border-[#F59E0B]/25 p-5 sm:p-6 flex items-start gap-3.5">
            <AlertCircle className="w-5 h-5 text-[#F59E0B] shrink-0 mt-0.5" />
            <div className="text-sm text-slate-200 leading-relaxed">
              <p className="font-semibold text-white">Pre-launch pricing note</p>
              <p className="mt-1 text-slate-300">
                The 0–2.5 km bands shown above reflect DashMtaani’s current working
                pricing design from the app, not a final published public tariff. Complete
                rates covering up to the intended 5 km maximum distance will be confirmed
                before public launch. Inside the live app, the locked price displayed
                before posting always applies.
              </p>
            </div>
          </div>

          {/* 3-Column Pricing Principles */}
          <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="rounded-2xl bg-[#0E1522] border border-white/[0.08] p-6">
              <MapPin className="w-5 h-5 text-[#10B948] mb-3" />
              <h2 className="text-lg font-bold text-white">5 km hyperlocal focus</h2>
              <p className="text-sm text-slate-300 mt-2 leading-relaxed">
                Errands are intentionally capped at a maximum intended walking distance of
                5 km to keep tasks practical, affordable, and suited for local runners.
              </p>
            </div>
            <div className="rounded-2xl bg-[#0E1522] border border-white/[0.08] p-6">
              <Check className="w-5 h-5 text-[#3B82F6] mb-3" />
              <h2 className="text-lg font-bold text-white">Upfront fixed KES fares</h2>
              <p className="text-sm text-slate-300 mt-2 leading-relaxed">
                Walking-distance bands give both customers and runners clear, predictable
                pricing before automatic runner matching begins.
              </p>
            </div>
            <div className="rounded-2xl bg-[#0E1522] border border-white/[0.08] p-6">
              <Check className="w-5 h-5 text-[#F59E0B] mb-3" />
              <h2 className="text-lg font-bold text-white">
                How the platform sustains itself
              </h2>
              <p className="text-sm text-slate-300 mt-2 leading-relaxed">
                Runners keep 85% of every delivery fee—earning directly from customers
                and settling a simple {SITE_CONFIG.runnerCommissionPercent}% platform fee
                via M-PESA. Customers only pay the displayed errand charge.
              </p>
            </div>
          </div>

          {/* Store Callout */}
          <div className="mt-14 rounded-2xl bg-[#0E1522] border border-white/10 p-7 sm:p-9 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div>
              <h2 className="text-xl sm:text-2xl font-bold text-white">
                Want to know when live pricing opens in Nairobi?
              </h2>
              <p className="text-sm text-slate-300 mt-1.5 max-w-xl">
                Download links for Google Play and the App Store are ready to connect on
                launch day. Join early access or explore runner earnings.
              </p>
              <button
                type="button"
                onClick={() => onNavigate('runners')}
                className="mt-3 inline-flex items-center gap-1.5 text-sm font-semibold text-[#10B948] hover:text-[#19c953]"
              >
                See how runners keep 85% of every delivery fee
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
            <AppStoreButtons
              onStoreClick={(store) => onOpenModal(store)}
              showAppIcon
              className="shrink-0"
            />
          </div>
        </div>
      </section>
    </div>
  );
};
