import { publicPath } from './activity';
export const ENQUIRY_STARTS = {
  whatsapp: 'WhatsApp link clicked',
  booking: 'Booking link clicked',
  scheduled: 'Calendly reported a scheduled call',
  form: 'Enquiry form started',
  checker: 'AI checker link clicked',
} as const;

export function trackEnquiryStart(kind: keyof typeof ENQUIRY_STARTS, id?: string) {
  if (typeof window === 'undefined') return;
  const page = window.location.pathname;
  if (!publicPath(page)) return;
  try {
    const body = JSON.stringify({ kind, page, id: id ?? crypto.randomUUID() });
    void fetch('/api/enquiry-start', {
      method: 'POST', headers: {'Content-Type':'application/json'}, body,
      keepalive: true, credentials:'omit', referrerPolicy:'origin',
    }).catch(() => {});
  } catch { /* A failed alert must never interrupt contact. */ }
}
