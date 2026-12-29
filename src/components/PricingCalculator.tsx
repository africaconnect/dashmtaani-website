import React, { useState } from 'react';
import { MapPin } from 'lucide-react';
import { PRICING_BANDS, SAMPLE_ROUTES, estimateWalkingCharge } from '../data/content';
import { SITE_CONFIG } from '../config/site';

interface PricingCalculatorProps {
  compact?: boolean;
  onCtaClick?: () => void;
  ctaLabel?: string;
}

export const PricingCalculator: React.FC<PricingCalculatorProps> = ({
  compact = false,
  onCtaClick,
  ctaLabel = 'Get notified to post an errand',
}) => {
  const [distanceKm, setDistanceKm] = useState(0.64);
  const [viewMode, setViewMode] = useState<'customer' | 'runner'>('customer');

  const result = estimateWalkingCharge(distanceKm);
  const sliderPct = Math.round(((distanceKm - 0.2) / (5 - 0.2)) * 100);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
      {/* Interactive Estimator Card */}
      <div className="lg:col-span-7 rounded-2xl bg-[#0E1522] border border-white/10 p-6 sm:p-8 flex flex-col justify-between">
        <div>
          <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
            <div>
              <h3 className="text-xl font-bold text-white">
                Walking-distance estimator
              </h3>
              <p className="text-sm text-slate-400 mt-1">
                Slide to see how distance maps to delivery charges (max 5 km).
              </p>
            </div>

            {/* Mode Switch */}
            <div className="inline-flex p-1 rounded-lg bg-[#070B12] border border-white/[0.08]">
              <button
                type="button"
                onClick={() => setViewMode('customer')}
                className={`px-3 py-1.5 rounded-md text-xs font-semibold transition-colors whitespace-nowrap ${
                  viewMode === 'customer'
                    ? 'bg-[#172338] text-white'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                Customer
              </button>
              <button
                type="button"
                onClick={() => setViewMode('runner')}
                className={`px-3 py-1.5 rounded-md text-xs font-semibold transition-colors whitespace-nowrap ${
                  viewMode === 'runner'
                    ? 'bg-[#172338] text-white'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                Runner split
              </button>
            </div>
          </div>

          {/* Sample Nairobi Routes */}
          <div className="mb-6">
            <p className="text-xs font-medium text-slate-400 mb-2.5">
              Try an example route
            </p>
            <div className="flex flex-wrap gap-2">
              {SAMPLE_ROUTES.map((route) => {
                const isSelected = Math.abs(distanceKm - route.distanceKm) < 0.03;
                return (
                  <button
                    key={route.id}
                    type="button"
                    onClick={() => setDistanceKm(route.distanceKm)}
                    className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors text-left ${
                      isSelected
                        ? 'bg-[#10B948]/15 border-[#10B948]/60 text-white'
                        : 'bg-[#070B12] border-white/10 text-slate-300 hover:border-white/25 hover:text-white'
                    }`}
                  >
                    <MapPin className="w-3.5 h-3.5 text-[#10B948]" />
                    {route.label} · {route.distanceKm.toFixed(2)} km
                  </button>
                );
              })}
            </div>
          </div>

          {/* Slider */}
          <div className="mb-7">
            <div className="flex items-baseline justify-between mb-3">
              <label
                htmlFor="distance-slider"
                className="text-sm font-medium text-slate-200"
              >
                Walking distance
              </label>
              <span className="font-mono text-2xl font-semibold text-white tabular-nums">
                {distanceKm.toFixed(2)} km
              </span>
            </div>
            <input
              id="distance-slider"
              type="range"
              min="0.2"
              max="5"
              step="0.05"
              value={distanceKm}
              onChange={(e) => setDistanceKm(parseFloat(e.target.value))}
              style={{ ['--slider-pct' as string]: `${sliderPct}%` }}
              className="dm-slider w-full cursor-pointer"
            />
            <div className="flex justify-between text-xs font-mono text-slate-500 mt-2 tabular-nums">
              <span>0.2 km</span>
              <span>1.5 km</span>
              <span>2.5 km</span>
              <span>5.0 km max</span>
            </div>
          </div>

          {/* Calculated Readout */}
          <div className="rounded-xl bg-[#070B12] border border-white/[0.08] p-5">
            {viewMode === 'customer' ? (
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 divide-y sm:divide-y-0 sm:divide-x divide-white/[0.08]">
                <div className="pt-0">
                  <p className="text-xs text-slate-400">Distance band</p>
                  <p className="text-base font-semibold text-white mt-1 tabular-nums">
                    {result.bandLabel}
                  </p>
                </div>
                <div className="pt-4 sm:pt-0 sm:pl-5">
                  <p className="text-xs text-slate-400">Est. time on foot</p>
                  <p className="text-base font-semibold text-white mt-1 tabular-nums">
                    ~{result.estWalkMinutes} min
                  </p>
                </div>
                <div className="pt-4 sm:pt-0 sm:pl-5">
                  <p className="text-xs text-slate-400">
                    {result.isWorkingBand ? 'Working charge' : 'Indicative estimate'}
                  </p>
                  <p className="font-mono text-2xl font-bold text-[#10B948] mt-0.5 tabular-nums">
                    KES {result.chargeKes}
                  </p>
                </div>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 divide-y sm:divide-y-0 sm:divide-x divide-white/[0.08]">
                <div className="pt-0">
                  <p className="text-xs text-slate-400">Customer pays directly</p>
                  <p className="font-mono text-xl font-semibold text-white mt-1 tabular-nums">
                    KES {result.chargeKes}
                  </p>
                </div>
                <div className="pt-4 sm:pt-0 sm:pl-5">
                  <p className="text-xs text-slate-400">
                    Platform fee ({SITE_CONFIG.runnerCommissionPercent}%)
                  </p>
                  <p className="font-mono text-xl font-semibold text-[#F59E0B] mt-1 tabular-nums">
                    KES {result.platformCommissionKes}
                  </p>
                </div>
                <div className="pt-4 sm:pt-0 sm:pl-5">
                  <p className="text-xs text-slate-400">You keep (85%)</p>
                  <p className="font-mono text-2xl font-bold text-[#10B948] mt-0.5 tabular-nums">
                    KES {result.runnerKeepsKes}
                  </p>
                </div>
              </div>
            )}

            <p className="mt-4 pt-3 border-t border-white/[0.07] text-xs text-slate-400 leading-relaxed">
              {result.isWorkingBand
                ? 'Based on DashMtaani’s current working distance bands from app design. Final public tariffs will be confirmed before launch.'
                : 'Illustrative pre-launch estimate only for distances above 2.5 km up to the 5 km max. Official extended-band tariffs will be published prior to launch.'}
            </p>
          </div>
        </div>

        {onCtaClick && !compact && (
          <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
            <p className="text-xs text-slate-400">
              Upfront walking-distance KES pricing. Locked inside the app before automatic runner matching.
            </p>
            <button
              type="button"
              onClick={onCtaClick}
              className="px-5 py-2.5 rounded-lg bg-[#10B948] hover:bg-[#19c953] text-[#070B12] text-sm font-semibold transition-colors whitespace-nowrap min-h-[42px]"
            >
              {ctaLabel}
            </button>
          </div>
        )}
      </div>

      {/* Right: Official Working Distance Band Table */}
      <div className="lg:col-span-5 rounded-2xl bg-[#0E1522] border border-white/10 p-6 sm:p-8 flex flex-col justify-between">
        <div>
          <h3 className="text-lg font-bold text-white">
            Current working distance bands
          </h3>
          <p className="text-sm text-slate-400 mt-1 mb-5">
            Draft tariff structure from the DashMtaani app design — up to 5 km maximum.
          </p>

          <div className="divide-y divide-white/[0.08] border-y border-white/[0.08]">
            {PRICING_BANDS.map((band) => {
              const isHighlighted =
                distanceKm >= band.minKm && distanceKm <= band.maxKm;
              return (
                <button
                  key={band.id}
                  type="button"
                  onClick={() => setDistanceKm(band.maxKm)}
                  className={`w-full py-3.5 px-2 sm:px-3 rounded-lg flex items-center justify-between text-left transition-colors ${
                    isHighlighted ? 'bg-[#10B948]/10' : 'hover:bg-white/[0.03]'
                  }`}
                >
                  <div>
                    <p className="text-sm font-semibold text-white tabular-nums">
                      {band.range}
                    </p>
                    <p className="text-xs text-slate-400 mt-0.5">
                      {band.note}
                    </p>
                  </div>
                  <span
                    className={`font-mono text-base font-bold tabular-nums shrink-0 ml-4 ${
                      isHighlighted ? 'text-[#10B948]' : 'text-white'
                    }`}
                  >
                    KES {band.chargeKes}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        <p className="mt-5 text-xs text-slate-400 leading-relaxed">
          Note: Walking distance is calculated between pickup and drop-off locations —
          not straight-line air distance. Complete public pricing for 2.5 km to 5 km
          will be finalized before launch.
        </p>
      </div>
    </div>
  );
};
