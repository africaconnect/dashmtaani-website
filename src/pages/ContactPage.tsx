import React, { useState } from 'react';
import { CheckCircle2, Mail, MapPin, Phone } from 'lucide-react';
import { SITE_CONFIG } from '../config/site';
import { SubmissionResult, submitInquiryEmail } from '../utils/submitInquiry';

export const ContactPage: React.FC = () => {
  const [name, setName] = useState('');
  const [emailOrPhone, setEmailOrPhone] = useState('');
  const [topic, setTopic] = useState('Customer Support');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [submitResult, setSubmitResult] = useState<SubmissionResult | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (submitting) return;

    const trimmedName = name.trim();
    const trimmedReach = emailOrPhone.trim();
    const trimmedMsg = message.trim();

    if (trimmedName.length < 2) {
      setError('Please enter your name.');
      return;
    }
    if (trimmedReach.length < 5) {
      setError('Please provide an email address or phone number so we can reply.');
      return;
    }
    if (trimmedMsg.length < 10) {
      setError('Please write a short message (at least 10 characters).');
      return;
    }
    setError('');
    setSubmitting(true);

    try {
      const existing = JSON.parse(
        localStorage.getItem('dashmtaani_contact_messages') || '[]'
      );
      existing.push({
        name: trimmedName,
        emailOrPhone: trimmedReach,
        topic,
        message: trimmedMsg,
        createdAt: new Date().toISOString(),
      });
      localStorage.setItem('dashmtaani_contact_messages', JSON.stringify(existing));
    } catch {
      // Ignore storage errors
    }

    const result = await submitInquiryEmail({
      subject: `DashMtaani Contact (${topic}) — ${trimmedName}`,
      fields: {
        Type: 'Contact Page Message',
        Topic: topic,
        Name: trimmedName,
        'Email or Phone': trimmedReach,
        Message: trimmedMsg,
        'Submitted At': new Date().toLocaleString('en-KE', { timeZone: 'Africa/Nairobi' }),
      },
    });

    setSubmitting(false);
    setSubmitResult(result);
  };

  return (
    <div className="bg-[#070B12] py-14 sm:py-20">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-10">
          <p className="text-xs font-semibold tracking-wider text-[#3B82F6] uppercase mb-3">
            Contact &amp; Support
          </p>
          <h1 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
            Talk to the DashMtaani team
          </h1>
          <p className="mt-3 text-base text-slate-300 leading-relaxed">
            Questions about upcoming launch zones, business errands, runner onboarding, or
            press inquiries? Send a note below.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Contact Channels */}
          <div className="lg:col-span-5 space-y-4">
            <div className="rounded-2xl bg-[#0E1522] border border-white/[0.08] p-6 space-y-5">
              <div className="flex items-start gap-3.5">
                <Mail className="w-5 h-5 text-[#10B948] shrink-0 mt-0.5" />
                <div>
                  <p className="text-xs font-medium text-slate-400">Support email</p>
                  <a
                    href={`mailto:${SITE_CONFIG.supportEmail}`}
                    className="inline-block text-sm font-semibold text-white hover:text-[#10B948] transition-colors mt-0.5 break-all"
                  >
                    {SITE_CONFIG.supportEmail}
                  </a>
                </div>
              </div>
              <div className="flex items-start gap-3.5">
                <Mail className="w-5 h-5 text-[#3B82F6] shrink-0 mt-0.5" />
                <div>
                  <p className="text-xs font-medium text-slate-400">
                    Business &amp; partnerships
                  </p>
                  <a
                    href={`mailto:${SITE_CONFIG.partnershipsEmail}`}
                    className="inline-block text-sm font-semibold text-white hover:text-[#3B82F6] transition-colors mt-0.5 break-all"
                  >
                    {SITE_CONFIG.partnershipsEmail}
                  </a>
                </div>
              </div>
              <div className="flex items-start gap-3.5">
                <Phone className="w-5 h-5 text-[#F59E0B] shrink-0 mt-0.5" />
                <div>
                  <p className="text-xs font-medium text-slate-400">Company phone</p>
                  <a
                    href={SITE_CONFIG.supportPhoneHref}
                    className="inline-block text-sm font-semibold text-white hover:text-[#10B948] transition-colors mt-0.5 tabular-nums"
                  >
                    {SITE_CONFIG.supportPhone}
                  </a>
                </div>
              </div>
              <div className="flex items-start gap-3.5">
                <MapPin className="w-5 h-5 text-[#10B948] shrink-0 mt-0.5" />
                <div>
                  <p className="text-xs font-medium text-slate-400">Office location</p>
                  <p className="text-sm font-semibold text-white mt-0.5">
                    {SITE_CONFIG.officeLocation}
                  </p>
                </div>
              </div>
            </div>
            <p className="text-xs text-slate-400 px-1 leading-relaxed">
              Expanding gradually across Nairobi and more Kenyan towns.
            </p>
          </div>

          {/* Form */}
          <div className="lg:col-span-7 rounded-2xl bg-[#0E1522] border border-white/10 p-6 sm:p-8">
            {submitResult ? (
              <div className="py-10 text-center space-y-4">
                <div className="w-12 h-12 rounded-full bg-[#10B948]/15 text-[#10B948] flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-6 h-6" />
                </div>
                <h2 className="text-xl font-bold text-white">
                  {submitResult.status === 'sent' ? 'Message sent!' : 'Message received'}
                </h2>
                <p className="text-sm text-slate-300 max-w-sm mx-auto leading-relaxed">
                  {submitResult.status === 'sent' && (
                    <>
                      Thanks, {name.trim()}. Your message about{' '}
                      <strong className="text-white">{topic}</strong> has been sent to{' '}
                      <strong className="text-white">{SITE_CONFIG.supportEmail}</strong>.
                    </>
                  )}
                  {submitResult.status === 'needs_activation' && (
                    <>
                      Your message was submitted to{' '}
                      <strong className="text-white">{SITE_CONFIG.supportEmail}</strong>.
                      Confirm the one-time activation email sent to that inbox to finish enabling automatic delivery.
                    </>
                  )}
                  {submitResult.status === 'fallback' && (
                    <>
                      We saved your note here, but couldn’t reach the email service right now.
                      Tap below to send directly to{' '}
                      <strong className="text-white">{SITE_CONFIG.supportEmail}</strong>.
                    </>
                  )}
                </p>
                <div
                  className={
                    submitResult.status !== 'sent'
                      ? 'grid grid-cols-2 sm:flex sm:flex-wrap items-center justify-center gap-2.5 sm:gap-3 w-full sm:w-auto'
                      : 'flex items-center justify-center'
                  }
                >
                  {submitResult.status !== 'sent' && (
                    <a
                      href={submitResult.mailtoUrl}
                      className="inline-flex items-center justify-center gap-1.5 sm:gap-2 px-2.5 sm:px-5 py-2.5 rounded-lg border border-white/20 hover:bg-white/[0.06] text-white text-xs sm:text-sm font-semibold transition-colors min-h-[44px] whitespace-nowrap"
                    >
                      <Mail className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#10B948] shrink-0" />
                      <span>Email App</span>
                    </a>
                  )}
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitResult(null);
                      setName('');
                      setEmailOrPhone('');
                      setMessage('');
                    }}
                    className="inline-flex items-center justify-center px-2.5 sm:px-5 py-2.5 rounded-lg bg-[#10B948] hover:bg-[#19c953] text-[#070B12] text-xs sm:text-sm font-semibold transition-colors min-h-[44px] whitespace-nowrap"
                  >
                    <span className="sm:hidden">New message</span>
                    <span className="hidden sm:inline">Send another message</span>
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4" noValidate>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-xs font-medium text-slate-300 mb-1.5"
                    >
                      Your name
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Full name"
                      className="w-full px-3.5 py-2.5 rounded-lg bg-[#070B12] border border-white/12 text-sm text-white placeholder:text-slate-500 focus:border-[#3B82F6] focus:outline-none min-h-[44px]"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="contact-reach"
                      className="block text-xs font-medium text-slate-300 mb-1.5"
                    >
                      Email or phone
                    </label>
                    <input
                      id="contact-reach"
                      type="text"
                      value={emailOrPhone}
                      onChange={(e) => setEmailOrPhone(e.target.value)}
                      placeholder="you@example.com / 07..."
                      className="w-full px-3.5 py-2.5 rounded-lg bg-[#070B12] border border-white/12 text-sm text-white placeholder:text-slate-500 focus:border-[#3B82F6] focus:outline-none min-h-[44px]"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-topic"
                    className="block text-xs font-medium text-slate-300 mb-1.5"
                  >
                    Topic
                  </label>
                  <select
                    id="contact-topic"
                    value={topic}
                    onChange={(e) => setTopic(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-lg bg-[#070B12] border border-white/12 text-sm text-white focus:border-[#3B82F6] focus:outline-none min-h-[44px]"
                  >
                    <option value="Customer Support">Customer Support</option>
                    <option value="Runner Onboarding">Runner Onboarding</option>
                    <option value="Small Business Errands">Small Business Errands</option>
                    <option value="Launch Updates & Press">Launch Updates &amp; Press</option>
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-xs font-medium text-slate-300 mb-1.5"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    rows={5}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="How can we help?"
                    className="w-full px-3.5 py-2.5 rounded-lg bg-[#070B12] border border-white/12 text-sm text-white placeholder:text-slate-500 focus:border-[#3B82F6] focus:outline-none"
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
                  className="px-6 py-3 rounded-lg bg-[#10B948] hover:bg-[#19c953] disabled:opacity-65 disabled:cursor-not-allowed text-[#070B12] text-sm font-bold transition-colors min-h-[44px]"
                >
                  {submitting ? 'Sending message…' : 'Send Message'}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
