import React, { useMemo, useState } from 'react';
import { ChevronDown, Search } from 'lucide-react';
import { FAQ_ITEMS, FaqCategory } from '../data/content';
import { PageRoute } from '../config/site';

interface FaqsPageProps {
  onNavigate: (route: PageRoute) => void;
}

const CATEGORIES: ('All' | FaqCategory)[] = [
  'All',
  'Customers',
  'Pricing & Payments',
  'Runners',
  'Safety & Support',
];

export const FaqsPage: React.FC<FaqsPageProps> = ({ onNavigate }) => {
  const [selectedCategory, setSelectedCategory] = useState<'All' | FaqCategory>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [openId, setOpenId] = useState<string | null>(FAQ_ITEMS[0]?.id || null);

  const filteredFaqs = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return FAQ_ITEMS.filter((item) => {
      const matchCat =
        selectedCategory === 'All' || item.category === selectedCategory;
      const matchSearch =
        !q ||
        item.question.toLowerCase().includes(q) ||
        item.answer.toLowerCase().includes(q);
      return matchCat && matchSearch;
    });
  }, [selectedCategory, searchQuery]);

  return (
    <div className="bg-[#070B12] py-14 sm:py-20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-10">
          <p className="text-xs font-semibold tracking-wider text-[#10B948] uppercase mb-3">
            FAQs &amp; Support
          </p>
          <h1 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
            Answers before you send or run
          </h1>
          <p className="mt-3 text-base text-slate-300 leading-relaxed">
            Find clear details about walking-distance pricing, automatic dispatch,
            runner verification, M-PESA settlement, cancellations, and app launch links.
          </p>
        </div>

        {/* Search Input */}
        <div className="relative mb-6">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search questions (e.g. M-PESA, 5 km, matching, Play Store)..."
            aria-label="Search FAQs"
            className="w-full pl-10 pr-4 py-3 rounded-xl bg-[#0E1522] border border-white/12 text-sm text-white placeholder:text-slate-500 focus:border-[#3B82F6] focus:outline-none min-h-[46px]"
          />
        </div>

        {/* Category Filter Tabs */}
        <div className="flex flex-wrap gap-2 mb-8">
          {CATEGORIES.map((cat) => {
            const active = selectedCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`px-3.5 py-2 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap min-h-[38px] border ${
                  active
                    ? 'bg-[#172338] border-[#10B948]/60 text-white'
                    : 'bg-[#0E1522] border-white/[0.08] text-slate-400 hover:text-white'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {/* FAQ Accordion */}
        {filteredFaqs.length === 0 ? (
          <div className="rounded-2xl bg-[#0E1522] border border-white/[0.08] p-8 text-center">
            <p className="text-sm text-slate-300">
              No questions match “{searchQuery}”.
            </p>
            <button
              type="button"
              onClick={() => {
                setSearchQuery('');
                setSelectedCategory('All');
              }}
              className="mt-3 text-sm font-semibold text-[#10B948] hover:underline"
            >
              Reset filters
            </button>
          </div>
        ) : (
          <div className="divide-y divide-white/[0.08] rounded-2xl bg-[#0E1522] border border-white/10 overflow-hidden">
            {filteredFaqs.map((item) => {
              const isOpen = openId === item.id;
              return (
                <div key={item.id}>
                  <button
                    type="button"
                    onClick={() => setOpenId(isOpen ? null : item.id)}
                    aria-expanded={isOpen}
                    className="w-full px-6 py-5 flex items-start justify-between gap-4 text-left hover:bg-white/[0.02] transition-colors"
                  >
                    <div>
                      <p className="text-xs font-medium text-slate-400 mb-1">
                        {item.category}
                      </p>
                      <h2 className="text-base font-semibold text-white">
                        {item.question}
                      </h2>
                    </div>
                    <ChevronDown
                      className={`w-5 h-5 text-slate-400 shrink-0 mt-1 transition-transform duration-150 ${
                        isOpen ? 'rotate-180 text-[#10B948]' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="px-6 pb-5 pt-0 text-sm text-slate-300 leading-relaxed">
                      {item.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}

        {/* Still have questions */}
        <div className="mt-10 rounded-2xl bg-[#0E1522] border border-white/[0.08] p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-5">
          <div>
            <h2 className="text-lg font-bold text-white">Still have a question?</h2>
            <p className="text-sm text-slate-400 mt-1">
              Reach out to the DashMtaani team about launch plans, business errands, or
              runner onboarding.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('contact')}
            className="px-5 py-2.5 rounded-lg bg-[#10B948] hover:bg-[#19c953] text-[#070B12] text-sm font-semibold transition-colors whitespace-nowrap min-h-[42px]"
          >
            Contact Support
          </button>
        </div>
      </div>
    </div>
  );
};
