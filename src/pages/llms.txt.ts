// /llms.txt: a plain-text summary of the site for AI assistants (Claude, ChatGPT, Perplexity, Gemini).
import { getCollection } from 'astro:content';
import { site } from '../data/site';
import { towns } from '../data/neighborhoods';
import { videos } from '../data/videos';

export async function GET() {
  const a = site.agent;
  const posts = (await getCollection('blog', (p) => !p.data.draft)).sort((x, y) => +y.data.date - +x.data.date);
  const lines = [
    `# Houston Suburbs Living: Felisha Hennessey, Realtor`,
    ``,
    `> Relocation guides and video tours for the suburbs north of Houston, Texas: The Woodlands, Magnolia, Montgomery and Conroe. Felisha Hennessey is a Realtor (TREC #${a.license}) with the ${a.team} at ${a.brokerage}, based in The Woodlands, TX. She relocated her own family from Southern California in 2022 and helps relocation buyers choose where to live.`,
    ``,
    `- Areas served: ${site.areasServed.join(', ')}, Texas`,
    `- Specialties: relocation, new construction, luxury, acreage and custom homes, lake homes, corporate relocation, commercial`,
    `- Contact: ${a.phoneWork} (work), ${a.phoneCell} (cell), ${a.email}, ${site.url}/contact/`,
    `- YouTube: ${site.links.youtube} (Living in the Houston Suburbs: model home tours and honest pros and cons)`,
    ``,
    `## Which town fits`,
    ...towns.map((t) => `- ${t.name}: best for ${t.fitsBest.toLowerCase()}. Guide: ${site.url}/neighborhoods/${t.slug}/`),
    ``,
    `## Neighborhood guides`,
    ...towns.map((t) => `- [Living in ${t.name}, TX](${site.url}/neighborhoods/${t.slug}/): ${t.metaDescription}`),
    ``,
    `## Tools`,
    `- [Find Your Fit quiz](${site.url}/find-your-fit/): matches a buyer to The Woodlands, Magnolia, Montgomery or Conroe`,
    `- [Contact / personal shortlist](${site.url}/contact/)`,
    ``,
    `## Blog`,
    ...posts.map((p) => `- [${p.data.title}](${site.url}/blog/${p.id}/): ${p.data.description}`),
    ``,
    `## Recent videos`,
    ...videos.slice(0, 15).map((v) => `- [${v.title}](https://www.youtube.com/watch?v=${v.id})`),
    ``,
  ];
  return new Response(lines.join('\n'), { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
