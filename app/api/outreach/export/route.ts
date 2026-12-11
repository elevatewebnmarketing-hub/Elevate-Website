import { NextResponse } from 'next/server';
import { requireAdmin } from '@/lib/api-auth';
import { exportProspects } from '@/backend/outreach';
import { apiFail } from '@/backend/http';

export async function GET() {
  const authError = await requireAdmin();
  if (authError) return authError;
  try {
    const data = await exportProspects();
    const day = new Date().toISOString().slice(0, 10);
    return new NextResponse(JSON.stringify(data, null, 2), {
      headers: {
        'Content-Type': 'application/json',
        'Content-Disposition': `attachment; filename="elevate-outreach-${day}.json"`,
        'Cache-Control': 'no-store',
      },
    });
  } catch (error) {
    return apiFail(error, 'Export prospects');
  }
}
