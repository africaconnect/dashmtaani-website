import React, { useEffect, useState } from 'react';
import { CheckCircle2, Mail, X } from 'lucide-react';
import { SITE_CONFIG } from '../config/site';
import { SubmissionResult, submitInquiryEmail } from '../utils/submitInquiry';

interface LaunchModalProps {
  isOpen: boolean;
  initialContext: 'general' | 'google-play' | 'app-store' | 'customer' | 'runner';
  onClose: () => void;
}

const CONTEXT_COPY: Record<
  LaunchModalProps['initialContext'],
  { title: string; subtitle: string; defaultRole: 'customer' | 'runner' }
> = {
  general: {
    title: 'DashMtaani is launching soon',
    subtitle:
      'Leave your email or Kenyan phone number to receive the download link as soon as we open in Nairobi.',
    defaultRole: 'customer',
  },
  'google-play': {
    title: 'Coming soon to Google Play',
    subtitle:
      'Our Android app link will be connected here immediately after launch. Enter your contact below to get the Play Store link on day one.',
    defaultRole: 'customer',
  },
  'app-store': {
    title: 'Coming soon to the App Store',
    subtitle:
      'Our iOS app link will be connected here immediately after launch. Enter your contact below to get the App Store link on day one.',
    defaultRole: 'customer',
  },
  customer: {
    title: 'Get notified for your first errand',
    subtitle:
      'DashMtaani is completing final pre-launch preparations in Nairobi. Join the early access list to start posting errands right away.',
    defaultRole: 'customer',
  },
  runner: {
    title: 'Register your interest as a runner',
    subtitle:
      'Want to earn by completing local errands? Share your details to be notified when verified runner onboarding opens.',
    defaultRole: 'runner',
  },
};

