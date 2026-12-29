import React from 'react';
import { SITE_CONFIG } from '../config/site';

interface AppStoreButtonsProps {
  onStoreClick: (store: 'google-play' | 'app-store') => void;
  showAppIcon?: boolean;
  variant?: 'dark' | 'light';
  size?: 'sm' | 'md';
  className?: string;
}

export const GooglePlayIcon: React.FC<{ className?: string }> = ({ className = 'w-5 h-5' }) => (
  <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
    <path
      d="M3.609 1.814L13.792 12 3.61 22.186a1.4 1.4 0 0 1-.61-1.158V2.972c0-.465.23-.887.609-1.158z"
      fill="#38BDF8"
    />
    <path
      d="M17.285 8.508L13.792 12l3.493 3.492 3.947-2.256c.99-.566.99-1.906 0-2.472l-3.947-2.256z"
      fill="#F59E0B"
    />
    <path
      d="M3.609 1.814c.316-.22.73-.26 1.095-.052l12.581 6.746L13.792 12 3.609 1.814z"
      fill="#10B948"
    />
    <path
      d="M13.792 12l3.493 3.492-12.581 6.746c-.365.208-.779.168-1.095-.052L13.792 12z"
      fill="#EF4444"
    />
  </svg>
);

export const AppleIcon: React.FC<{ className?: string }> = ({ className = 'w-5 h-5' }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
    <path d="M17.05 20.28c-.98.95-2.05.8-3.08.35-1.09-.46-2.09-.48-3.24 0-1.44.62-2.2.44-3.06-.35C2.79 15.25 3.51 7.59 9.05 7.31c1.35.07 2.29.74 3.08.8 1.18-.24 2.31-.93 3.57-.84 1.51.12 2.65.72 3.4 1.8-3.12 1.87-2.38 5.98.48 7.13-.57 1.5-1.31 2.99-2.54 4.09l.01-.01zM12.03 7.25c-.15-2.23 1.66-4.07 3.74-4.25.29 2.58-2.34 4.5-3.74 4.25z" />
  </svg>
);

export const AppStoreButtons: React.FC<AppStoreButtonsProps> = ({
  onStoreClick,
  showAppIcon = false,
  variant = 'dark',
  size = 'md',
  className = '',
}) => {
  const isLight = variant === 'light';
  const btnPadding = size === 'sm' ? 'px-3.5 py-2' : 'px-4 py-2.5';

  const handlePress = (store: 'google-play' | 'app-store') => {
    const url = store === 'google-play' ? SITE_CONFIG.playStoreUrl : SITE_CONFIG.appStoreUrl;
    if (url) {
      window.location.href = url;
      return;
    }
    onStoreClick(store);
  };

  const baseBtnClass = isLight
    ? 'bg-[#070B12] text-white border border-slate-900 hover:bg-slate-800'
    : 'bg-[#0E1522] text-white border border-white/15 hover:border-[#10B948]/60 hover:bg-[#141E30]';

  return (
    <div className={`flex flex-wrap items-center gap-3 ${className}`}>
      {showAppIcon && (
        <div
          className={`shrink-0 overflow-hidden rounded-xl border ${
            isLight
              ? 'border-slate-200 bg-white shadow-sm'
              : 'border-white/12 bg-[#070B12]'
          } ${size === 'sm' ? 'w-11 h-11' : 'w-12 h-12'}`}
          title="DashMtaani Mobile App"
        >
          <img
            src={isLight ? SITE_CONFIG.assets.logoIconLight : SITE_CONFIG.assets.logoIconDark}
            alt="DashMtaani app icon"
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover scale-110"
          />
        </div>
      )}

      <button
        type="button"
        onClick={() => handlePress('google-play')}
        className={`group inline-flex items-center gap-2.5 rounded-xl transition-all duration-150 whitespace-nowrap shrink-0 min-h-[44px] ${btnPadding} ${baseBtnClass}`}
        aria-label="Download DashMtaani on Google Play"
      >
        <GooglePlayIcon className="w-5 h-5 shrink-0" />
        <span className="flex flex-col items-start text-left leading-none">
          <span className="text-[10px] font-medium text-slate-300 tracking-wide">
            {SITE_CONFIG.playStoreUrl ? 'GET IT ON' : 'COMING SOON ON'}
          </span>
          <span className="text-sm font-semibold text-white mt-0.5">Google Play</span>
        </span>
      </button>

      <button
        type="button"
        onClick={() => handlePress('app-store')}
        className={`group inline-flex items-center gap-2.5 rounded-xl transition-all duration-150 whitespace-nowrap shrink-0 min-h-[44px] ${btnPadding} ${baseBtnClass}`}
        aria-label="Download DashMtaani on the App Store"
      >
        <AppleIcon className="w-5 h-5 shrink-0 text-white" />
        <span className="flex flex-col items-start text-left leading-none">
          <span className="text-[10px] font-medium text-slate-300 tracking-wide">
            {SITE_CONFIG.appStoreUrl ? 'DOWNLOAD ON THE' : 'COMING SOON ON'}
          </span>
          <span className="text-sm font-semibold text-white mt-0.5">App Store</span>
        </span>
      </button>
    </div>
  );
};
