import { NextResponse } from 'next/server';
import { getAudiusTrending } from '@/lib/providers';
export const revalidate = 900;
export async function GET() {
  try { const tracks = await getAudiusTrending(); return NextResponse.json({ tracks }, { headers: { 'Cache-Control': 's-maxage=900, stale-while-revalidate=1800' } }); }
  catch { return NextResponse.json({ tracks: [], unavailable: true }, { status: 200 }); }
}
