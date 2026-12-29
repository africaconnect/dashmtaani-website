import React, { useState } from 'react';
import { ArrowRight, CheckCircle2, Clock, MapPin, RefreshCw, ShieldCheck } from 'lucide-react';
import { AppWalkthrough } from '../components/AppWalkthrough';
import { PageRoute, SITE_CONFIG } from '../config/site';

interface HowItWorksPageProps {
  onNavigate: (route: PageRoute) => void;
  onOpenModal: (ctx: 'general' | 'google-play' | 'app-store' | 'customer' | 'runner') => void;
}

const CUSTOMER_JOURNEY = [
  {
    step: '01',
    title: 'Create an errand',
    text: 'Open DashMtaani, pick the errand type (documents, shopping, parcel, product pickup, or personal task), and enter pickup and drop-off locations with optional instructions.',
  },
  {
    step: '02',
    title: 'Get a price upfront',
    text: 'The platform calculates the walking route distance and displays your delivery charge in KES before you confirm your request.',
  },
  {
    step: '03',
    title: 'Get matched automatically',
    text: 'DashMtaani automatically matches your request with an available, verified runner nearby at your locked upfront KES fare.',
  },
  {
    step: '04',
    title: 'Pickup and delivery',
    text: 'The runner heads to the pickup point, verifies pickup through the app’s structured process, and completes the delivery or task at the destination.',
  },
  {
    step: '05',
    title: 'Completion and record',
    text: 'You receive completion confirmation and the platform keeps a digital transaction record for accountability and support.',
  },
];

const RUNNER_JOURNEY = [
  {
    step: '01',
    title: 'Register and submit documents',
    text: 'Create a runner account with your profile, preferred mode of movement, and required verification documents.',
  },
  {
    step: '02',
    title: 'Team review and approval',
    text: 'The DashMtaani operations team reviews your submission and approves your account before you can accept errands.',
  },
  {
    step: '03',
    title: 'Go online when available',
    text: 'Toggle yourself online during the hours that suit your schedule to become eligible for nearby errand offers.',
  },
  {
    step: '04',
    title: 'Receive an automatic offer',
    text: 'When a suitable errand is placed nearby, you receive the offer directly with an acceptance window of approximately 30 seconds.',
  },
  {
    step: '05',
    title: 'Complete, keep 85%, and settle easily',
    text: 'Verify pickup and drop-off in the app, earn directly from customers, keep 85% of every delivery fee, and settle your 15% platform fee easily via M-PESA.',
  },
];

