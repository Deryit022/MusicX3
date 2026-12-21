export type Track = {
  id: string; title: string; artist: string; artwork: string; source: 'Audius'|'Internet Archive'|'iTunes';
  audioUrl?: string; externalUrl?: string; duration?: number; genre?: string; playable: boolean;
};
const clean = (v: unknown, fallback = '') => typeof v === 'string' ? v : fallback;
const image = (v: unknown) => clean(v, 'https://placehold.co/600x600/202820/e5eee5?text=MusicX');
const AUDIUS_API = 'https://api.audius.co/v1';
function mapAudius(t: any): Track {
  return { id:`audius-${t.id}`, title:clean(t.title,'Untitled'), artist:clean(t.user?.name,'Unknown artist'), artwork:image(t.artwork?.['480x480'] || t.artwork?.['150x150']), source:'Audius', audioUrl:`${AUDIUS_API}/tracks/${t.id}/stream?app_name=MusicX`, externalUrl:t.permalink ? `https://audius.co${t.permalink.startsWith('/') ? '' : '/'}${t.permalink}` : 'https://audius.co', duration:Number(t.duration)||undefined, genre:clean(t.genre), playable:true };
}
async function audius(q: string): Promise<Track[]> {
  const url = new URL(`${AUDIUS_API}/tracks/search`); url.searchParams.set('query', q); url.searchParams.set('limit','18'); url.searchParams.set('app_name','MusicX');
  const res = await fetch(url, { next: { revalidate: 300 } }); if (!res.ok) throw new Error('Audius search failed');
  const json = await res.json();
  return (json.data ?? []).map(mapAudius);
}
export async function getAudiusTrending(): Promise<Track[]> {
  const url = new URL(`${AUDIUS_API}/tracks/trending`); url.searchParams.set('time','week'); url.searchParams.set('limit','12'); url.searchParams.set('app_name','MusicX');
  const res = await fetch(url, { next: { revalidate: 900 } }); if (!res.ok) throw new Error('Audius trending unavailable');
  const json = await res.json(); return (json.data ?? []).map(mapAudius);
}
async function archive(q: string): Promise<Track[]> {
  const url = new URL('https://archive.org/advancedsearch.php'); url.searchParams.set('q',`(${q.replace(/[+\-!(){}\[\]^"~*?:\\]/g,' ').trim()}) AND mediatype:(audio)`); url.searchParams.set('fl[]','identifier,title,creator'); url.searchParams.set('rows','18'); url.searchParams.set('page','1'); url.searchParams.set('output','json');
  const res = await fetch(url, { next: { revalidate: 600 } }); if (!res.ok) throw new Error('Internet Archive search failed');
  const json = await res.json();
  const docs = json.response?.docs ?? [];
  return docs.map((d: any): Track => ({ id:`archive-${d.identifier}`, title:clean(d.title,'Untitled archive item'), artist:Array.isArray(d.creator)?d.creator.join(', '):clean(d.creator,'Internet Archive contributor'), artwork:`https://archive.org/services/img/${encodeURIComponent(d.identifier)}`, source:'Internet Archive', externalUrl:`https://archive.org/details/${encodeURIComponent(d.identifier)}`, playable:false }));
}
async function itunes(q: string, country: string): Promise<Track[]> {
  const url = new URL('https://itunes.apple.com/search'); url.searchParams.set('term',q); url.searchParams.set('media','music'); url.searchParams.set('entity','song'); url.searchParams.set('limit','18'); url.searchParams.set('country',country);
  const res = await fetch(url, { next: { revalidate: 900 } }); if (!res.ok) throw new Error('iTunes search failed');
  const json = await res.json();
  return (json.results ?? []).map((t: any): Track => ({ id:`itunes-${t.trackId}`, title:clean(t.trackName,'Untitled'), artist:clean(t.artistName,'Unknown artist'), artwork:image(t.artworkUrl100?.replace('100x100bb','600x600bb')), source:'iTunes', audioUrl:clean(t.previewUrl)||undefined, externalUrl:clean(t.trackViewUrl)||clean(t.collectionViewUrl), duration:Number(t.trackTimeMillis)/1000||undefined, genre:clean(t.primaryGenreName), playable:Boolean(t.previewUrl) }));
}
export async function searchAll(query: string, country = 'id') {
  const tasks = await Promise.allSettled([audius(query), archive(query), itunes(query,country)]);
  const names = ['Audius','Internet Archive','iTunes'] as const;
  const results: Track[] = []; const providers: Record<string,{ok:boolean;count:number}> = {};
  tasks.forEach((task,i) => { const name=names[i]; if(task.status==='fulfilled'){ results.push(...task.value); providers[name]={ok:true,count:task.value.length}; } else providers[name]={ok:false,count:0}; });
  return { results, providers };
}
