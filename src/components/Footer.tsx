import React from 'react';
import { LegalTab, PageRoute, SITE_CONFIG } from '../config/site';
import { AppStoreButtons } from './AppStoreButtons';

interface FooterProps {
  onNavigate: (route: PageRoute, legalTab?: LegalTab) => void;
  onStoreClick: (store: 'google-play' | 'app-store') => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate, onStoreClick }) => {
  return (
    <footer className="border-t border-white/[0.08] bg-[#06090F]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 lg:gap-12">
          {/* Brand Column */}
          <div className="md:col-span-5 space-y-5">
            <button
              type="button"
              onClick={() => onNavigate('home')}
              className="inline-flex items-center focus-visible:outline-2 focus-visible:outline-[#3B82F6] rounded-md"
              aria-label="DashMtaani home"
            >
              <div className="h-11 w-[214px] overflow-hidden flex items-center justify-start">
                <img
                  src={SITE_CONFIG.assets.logoWordmarkDark}
                  alt="DashMtaani"
                  referrerPolicy="no-referrer"
                  className="h-[118px] w-auto max-w-none object-contain mix-blend-lighten select-none"
                />
              </div>
            </button>
            <p className="text-sm leading-relaxed text-slate-400 max-w-sm">
              A hyperlocal, on-demand errands platform being developed for Kenya.
              Connecting people and businesses who need errands done with verified
              local runners through upfront walking-distance pricing and automatic
              dispatch.
            </p>
            <div className="pt-1">
              <p className="text-xs font-medium text-slate-400 mb-3">
                Mobile App · Play Store &amp; App Store links ready for launch
              </p>
              <AppStoreButtons
                onStoreClick={onStoreClick}
                showAppIcon
                size="sm"
              />
            </div>
          </div>

          {/* Platform Links */}
          <div className="md:col-span-2">
            <h3 className="text-sm font-semibold text-white mb-4">Platform</h3>
            <ul className="space-y-2.5 text-sm text-slate-400">
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('home')}
                  className="hover:text-white transition-colors"
                >
                  Home
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('how-it-works')}
                  className="hover:text-white transition-colors"
                >
                  How It Works
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('pricing')}
                  className="hover:text-white transition-colors"
                >
                  Pricing
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('runners')}
                  className="hover:text-white transition-colors"
                >
                  Become a Runner
                </button>
              </li>
            </ul>
          </div>

          {/* Company & Support */}
          <div className="md:col-span-2">
            <h3 className="text-sm font-semibold text-white mb-4">Company</h3>
            <ul className="space-y-2.5 text-sm text-slate-400">
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('about')}
                  className="hover:text-white transition-colors"
                >
                  About DashMtaani
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('faqs')}
                  className="hover:text-white transition-colors"
                >
                  FAQs &amp; Help
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('contact')}
                  className="hover:text-white transition-colors"
                >
                  Contact Support
                </button>
              </li>
            </ul>
          </div>

          {/* Legal */}
          <div className="md:col-span-3">
            <h3 className="text-sm font-semibold text-white mb-4">Legal &amp; Policies</h3>
            <ul className="space-y-2.5 text-sm text-slate-400">
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('legal', 'terms')}
                  className="hover:text-white transition-colors"
                >
                  Terms of Service
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('legal', 'privacy')}
                  className="hover:text-white transition-colors"
                >
                  Privacy Policy
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('legal', 'runner-terms')}
                  className="hover:text-white transition-colors"
                >
                  Runner Terms
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('legal', 'cancellation')}
                  className="hover:text-white transition-colors"
                >
                  Cancellation Policy
                </button>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-white/[0.08] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-slate-400">
          <p>
            © {new Date().getFullYear()} DashMtaani · {SITE_CONFIG.officeLocation}
          </p>
          <p className="flex flex-wrap items-center gap-x-3 gap-y-1">
            <a
              href={SITE_CONFIG.supportPhoneHref}
              className="hover:text-white transition-colors tabular-nums"
            >
              {SITE_CONFIG.supportPhone}
            </a>
            <span aria-hidden="true">·</span>
            <a
              href={`mailto:${SITE_CONFIG.supportEmail}`}
              className="hover:text-white transition-colors break-all"
            >
              {SITE_CONFIG.supportEmail}
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
};
