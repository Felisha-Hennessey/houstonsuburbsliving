// Pulls the latest videos from the YouTube channel's public feed into src/data/videos.json.
// Runs before every build, so a redeploy picks up new uploads. If YouTube can't be reached,
// the existing file is kept and the build carries on.
import { readFile, writeFile } from 'node:fs/promises';

const CHANNEL_ID = 'UCamzCW63AvK8KJVRDKk2OAQ';
const FILE = new URL('../src/data/videos.json', import.meta.url);

const decode = (s) => s.replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>');
const pick = (xml, tag) => (xml.match(new RegExp(`<${tag}[^>]*>([\\s\\S]*?)</${tag}>`)) || [])[1]?.trim() ?? '';

let existing = [];
try { existing = JSON.parse(await readFile(FILE, 'utf8')); } catch {}

try {
  const res = await fetch(`https://www.youtube.com/feeds/videos.xml?channel_id=${CHANNEL_ID}`, { signal: AbortSignal.timeout(15000) });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  const xml = await res.text();
  const fresh = [...xml.matchAll(/<entry>([\s\S]*?)<\/entry>/g)].map(([, e]) => ({
    id: pick(e, 'yt:videoId'),
    title: decode(pick(e, 'title')),
    published: pick(e, 'published'),
    description: decode(pick(e, 'media:description')).split('\n').find((l) => l.trim()) ?? '',
  })).filter((v) => v.id);
  // Keep older videos the feed no longer lists (it only returns the newest 15).
  const byId = new Map(existing.map((v) => [v.id, v]));
  for (const v of fresh) byId.set(v.id, { ...byId.get(v.id), ...v });
  const all = [...byId.values()].sort((a, b) => b.published.localeCompare(a.published));
  await writeFile(FILE, JSON.stringify(all, null, 2) + '\n');
  console.log(`sync-videos: ${all.length} videos (${fresh.length} from feed)`);
} catch (err) {
  console.warn(`sync-videos: kept existing list (${existing.length} videos): ${err.message}`);
}
