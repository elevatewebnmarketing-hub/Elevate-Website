'use client';

import { useEffect } from 'react';
import { trackEnquiryStart } from '@/lib/enquiry-start';
import Script from 'next/script';
import { tiktokContentParams, trackTikTokEvent } from '@/lib/tiktok';

export default function CalendlyBadge() {
  useEffect(() => {
    const link = document.createElement('link');
    link.rel = 'stylesheet';
    link.href = 'https://assets.calendly.com/assets/external/widget.css';
    document.head.appendChild(link);
  }, []);

  // A completed Calendly booking is the deepest conversion -> Purchase.
  useEffect(() => {
    const confirmations = new Set<string>();
    function onMessage(event: MessageEvent) {
      if (
        event.origin === 'https://calendly.com' &&
        (event.data as { event?: string })?.event === 'calendly.event_scheduled'
      ) {
        const embedded = Array.from(document.querySelectorAll('iframe')).some(frame =>
          frame.contentWindow === event.source && frame.src.startsWith('https://calendly.com/elevatewebnmarketing/'));
        if (!embedded) return;
        const uri = event.data?.payload?.event?.uri;
        const eventId = typeof uri === 'string' ? uri.match(/scheduled_events\/([a-f0-9-]{36})$/i)?.[1] : undefined;
        if (eventId && confirmations.has(eventId)) return;
        if (eventId) confirmations.add(eventId);
        trackEnquiryStart('scheduled');
        trackTikTokEvent('Purchase', {
          ...tiktokContentParams('discovery-call', 'Discovery Call'),
          currency: 'GBP',
          value: 0,
        });
      }
    }

    window.addEventListener('message', onMessage);
    return () => window.removeEventListener('message', onMessage);
  }, []);

  return (
    <Script
      src="https://assets.calendly.com/assets/external/widget.js"
      strategy="lazyOnload"
    />
  );
}
