import { NextResponse } from 'next/server';
export const revalidate = 900;
export async function GET() {
  try {
    const res = await fetch('https://de1.api.radio-browser.info/json/stations/topclick/12', { next: { revalidate: 900 }, headers: { 'User-Agent': 'MusicX/2.1' } });
    if (!res.ok) throw new Error('Radio directory unavailable');
    const rows = await res.json();
    return NextResponse.json((rows ?? []).map((r: any) => ({ id:r.stationuuid, name:r.name, country:r.country, genre:r.tags, url:r.url_resolved || r.url, favicon:r.favicon })), { headers: { 'Cache-Control': 's-maxage=900, stale-while-revalidate=1800' } });
  } catch { return NextResponse.json({ error: 'Radio Browser belum bisa diakses.' }, { status: 502 }); }
}
