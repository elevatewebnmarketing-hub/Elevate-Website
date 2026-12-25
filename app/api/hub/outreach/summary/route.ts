import { NextResponse } from 'next/server';
import { requireHub } from '@/backend/hub-auth';
import { apiFail } from '@/backend/http';
import { outreachSummary } from '@/backend/outreach';

export async function GET(request: Request) {
  const denied = requireHub(request);
  if (denied) return denied;
  try {
    return NextResponse.json(await outreachSummary(new Date().toISOString().slice(0, 10)));
  } catch (error) {
    return apiFail(error, 'Outreach summary');
  }
}
