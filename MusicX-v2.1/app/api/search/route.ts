import { NextRequest, NextResponse } from 'next/server';
import { searchAll } from '@/lib/providers';
export const runtime = 'nodejs';
export async function GET(req: NextRequest) {
  const query = (req.nextUrl.searchParams.get('q') || '').trim();
  const country = (req.nextUrl.searchParams.get('country') || 'id').toLowerCase();
  if (query.length < 2) return NextResponse.json({ error: 'Masukkan minimal 2 karakter.' }, { status: 400 });
  if (query.length > 100) return NextResponse.json({ error: 'Pencarian terlalu panjang.' }, { status: 400 });
  try { const data = await searchAll(query, /^[a-z]{2}$/.test(country) ? country : 'id'); return NextResponse.json(data, { headers: { 'Cache-Control': 's-maxage=180, stale-while-revalidate=600' } }); }
  catch { return NextResponse.json({ error: 'Layanan pencarian sedang bermasalah.' }, { status: 502 }); }
}
