import React, { useState } from 'react';
import {
  CheckCircle2,
  Clock,
  Mail,
  RefreshCw,
  ShieldCheck,
  Wallet,
} from 'lucide-react';
import { PRICING_BANDS } from '../data/content';
import { SITE_CONFIG } from '../config/site';
import { AppStoreButtons } from '../components/AppStoreButtons';
import { SubmissionResult, submitInquiryEmail } from '../utils/submitInquiry';

interface RunnersPageProps {
  onOpenModal: (ctx: 'general' | 'google-play' | 'app-store' | 'customer' | 'runner') => void;
}

export const RunnersPage: React.FC<RunnersPageProps> = ({ onOpenModal }) => {
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [area, setArea] = useState('Nairobi CBD');
  const [transport, setTransport] = useState('On foot');
  const [formError, setFormError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [submitResult, setSubmitResult] = useState<SubmissionResult | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (submitting) return;

    const trimmedName = fullName.trim();
    const trimmedPhone = phone.trim();
    const trimmedArea = area.trim() || 'Nairobi';
    const digits = trimmedPhone.replace(/\D/g, '');

    if (trimmedName.length < 2) {
      setFormError('Please enter your full name.');
      return;
    }
    if (digits.length < 9 || digits.length > 13) {
      setFormError('Please enter a valid Kenyan phone number (e.g. 0712 345 678).');
      return;
    }

    setFormError('');
    setSubmitting(true);

    try {
      const existing = JSON.parse(
        localStorage.getItem('dashmtaani_runner_applications') || '[]'
      );
      existing.push({
        fullName: trimmedName,
        phone: trimmedPhone,
        area: trimmedArea,
        transport,
        submittedAt: new Date().toISOString(),
      });
      localStorage.setItem(
        'dashmtaani_runner_applications',
        JSON.stringify(existing)
      );
    } catch {
      // Ignore storage errors
    }

    const result = await submitInquiryEmail({
      subject: `DashMtaani Runner Waitlist — ${trimmedName} (${trimmedArea})`,
      fields: {
        Type: 'Runner Waitlist Application',
        'Full Name': trimmedName,
        'Phone (M-PESA)': trimmedPhone,
        'Operating Area': trimmedArea,
        'Transport Mode': transport,
        'Submitted At': new Date().toLocaleString('en-KE', { timeZone: 'Africa/Nairobi' }),
      },
    });

    setSubmitting(false);
    setSubmitResult(result);
  };

  return (
    <div className="bg-[#070B12]">
      {/* Hero Split */}
      <section className="pt-14 pb-16 sm:pt-20 sm:pb-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            {/* Left Copy */}
            <div className="lg:col-span-7 space-y-6">
              <div className="flex items-center gap-3.5">
                <div className="w-12 h-12 rounded-xl overflow-hidden bg-[#0E1522] border border-white/12 shrink-0">
                  <img
                    src={SITE_CONFIG.assets.logoIconDark}
                    alt="DashMtaani runner emblem"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-contain p-0.5 scale-110"
                  />
                </div>
                <p className="text-xs font-semibold tracking-wider text-[#F59E0B] uppercase">
                  Become a DashMtaani Runner
                </p>
              </div>

              <h1 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight leading-tight">
                Earn money completing everyday errands in your neighbourhood
              </h1>

              <p className="text-base sm:text-lg text-slate-300 leading-relaxed max-w-xl">
                Keep 85% of every delivery fee—earn directly from customers and settle
                your 15% platform fee easily via M-PESA. Register, verify your profile,
                go online whenever you are ready, and receive errands automatically.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                <div className="p-5 rounded-xl bg-[#0E1522] border border-white/[0.08]">
                  <ShieldCheck className="w-5 h-5 text-[#10B948] mb-2.5" />
                  <h2 className="text-sm font-semibold text-white">Verified onboarding</h2>
                  <p className="text-xs text-slate-400 mt-1.5 leading-relaxed">
                    Profile review and verification documents build trust across every
                    customer interaction.
                  </p>
                </div>
                <div className="p-5 rounded-xl bg-[#0E1522] border border-white/[0.08]">
                  <Clock className="w-5 h-5 text-[#3B82F6] mb-2.5" />
                  <h2 className="text-sm font-semibold text-white">~30s offer window</h2>
                  <p className="text-xs text-slate-400 mt-1.5 leading-relaxed">
                    Receive incoming errands directly when online and accept within
                    approximately 30 seconds.
                  </p>
                </div>
                <div className="p-5 rounded-xl bg-[#0E1522] border border-white/[0.08]">
                  <RefreshCw className="w-5 h-5 text-[#F59E0B] mb-2.5" />
                  <h2 className="text-sm font-semibold text-white">Automatic dispatch</h2>
                  <p className="text-xs text-slate-400 mt-1.5 leading-relaxed">
                    Assigned based on proximity and availability, cascading up to 3
                    attempts if unanswered.
                  </p>
                </div>
                <div className="p-5 rounded-xl bg-[#0E1522] border border-white/[0.08]">
                  <Wallet className="w-5 h-5 text-[#10B948] mb-2.5" />
                  <h2 className="text-sm font-semibold text-white">Keep 85% of every fee</h2>
                  <p className="text-xs text-slate-400 mt-1.5 leading-relaxed">
                    Earn directly from customers and settle your 15% platform fee easily
                    via M-PESA.
                  </p>
                </div>
              </div>
            </div>

            {/* Right: Runner Interest Registration Form */}
            <div className="lg:col-span-5 rounded-2xl bg-[#0E1522] border border-white/12 p-6 sm:p-8 shadow-xl">
              <h2 className="text-xl font-bold text-white">
                Register runner interest
              </h2>
              <p className="text-sm text-slate-400 mt-1 mb-6">
                Pre-launch signup for Nairobi and upcoming Kenyan towns. Onboarding opens
                before public launch.
              </p>

              {submitResult ? (
                <div className="py-8 text-center space-y-4">
                  <div className="w-12 h-12 rounded-full bg-[#10B948]/15 text-[#10B948] flex items-center justify-center mx-auto">
                    <CheckCircle2 className="w-6 h-6" />
                  </div>
                  <h3 className="text-lg font-bold text-white">
                    {submitResult.status === 'sent'
                      ? `Application sent, ${fullName.trim()}!`
                      : `Interest received, ${fullName.trim()}`}
                  </h3>
                  <p className="text-sm text-slate-300 leading-relaxed">
                    {submitResult.status === 'sent' && (
                      <>
                        Your runner waitlist details ({phone.trim()} · {area}) were sent to{' '}
                        <strong className="text-white">{SITE_CONFIG.supportEmail}</strong>.
                      </>
                    )}
                    {submitResult.status === 'needs_activation' && (
                      <>
                        Your request was submitted to{' '}
                        <strong className="text-white">{SITE_CONFIG.supportEmail}</strong>.
                        Confirm the one-time activation email sent to that inbox to finish enabling automatic delivery.
                      </>
                    )}
                    {submitResult.status === 'fallback' && (
                      <>
                        We saved your details here, but couldn’t reach the email service right now.
                        Tap below to send directly to{' '}
                        <strong className="text-white">{SITE_CONFIG.supportEmail}</strong>.
                      </>
                    )}
                  </p>
                  <div className="flex flex-col gap-2.5">
                    {submitResult.status !== 'sent' && (
                      <a
                        href={submitResult.mailtoUrl}
                        className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg bg-[#10B948] hover:bg-[#19c953] text-[#070B12] text-sm font-semibold transition-colors min-h-[42px]"
                      >
                        <Mail className="w-4 h-4" />
                        Send via Email App
                      </a>
                    )}
                    <button
                      type="button"
                      onClick={() => {
                        setSubmitResult(null);
                        setFullName('');
                        setPhone('');
                      }}
                      className="px-5 py-2.5 rounded-lg border border-white/15 hover:bg-white/[0.06] text-sm font-medium text-white transition-colors min-h-[42px]"
                    >
                      Submit another entry
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4" noValidate>
                  <div>
                    <label
                      htmlFor="runner-name"
                      className="block text-xs font-medium text-slate-300 mb-1.5"
                    >
                      Full name
                    </label>
                    <input
                      id="runner-name"
                      type="text"
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="e.g. Brian Ochieng"
                      className="w-full px-3.5 py-2.5 rounded-lg bg-[#070B12] border border-white/12 text-sm text-white placeholder:text-slate-500 focus:border-[#3B82F6] focus:outline-none min-h-[44px]"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="runner-phone"
                      className="block text-xs font-medium text-slate-300 mb-1.5"
                    >
                      Phone number (M-PESA preferred)
                    </label>
                    <input
                      id="runner-phone"
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="e.g. 0712 345 678"
                      className="w-full px-3.5 py-2.5 rounded-lg bg-[#070B12] border border-white/12 text-sm text-white placeholder:text-slate-500 focus:border-[#3B82F6] focus:outline-none min-h-[44px]"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="runner-area"
                      className="block text-xs font-medium text-slate-300 mb-1.5"
                    >
                      Primary operating area
                    </label>
                    <input
                      id="runner-area"
                      type="text"
                      value={area}
                      onChange={(e) => setArea(e.target.value)}
                      placeholder="e.g. CBD, Westlands, South C, Kilimani"
                      className="w-full px-3.5 py-2.5 rounded-lg bg-[#070B12] border border-white/12 text-sm text-white placeholder:text-slate-500 focus:border-[#3B82F6] focus:outline-none min-h-[44px]"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="runner-transport"
                      className="block text-xs font-medium text-slate-300 mb-1.5"
                    >
                      Preferred transport mode
                    </label>
                    <select
                      id="runner-transport"
                      value={transport}
                      onChange={(e) => setTransport(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-lg bg-[#070B12] border border-white/12 text-sm text-white focus:border-[#3B82F6] focus:outline-none min-h-[44px]"
                    >
                      <option value="On foot">On foot (walking errands)</option>
                      <option value="Bicycle">Bicycle</option>
                      <option value="Public transit / walking">
                        Public transit &amp; walking
                      </option>
                      <option value="Motorbike">Motorbike</option>
                    </select>
                  </div>

                  {formError && (
                    <p className="text-xs text-[#F59E0B]" role="alert">
                      {formError}
                    </p>
                  )}

                  <button
                    type="submit"
                    disabled={submitting}
                    className="w-full py-3 px-4 rounded-lg bg-[#10B948] hover:bg-[#19c953] disabled:opacity-65 disabled:cursor-not-allowed text-[#070B12] text-sm font-bold transition-colors min-h-[46px]"
                  >
                    {submitting ? 'Sending application…' : 'Join Runner Waitlist'}
                  </button>
                  <p className="text-[11px] text-slate-400 leading-relaxed">
                    Submitting interest does not guarantee approval or minimum earnings.
                    Full identity verification is completed inside the onboarding workflow
                    at launch.
                  </p>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Commission & Settlement Breakdown Table */}
      <section className="py-16 border-t border-white/[0.07] bg-[#0A101B]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-8">
            <p className="text-xs font-semibold tracking-wider text-[#10B948] uppercase mb-2">
              Simple Earnings Model
            </p>
            <h2 className="text-3xl font-bold text-white tracking-tight">
              What you keep on every completed errand
            </h2>
            <p className="mt-2.5 text-base text-slate-300 leading-relaxed">
              Keep 85% of every delivery fee—earn directly from customers and settle your{' '}
              {SITE_CONFIG.runnerCommissionPercent}% platform fee easily via M-PESA.
            </p>
          </div>

          <div className="overflow-x-auto rounded-2xl border border-white/10 bg-[#0E1522]">
            <table className="w-full text-left border-collapse text-xs sm:text-sm">
              <thead>
                <tr className="border-b border-white/10 text-[11px] sm:text-xs font-semibold text-slate-400">
                  <th className="py-3 px-3 sm:py-3.5 sm:px-5">Distance Band</th>
                  <th className="py-3 px-3 sm:py-3.5 sm:px-5 text-right">Delivery Fee</th>
                  <th className="py-3 px-3 sm:py-3.5 sm:px-5 text-right">Platform Fee (15%)</th>
                  <th className="py-3 px-3 sm:py-3.5 sm:px-5 text-right text-[#10B948]">You Keep (85%)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/[0.07]">
                {PRICING_BANDS.map((band) => {
                  const fee = Math.round(band.chargeKes * 0.15);
                  const net = band.chargeKes - fee;
                  return (
                    <tr key={band.id} className="hover:bg-white/[0.02]">
                      <td className="py-3.5 px-3 sm:py-4 sm:px-5 font-medium text-white whitespace-nowrap">
                        {band.range}
                      </td>
                      <td className="py-3.5 px-3 sm:py-4 sm:px-5 text-right font-mono text-slate-200 tabular-nums whitespace-nowrap">
                        KES {band.chargeKes}
                      </td>
                      <td className="py-3.5 px-3 sm:py-4 sm:px-5 text-right font-mono text-[#F59E0B] tabular-nums whitespace-nowrap">
                        KES {fee}
                      </td>
                      <td className="py-3.5 px-3 sm:py-4 sm:px-5 text-right font-mono font-bold text-[#10B948] tabular-nums whitespace-nowrap">
                        KES {net}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-6 text-sm text-slate-300">
            <p className="leading-relaxed">
              <strong className="text-white">Flexible M-PESA balance management:</strong>{' '}
              You earn directly on every errand and clear your 15% platform fee at your
              convenience within the platform’s active balance threshold. Whenever you
              top up via M-PESA, you stay ready to receive new offers without interruption.
            </p>
            <p className="leading-relaxed">
              <strong className="text-white">Transparent per-errand math:</strong> These
              figures reflect our current working distance bands so you always know what
              you keep upfront. Total earnings grow naturally with your online hours and
              completed errands.
            </p>
          </div>

          <div className="mt-10 pt-8 border-t border-white/[0.08] flex flex-col sm:flex-row sm:items-center justify-between gap-6">
            <p className="text-sm font-medium text-white">
              Store links ready for launch — save DashMtaani for Android &amp; iPhone:
            </p>
            <AppStoreButtons
              onStoreClick={(store) => onOpenModal(store)}
              showAppIcon
              size="sm"
            />
          </div>
        </div>
      </section>
    </div>
  );
};
