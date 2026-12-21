import { NextResponse } from 'next/server';
import { Resend } from 'resend';
import { readBoundedJson } from '@/lib/bounded-json';
import { ENQUIRY_STARTS } from '@/lib/enquiry-start';

import { publicPath } from '@/lib/activity';
import { record } from '@/backend/activity';
import { clientIp, rateOk } from '@/backend/notify';

function sameOrigin(request: Request) {
  const h = request.headers;
  const origin = h.get('origin');
  const host = h.get('x-forwarded-host') ?? h.get('host');
  if (!origin || !host || (h.has('sec-fetch-site') && h.get('sec-fetch-site') !== 'same-origin')) return false;
  try {
    const url = new URL(origin);
    const protocol = h.get('x-forwarded-proto');
    return url.host === host && (url.protocol === 'https:' || url.protocol === 'http:') &&
      (!protocol || url.protocol === `${protocol}:`);
  } catch {
    return false;
  }
}

export async function POST(request: Request) {
  if (!sameOrigin(request)) {
    return NextResponse.json({ error: 'Request origin is not allowed.' }, { status: 403 });
  }

  if (!rateOk('activity:' + clientIp(request.headers), 30, 60_000)) return new NextResponse(null, {status:429});
  const parsed = await readBoundedJson(request, 384);
  if ('response' in parsed) return parsed.response;
  const {kind,page,id} = parsed.body;
  if (Object.keys(parsed.body).length !== 3 || typeof kind !== 'string' ||
      !Object.hasOwn(ENQUIRY_STARTS,kind) || !publicPath(page) ||
      typeof id !== 'string' || !/^[a-f0-9]{8}-(?:[a-f0-9]{4}-){3}[a-f0-9]{12}$/i.test(id)) {
    return new NextResponse(null,{status:400});
  }
  const action = kind as keyof typeof ENQUIRY_STARTS;
  const saved = await record(action,page,id);
  if (action === 'checker') return new NextResponse(null,{status:saved === 'unavailable' ? 503 : 204});
  const key = process.env.RESEND_API_KEY;
  if (!key) return new NextResponse(null,{status:503});
  const label = ENQUIRY_STARTS[action];
  const detail = action === 'scheduled' ? 'Check Calendly for the booking details and current status.' :
    'This action does not establish that a message was sent, a form was submitted or a call was booked.';
  try {
    const {error} = await new Resend(key).emails.send({
      from: process.env.RESEND_FROM_EMAIL ?? 'onboarding@resend.dev',
      to: process.env.ENQUIRY_ALERT_TO || 'hello@elevatewebandmarketing.com',
      subject: label + ' · ' + page,
      text: [label, 'Page: https://www.elevatewebandmarketing.com' + page, detail].join('\n'),
    }, {idempotencyKey:'elevate-activity-' + id});
    return new NextResponse(null,{status:error || saved === 'unavailable' ? 503 : 204});
  } catch { return new NextResponse(null,{status:503}); }
}
