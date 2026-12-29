import React from 'react';
import { LegalTab } from '../config/site';
import { LEGAL_SECTIONS } from '../data/content';

interface LegalPageProps {
  activeTab: LegalTab;
  onSelectTab: (tab: LegalTab) => void;
}

const TABS: { key: LegalTab; label: string }[] = [
  { key: 'terms', label: 'Terms of Service' },
  { key: 'privacy', label: 'Privacy Policy' },
  { key: 'runner-terms', label: 'Runner Terms' },
  { key: 'cancellation', label: 'Cancellation Policy' },
];

export const LegalPage: React.FC<LegalPageProps> = ({ activeTab, onSelectTab }) => {
  const section = LEGAL_SECTIONS[activeTab];

  return (
    <div className="bg-[#070B12] py-14 sm:py-20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <p className="text-xs font-semibold tracking-wider text-[#3B82F6] uppercase mb-3">
          Legal &amp; Policies
        </p>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight mb-6">
          DashMtaani platform policies
        </h1>

        {/* Tab Selector */}
        <div className="grid grid-cols-2 sm:flex sm:flex-wrap gap-2 mb-8">
          {TABS.map((tab) => {
            const isActive = tab.key === activeTab;
            return (
              <button
                key={tab.key}
                type="button"
                onClick={() => onSelectTab(tab.key)}
                className={`px-2.5 sm:px-4 py-2.5 rounded-lg text-xs sm:text-sm font-semibold border transition-colors text-center min-h-[44px] ${
                  isActive
                    ? 'bg-[#172338] border-[#10B948]/60 text-white'
                    : 'bg-[#0E1522] border-white/[0.08] text-slate-400 hover:text-white'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        <article className="rounded-2xl bg-[#0E1522] border border-white/10 p-6 sm:p-10 space-y-5">
          <div className="pb-4 border-b border-white/[0.08]">
            <h2 className="text-xl sm:text-2xl font-bold text-white">{section.title}</h2>
            <p className="text-xs text-slate-400 mt-1">{section.updated}</p>
          </div>
          {section.paragraphs.map((p, idx) => (
            <p key={idx} className="text-sm sm:text-base text-slate-300 leading-relaxed">
              {p}
            </p>
          ))}
        </article>
      </div>
    </div>
  );
};
