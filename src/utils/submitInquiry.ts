import { SITE_CONFIG } from '../config/site';

export interface InquirySubmission {
  subject: string;
  fields: Record<string, string>;
}

export interface SubmissionResult {
  status: 'sent' | 'needs_activation' | 'fallback';
  mailtoUrl: string;
  detailMessage?: string;
}

export function buildMailtoUrl({ subject, fields }: InquirySubmission): string {
  const bodyLines = Object.entries(fields).map(([key, value]) => `${key}: ${value}`);
  const body = bodyLines.join('\n');
  return `mailto:${SITE_CONFIG.supportEmail}?subject=${encodeURIComponent(
    subject
  )}&body=${encodeURIComponent(body)}`;
}

/**
 * Sends customer launch notifications, runner waitlist entries, and contact
 * inquiries directly to theeremalogistics@gmail.com via FormSubmit's AJAX API,
 * with a pre-filled mailto fallback if the network request cannot complete.
 */
export async function submitInquiryEmail(
  submission: InquirySubmission
): Promise<SubmissionResult> {
  const mailtoUrl = buildMailtoUrl(submission);
  const endpoint = SITE_CONFIG.formSubmissionEndpoint;

  try {
    const response = await fetch(endpoint, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify({
        _subject: submission.subject,
        _template: 'table',
        _captcha: 'false',
        ...submission.fields,
      }),
    });

    const data = await response.json().catch(() => null);
    const messageText = typeof data?.message === 'string' ? data.message : '';

    if (response.ok && data && (data.success === true || data.success === 'true')) {
      return {
        status: 'sent',
        mailtoUrl,
        detailMessage: messageText,
      };
    }

    if (/activat|confirm/i.test(messageText)) {
      return {
        status: 'needs_activation',
        mailtoUrl,
        detailMessage: messageText,
      };
    }

    return {
      status: 'fallback',
      mailtoUrl,
      detailMessage: messageText,
    };
  } catch {
    return {
      status: 'fallback',
      mailtoUrl,
    };
  }
}