export const HowItWorksPage: React.FC<HowItWorksPageProps> = ({
  onNavigate,
  onOpenModal,
}) => {
  const [journeyTab, setJourneyTab] = useState<'customer' | 'runner'>('customer');
  const activeSteps = journeyTab === 'customer' ? CUSTOMER_JOURNEY : RUNNER_JOURNEY;

  return (
    <div className="bg-[#070B12]">
      {/* Page Hero */}
      <section className="pt-14 pb-12 sm:pt-20 sm:pb-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="text-xs font-semibold tracking-wider text-[#10B948] uppercase mb-3">
              How DashMtaani Works
            </p>
            <h1 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight leading-tight">
              Simple for customers. Structured for runners.
            </h1>
            <p className="mt-4 text-base sm:text-lg text-slate-300 leading-relaxed">
              DashMtaani connects customers and verified local runners through upfront
              walking-distance KES pricing and automatic runner matching from start to
              completion.
            </p>
          </div>

          {/* Journey Toggle */}
          <div className="mt-10 inline-flex max-w-full p-1 rounded-xl bg-[#0E1522] border border-white/[0.08]">
            <button
              type="button"
              onClick={() => setJourneyTab('customer')}
              className={`px-4 sm:px-5 py-2.5 rounded-lg text-sm font-semibold transition-colors whitespace-nowrap min-h-[42px] ${
                journeyTab === 'customer'
                  ? 'bg-[#172338] text-white'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              For Customers
            </button>
            <button
              type="button"
              onClick={() => setJourneyTab('runner')}
              className={`px-4 sm:px-5 py-2.5 rounded-lg text-sm font-semibold transition-colors whitespace-nowrap min-h-[42px] ${
                journeyTab === 'runner'
                  ? 'bg-[#172338] text-white'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              For Runners
            </button>
          </div>

          {/* 5-Step Journey List */}
          <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
            {activeSteps.map((s) => (
              <div
                key={s.step}
                className="rounded-2xl bg-[#0E1522] border border-white/[0.08] p-5 flex flex-col justify-between"
              >
                <div>
                  <span className="font-mono text-xs font-semibold text-[#10B948] tabular-nums">
                    {s.step}
                  </span>
                  <h2 className="text-base font-bold text-white mt-2">{s.title}</h2>
                  <p className="text-sm text-slate-300 mt-2 leading-relaxed">{s.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Interactive 4-Step Visual Walkthrough with Screenshots & App Store Buttons */}
      <AppWalkthrough
        onStoreClick={(store) => onOpenModal(store)}
        heading="See the actual errand request flow"
        subheading="Every screen below shows how customers create an errand, check their walking-distance fare, and trigger automatic dispatch."
      />

      {/* Automatic Dispatch Deep Dive */}
      <section className="py-16 sm:py-20 border-t border-white/[0.07] bg-[#0A101B]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-5">
              <p className="text-xs font-semibold tracking-wider text-[#3B82F6] uppercase mb-2">
                Automatic Dispatch
              </p>
              <h2 className="text-3xl font-bold text-white tracking-tight">
                How automatic runner matching keeps errands fast and fair
              </h2>
              <p className="mt-3 text-base text-slate-300 leading-relaxed">
                Every request uses upfront walking-distance pricing and is automatically
                offered to an eligible nearby runner—giving customers predictability and
                runners fair, proximity-based access to work.
              </p>

              <div className="mt-6 flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => onNavigate('pricing')}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#10B948] hover:bg-[#19c953] text-[#070B12] text-sm font-semibold transition-colors min-h-[42px]"
                >
                  Explore pricing bands
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="p-6 rounded-2xl bg-[#0E1522] border border-white/[0.08]">
                <MapPin className="w-5 h-5 text-[#10B948] mb-3" />
                <h3 className="text-base font-semibold text-white">
                  Proximity &amp; availability
                </h3>
                <p className="text-sm text-slate-400 mt-1.5 leading-relaxed">
                  Errands are matched to eligible runners who are online and positioned to
                  complete the walking-distance task.
                </p>
              </div>
              <div className="p-6 rounded-2xl bg-[#0E1522] border border-white/[0.08]">
                <Clock className="w-5 h-5 text-[#3B82F6] mb-3" />
                <h3 className="text-base font-semibold text-white">
                  {SITE_CONFIG.acceptanceWindowSeconds}-second acceptance window
                </h3>
                <p className="text-sm text-slate-400 mt-1.5 leading-relaxed">
                  An offered runner has roughly 30 seconds to accept before the system
                  moves on automatically.
                </p>
              </div>
              <div className="p-6 rounded-2xl bg-[#0E1522] border border-white/[0.08]">
                <RefreshCw className="w-5 h-5 text-[#F59E0B] mb-3" />
                <h3 className="text-base font-semibold text-white">
                  Up to {SITE_CONFIG.dispatchMaxAttempts} cascade attempts
                </h3>
                <p className="text-sm text-slate-400 mt-1.5 leading-relaxed">
                  If an offer times out or is declined, DashMtaani reassigns automatically
                  up to three attempts before offering a one-tap retry.
                </p>
              </div>
              <div className="p-6 rounded-2xl bg-[#0E1522] border border-white/[0.08]">
                <ShieldCheck className="w-5 h-5 text-[#10B948] mb-3" />
                <h3 className="text-base font-semibold text-white">
                  In-app verification
                </h3>
                <p className="text-sm text-slate-400 mt-1.5 leading-relaxed">
                  Structured pickup and delivery confirmation gives both customers and
                  runners a clear record of every errand.
                </p>
              </div>
            </div>
          </div>

          <div className="mt-10 pt-8 border-t border-white/[0.08] flex items-start gap-3 text-sm text-slate-400 max-w-3xl">
            <CheckCircle2 className="w-5 h-5 text-[#10B948] shrink-0 mt-0.5" />
            <p>
              Behind the scenes, the DashMtaani operations team approves runners, monitors
              errand flows, oversees M-PESA commission settlements, and handles customer
              support and disputes.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};
