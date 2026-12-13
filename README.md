# houstonsuburbsliving.com

Felisha Hennessey's relocation website: town guides, video tours, the Find Your Fit quiz, a blog and lead forms. Built with [Astro](https://astro.build) and hosted on [Netlify](https://netlify.com).

## What's where

| To change… | Edit this file |
| --- | --- |
| Phone, email, license, social links | `src/data/site.ts` |
| Town guides (The Woodlands, Magnolia, Montgomery, Conroe) | `src/data/neighborhoods.ts` |
| Woodlands villages, costs, 90-day checklist | `src/components/WoodlandsExtras.astro` |
| Which videos show on which town page | `src/data/videos.ts` (`pinned`) |
| Home page | `src/pages/index.astro` |
| Quiz questions | `src/pages/find-your-fit.astro` |
| Colors and fonts | `src/styles/global.css` |
| Headshot | `public/images/felisha-hennessey-realtor.jpg` |

**Videos update themselves.** Every time the site rebuilds, it pulls the newest videos from the YouTube channel. A new video lands on the right town page automatically if the town's name is in the title.

## Adding a blog post

Add a Markdown file to `src/content/blog/`. The file name becomes the web address (`my-post.md` → `/blog/my-post/`). Start it like this:

```md
---
title: "Living in Magnolia: 5 Things I Wish I’d Known"
description: "One or two sentences that show up in Google and on the blog page."
date: 2026-12-20
youtube: "NWzMj6m6ZcU"        # optional: the video ID from the YouTube link
towns: ["magnolia"]          # optional: links the post to town guides
---

Your post here. Use ## for headings.
```

Save it to GitHub and Netlify publishes it within a minute or two.

## Going live (one-time setup)

1. **Netlify:** sign up at netlify.com with your GitHub account → *Add new site* → *Import from GitHub* → pick `houstonsuburbsliving`. The settings fill in from `netlify.toml`; click *Deploy*.
2. **Lead emails:** in Netlify, *Site configuration → Forms → Form notifications → Add notification → Email notification*. Add one for the `shortlist` form and one for `find-your-fit`, sending to your Gmail.
3. **Domain:** in Netlify, *Domain management → Add a domain* → `houstonsuburbsliving.com`. Netlify shows the DNS records. In GoDaddy, *My Products → DNS* for the domain: replace the Canva records with Netlify's (an `A` record for `@` and a `CNAME` for `www`). HTTPS turns on automatically within an hour.
4. **Google:** add the site in [Google Search Console](https://search.google.com/search-console) and submit `https://houstonsuburbsliving.com/sitemap-index.xml`. Do the same in [Bing Webmaster Tools](https://www.bing.com/webmasters) (Bing feeds ChatGPT and Copilot search).

## Connect HubSpot

Leads already go to your email. To also add them to HubSpot as contacts:

1. In HubSpot, *Marketing → Forms → Create form* (embedded form). Include the fields **Email, First name, Last name, Phone number, Message**. Name it "Website leads" and publish.
2. Open the form's *Share/Embed* code and copy the `portalId` and `formId` values.
3. In Netlify, *Site configuration → Environment variables*: add `HUBSPOT_PORTAL_ID` and `HUBSPOT_FORM_ID` with those values, then redeploy.

Every form submission is then sent to HubSpot automatically by `netlify/functions/submission-created.mjs`. Quiz answers, timeline, budget and towns go into the contact's Message field.

## Search and AI

Each page tells Google and AI assistants what it is: your agent profile, FAQs, videos, blog posts and breadcrumbs, in schema.org format. `/llms.txt` is a plain-text summary for AI assistants, and `robots.txt` lets every search engine and AI crawler read the site.

## Run it on a computer

```sh
npm install
npm run dev      # preview at http://localhost:4321
npm run build    # build the site into dist/
```