export const LaunchModal: React.FC<LaunchModalProps> = ({
  isOpen,
  initialContext,
  onClose,
}) => {
  const copy = CONTEXT_COPY[initialContext];
  const [role, setRole] = useState<'customer' | 'runner'>(copy.defaultRole);
  const [name, setName] = useState('');
  const [contact, setContact] = useState('');
  const [area, setArea] = useState('Nairobi');
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [submitResult, setSubmitResult] = useState<SubmissionResult | null>(null);

  useEffect(() => {
    setRole(CONTEXT_COPY[initialContext].defaultRole);
    setSubmitResult(null);
    setSubmitting(false);
    setError('');
  }, [initialContext, isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (submitting) return;

    const trimmedName = name.trim();
    const trimmedContact = contact.trim();
    const trimmedArea = area.trim() || 'Nairobi';

    if (trimmedName.length < 2) {
      setError('Please enter your name.');
      return;
    }

    const isEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedContact);
    const digitsOnly = trimmedContact.replace(/\D/g, '');
    const isPhone = digitsOnly.length >= 9 && digitsOnly.length <= 13;

    if (!isEmail && !isPhone) {
      setError('Enter a valid email address or phone number (e.g. 0712 345 678).');
      return;
    }

    setError('');
    setSubmitting(true);

    const roleLabel = role === 'runner' ? 'Runner (wants to run errands)' : 'Customer (needs errands done)';
    const sourceLabel =
      initialContext === 'google-play'
        ? 'Google Play Download Button'
        : initialContext === 'app-store'
        ? 'App Store Download Button'
        : initialContext === 'runner'
        ? 'Become a Runner CTA'
        : initialContext === 'customer'
        ? 'Get an Errand Done CTA'
        : 'Get the App Button';

    try {
      const existing = JSON.parse(
        localStorage.getItem('dashmtaani_launch_signups') || '[]'
      );
      existing.push({
        role,
        name: trimmedName,
        contact: trimmedContact,
        area: trimmedArea,
        source: initialContext,
        createdAt: new Date().toISOString(),
      });
      localStorage.setItem('dashmtaani_launch_signups', JSON.stringify(existing));
    } catch {
      // Ignore storage quota errors in restricted browsing modes
    }

    const result = await submitInquiryEmail({
      subject: `DashMtaani Launch Alert — ${role === 'runner' ? 'Runner' : 'Customer'}: ${trimmedName}`,
      fields: {
        Type: 'Notify Me at Launch',
        Role: roleLabel,
        'Full Name': trimmedName,
        'Email or Phone': trimmedContact,
        'Estate or Town': trimmedArea,
        'Clicked From': sourceLabel,
        'Submitted At': new Date().toLocaleString('en-KE', { timeZone: 'Africa/Nairobi' }),
      },
    });

    setSubmitting(false);
    setSubmitResult(result);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="launch-modal-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-md rounded-2xl bg-[#0E1522] border border-white/12 p-6 sm:p-7 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 mb-5">
          <div className="flex items-center gap-3.5">
            <div className="w-12 h-12 rounded-xl overflow-hidden bg-[#070B12] border border-white/10 shrink-0">
              <img
                src={SITE_CONFIG.assets.logoIconDark}
                alt="DashMtaani logo icon"
                referrerPolicy="no-referrer"
                className="w-full h-full object-contain p-0.5 scale-110"
              />
            </div>
            <div>
              <h2
                id="launch-modal-title"
                className="text-lg font-bold text-white leading-snug"
              >
                {copy.title}
              </h2>
              <p className="text-xs text-slate-400 mt-0.5">
                {SITE_CONFIG.region} · {SITE_CONFIG.launchStatus}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="w-9 h-9 rounded-lg flex items-center justify-center text-slate-400 hover:text-white hover:bg-white/10 transition-colors shrink-0"
            aria-label="Close dialog"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {submitResult ? (
          <div className="py-5 text-center space-y-4">
            <div className="w-12 h-12 rounded-full bg-[#10B948]/15 text-[#10B948] flex items-center justify-center mx-auto">
              <CheckCircle2 className="w-6 h-6" />
            </div>
            <div className="space-y-1.5">
              <h3 className="text-base font-semibold text-white">
                {submitResult.status === 'sent'
                  ? `Request sent, ${name.trim()}!`
                  : `You’re on the list, ${name.trim()}.`}
              </h3>
              <p className="text-sm text-slate-300 leading-relaxed">
                {submitResult.status === 'sent' && (
                  <>
                    Your {role === 'runner' ? 'runner launch application' : 'launch notification request'}{' '}
                    has been sent to <strong className="text-white">{SITE_CONFIG.supportEmail}</strong>.
                  </>
                )}
                {submitResult.status === 'needs_activation' && (
                  <>
                    Your request was submitted to <strong className="text-white">{SITE_CONFIG.supportEmail}</strong>.
                    If this is the first submission, open the one-time activation email sent to that inbox to finish enabling automatic delivery. You can also send it directly below.
                  </>
                )}
                {submitResult.status === 'fallback' && (
                  <>
                    We saved your details here, but couldn’t reach the email service right now.
                    Tap below to send your request straight to <strong className="text-white">{SITE_CONFIG.supportEmail}</strong>.
                  </>
                )}
              </p>
            </div>
            <div className="flex flex-col gap-2.5">
              {submitResult.status !== 'sent' && (
                <a
                  href={submitResult.mailtoUrl}
                  className="inline-flex items-center justify-center gap-2 w-full py-2.5 px-4 rounded-lg border border-white/20 hover:bg-white/[0.06] text-white text-sm font-semibold transition-colors min-h-[44px]"
                >
                  <Mail className="w-4 h-4 text-[#10B948]" />
                  Send via Email App
                </a>
              )}
              <button
                type="button"
                onClick={onClose}
                className="w-full py-2.5 px-4 rounded-lg bg-[#10B948] hover:bg-[#19c953] text-[#070B12] text-sm font-semibold transition-colors min-h-[44px]"
              >
                Done
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4" noValidate>
            <p className="text-sm text-slate-300 leading-relaxed">{copy.subtitle}</p>

            {/* Segmented control: Customer vs Runner */}
            <div className="grid grid-cols-2 gap-1 p-1 rounded-lg bg-[#070B12] border border-white/[0.08]">
              <button
                type="button"
                onClick={() => setRole('customer')}
                className={`py-2 px-2 rounded-md text-[11px] sm:text-xs font-semibold transition-colors ${
                  role === 'customer'
                    ? 'bg-[#141E30] text-white'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                Need errands done
              </button>
              <button
                type="button"
                onClick={() => setRole('runner')}
                className={`py-2 px-2 rounded-md text-[11px] sm:text-xs font-semibold transition-colors ${
                  role === 'runner'
                    ? 'bg-[#141E30] text-white'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                Run errands
              </button>
            </div>

            <div>
              <label
                htmlFor="launch-name"
                className="block text-xs font-medium text-slate-300 mb-1.5"
              >
                Full name
              </label>
              <input
                id="launch-name"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g. Wanjiku Mwangi"
                className="w-full px-3.5 py-2.5 rounded-lg bg-[#070B12] border border-white/12 text-sm text-white placeholder:text-slate-500 focus:border-[#3B82F6] focus:outline-none min-h-[44px]"
              />
            </div>

            <div>
              <label
                htmlFor="launch-contact"
                className="block text-xs font-medium text-slate-300 mb-1.5"
              >
                Email or phone number
              </label>
              <input
                id="launch-contact"
                type="text"
                value={contact}
                onChange={(e) => setContact(e.target.value)}
                placeholder="e.g. you@example.com or 0712 345 678"
                className="w-full px-3.5 py-2.5 rounded-lg bg-[#070B12] border border-white/12 text-sm text-white placeholder:text-slate-500 focus:border-[#3B82F6] focus:outline-none min-h-[44px]"
              />
            </div>

            <div>
              <label
                htmlFor="launch-area"
                className="block text-xs font-medium text-slate-300 mb-1.5"
              >
                Estate or town
              </label>
              <input
                id="launch-area"
                type="text"
                value={area}
                onChange={(e) => setArea(e.target.value)}
                placeholder="e.g. Nairobi CBD, Westlands, Kilimani"
                className="w-full px-3.5 py-2.5 rounded-lg bg-[#070B12] border border-white/12 text-sm text-white placeholder:text-slate-500 focus:border-[#3B82F6] focus:outline-none min-h-[44px]"
              />
            </div>

            {error && (
              <p className="text-xs text-[#F59E0B]" role="alert">
                {error}
              </p>
            )}

            <button
              type="submit"
              disabled={submitting}
              className="w-full py-3 px-4 rounded-lg bg-[#10B948] hover:bg-[#19c953] disabled:opacity-65 disabled:cursor-not-allowed text-[#070B12] text-sm font-semibold transition-colors min-h-[44px]"
            >
              {submitting ? 'Sending request…' : 'Notify Me at Launch'}
            </button>
          </form>
        )}
      </div>
    </div>
  );
};
