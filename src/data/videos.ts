import all from './videos.json';

export type Video = { id: string; title: string; published: string; description: string };
export const videos: Video[] = all;

// Which videos show on which town page. "pinned" videos come first, in this order (the first one
// is the big video at the top of the page). New uploads are added automatically when the town is in the title.
const pinned: Record<string, string[]> = {
  'the-woodlands': ['tCxMdtEYniA', '67iH8ssn-Fo', 'nIhV_4VCLXo', 'rJL6KfeP0fs', 'DdgbGYEgHm4'],
  magnolia: ['NWzMj6m6ZcU', 'h52RgGeAuzI', 'rJL6KfeP0fs', 'DdgbGYEgHm4'],
  montgomery: ['rPd6xavFyyk', '-W-5kAX9kSQ', 'a6T3vbb98bM'],
  conroe: [],
};
const match: Record<string, RegExp> = {
  'the-woodlands': /woodlands/i,
  magnolia: /magnolia/i,
  montgomery: /montgomery/i,
  conroe: /\bconroe\b/i,
};
export const overviewId = 'HdSJlnT523s'; // Best Suburbs North of Houston: all 4 towns

export function videosFor(slug: string): Video[] {
  const ids = [...(pinned[slug] ?? [])];
  for (const v of videos) {
    const t = v.title.replace(/lake conroe/gi, '');
    if (v.id !== overviewId && match[slug]?.test(slug === 'conroe' ? t : v.title) && !ids.includes(v.id)) ids.push(v.id);
  }
  ids.push(overviewId);
  return ids.map((id) => videos.find((v) => v.id === id)).filter((v): v is Video => !!v);
}
