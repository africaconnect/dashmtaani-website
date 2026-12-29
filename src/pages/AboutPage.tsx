import React from 'react';
import { ArrowRight, Ban, CheckCircle2 } from 'lucide-react';
import { PageRoute } from '../config/site';
import { AppStoreButtons } from '../components/AppStoreButtons';

interface AboutPageProps {
  onNavigate: (route: PageRoute) => void;
  onOpenModal: (ctx: 'general' | 'google-play' | 'app-store' | 'customer' | 'runner') => void;
}

const DIFFERENTIATORS = [
  {
    title: '01. Hyperlocal convenience',
    body: 'Focused on practical errands within a 5 km walking radius so everyday tasks across Nairobi neighbourhoods are easier and quicker to handle.',
  },
  {
    title: '02. On-demand, not scheduled courier queues',
    body: 'Request an errand when you actually need it instead of waiting for traditional depot pickup windows.',
  },
  {
    title: '03. Transparent walking-distance pricing',
    body: 'Customers see the walking distance and KES delivery charge upfront before confirming — zero price guesswork.',
  },
  {
    title: '04. Community-powered earning',
    body: 'Creates structured local income opportunities for verified independent runners while helping residents and small businesses stay productive.',
  },
  {
    title: '05. Structured accountability',
    body: 'Runner verification, automatic dispatch, pickup and delivery confirmation, and digital records support trust for both sides.',
  },
];

export const AboutPage: React.FC<AboutPageProps> = ({ onNavigate, onOpenModal }) => {
  return (
    <div className="bg-[#070B12] py-14 sm:py-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        {/* Intro */}
        <div className="max-w-3xl space-y-5">
          <p className="text-xs font-semibold tracking-wider text-[#10B948] uppercase">
            About DashMtaani
          </p>
          <h1 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight leading-tight">
            Building the everyday errands network for urban Kenya
          </h1>
          <p className="text-base sm:text-lg text-slate-300 leading-relaxed">
            Every day in Nairobi, thousands of people need small tasks handled without
            leaving work, home, or their shop — while thousands of others want flexible,
            practical ways to earn locally. DashMtaani brings those two groups together
            through technology.
          </p>
          <p className="text-base text-slate-400 leading-relaxed">
            Our long-term vision is to grow a dependable hyperlocal errands network
            starting in Nairobi and expanding carefully into more Kenyan towns as runner
            availability and demand grow together.
          </p>
        </div>

        {/* What makes DashMtaani different */}
        <section className="pt-14 border-t border-white/[0.08]">
          <h2 className="text-2xl sm:text-3xl font-bold text-white mb-8">
            What makes DashMtaani different
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {DIFFERENTIATORS.map((d) => (
              <div
                key={d.title}
                className="rounded-2xl bg-[#0E1522] border border-white/[0.08] p-6"
              >
                <h3 className="text-base font-bold text-white">{d.title}</h3>
                <p className="text-sm text-slate-300 mt-2 leading-relaxed">{d.body}</p>
              </div>
            ))}
          </div>
        </section>

        {/* What DashMtaani is NOT */}
        <section className="pt-14 border-t border-white/[0.08] grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-5">
            <h2 className="text-2xl sm:text-3xl font-bold text-white">
              Clear about what we are — and are not
            </h2>
            <p className="mt-3 text-sm text-slate-300 leading-relaxed">
              DashMtaani is built specifically as an automatic-dispatch local errands
              platform, not a recycled courier or ride-hailing template.
            </p>
          </div>
          <div className="lg:col-span-7 rounded-2xl bg-[#0E1522] border border-white/10 p-6 sm:p-8 space-y-4">
            <ul className="space-y-3 text-sm text-slate-300">
              {[
                'Not a traditional depot-based parcel courier company',
                'Not a food delivery app limited to restaurants',
                'Not a passenger ride-hailing service',
                'Not a directory for calling random unverified riders',
              ].map((line) => (
                <li key={line} className="flex items-start gap-2.5">
                  <Ban className="w-4 h-4 text-[#F59E0B] shrink-0 mt-0.5" />
                  <span>{line}</span>
                </li>
              ))}
            </ul>
            <div className="pt-4 mt-4 border-t border-white/[0.08] flex items-start gap-2.5 text-sm text-white font-medium">
              <CheckCircle2 className="w-4 h-4 text-[#10B948] shrink-0 mt-0.5" />
              <span>
                An on-demand local errands platform powered by automatic runner matching,
                upfront walking-distance KES pricing, and digital pickup/delivery verification.
              </span>
            </div>
          </div>
        </section>

        {/* Call to action */}
        <section className="rounded-2xl bg-[#0E1522] border border-white/10 p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div>
            <h2 className="text-xl sm:text-2xl font-bold text-white">
              Be part of DashMtaani from launch day
            </h2>
            <p className="text-sm text-slate-300 mt-1.5">
              Join as an early customer, small business partner, or verified runner.
            </p>
            <div className="mt-4 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => onNavigate('runners')}
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#10B948] hover:text-[#19c953]"
              >
                Explore runner onboarding
                <ArrowRight className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => onNavigate('contact')}
                className="text-sm font-semibold text-[#3B82F6] hover:text-blue-400"
              >
                Contact the team
              </button>
            </div>
          </div>
          <AppStoreButtons
            onStoreClick={(store) => onOpenModal(store)}
            showAppIcon
          />
        </section>
      </div>
    </div>
  );
};
