// Town guides. Everything here comes from Felisha's own guide and YouTube videos.
// To add a town, copy one entry, change the slug, and it gets its own page at /neighborhoods/<slug>/.

export type Faq = { q: string; a: string };
export type Town = {
  slug: string;
  name: string;
  short: string; // card line
  fitsBest: string;
  metaDescription: string;
  intro: string[];
  favorites: { title: string; body: string }[];
  communityTypes?: string[];
  thingsToDo?: string[];
  schools: string;
  cons: string[];
  communities?: { name: string; body: string }[];
  faqs: Faq[];
};

export const towns: Town[] = [
  {
    slug: 'the-woodlands',
    name: 'The Woodlands',
    short: 'Everything close, mature trees, and things to do at night.',
    fitsBest: 'Everything close and things to do at night',
    metaDescription:
      'Moving to The Woodlands, TX? Every village with a local Realtor’s honest take, what a home really costs, schools, pros and cons, and video tours.',
    intro: [
      'The Woodlands isn’t a city. It’s a master-planned community started in 1974 and divided into villages, each with its own shopping, parks, pools and schools. Where you land changes your commute, your school zoning, your tax rate and the feel of your neighborhood.',
      'I moved my own family here from Southern California in 2022 and I’m raising my kids in Alden Bridge. Time and again, my buyers choose The Woodlands over other suburbs because of everything it puts within reach.',
    ],
    favorites: [
      { title: 'The Waterway and the trolley', body: 'Walk or ride the trolley between dinner, the Waterway and Market Street without moving your car.' },
      { title: 'Hughes Landing', body: 'Restaurants and green space on Lake Woodlands.' },
      { title: 'Concerts at the Pavilion', body: 'Concert nights at the Cynthia Woods Mitchell Pavilion are part of living here.' },
    ],
    schools:
      'Most of The Woodlands is in Conroe ISD. Creekside Park is in Tomball ISD, and part of Sterling Ridge is in Magnolia ISD. Zoning can split one village by street, so I confirm the zoned schools for every home before we tour it.',
    cons: [
      'Traffic, especially around Town Center and I-45 at rush hour',
      'The trees: beautiful shade from the Houston heat, and also leaves, roots and less sun',
      'Humidity',
      'Home style: much of the housing is older, and there’s little to no new construction inside The Woodlands',
    ],
    communities: [
      {
        name: 'Woodhavyn (new construction about 8 minutes away)',
        body: 'Want new construction near The Woodlands? Woodhavyn in Magnolia is about 8 minutes away, with a new road slated for 2027 connecting it to FM 2978 and the back side of The Woodlands. About 600 homes, zoned to Magnolia ISD, with Toll Brothers, Shea Homes and Perry Homes on 40-, 50- and 60-foot homesites.',
      },
    ],
    faqs: [
      { q: 'Is The Woodlands a city?', a: 'No. The Woodlands is a master-planned community started in 1974 and governed by The Woodlands Township. It’s divided into villages, each with its own shopping, parks, pools and school zoning.' },
      { q: 'What school district is The Woodlands in?', a: 'Most homes are in Conroe ISD. Creekside Park is in Tomball ISD and part of Sterling Ridge is in Magnolia ISD. Zoning can change street by street, so confirm the zoned schools for the exact address.' },
      { q: 'Can I buy a new construction home in The Woodlands?', a: 'There’s very little. Most buyers who want new construction look just outside, like Woodhavyn in Magnolia, about 8 minutes away.' },
      { q: 'Which Woodlands village is the newest?', a: 'Creekside Park, opened in 2007. It’s the only village in Harris County and Tomball ISD.' },
      { q: 'Do I get to choose my electricity provider in The Woodlands?', a: 'It depends on your street. Part of The Woodlands is served by Entergy, which is regulated, so you can’t choose. The rest is CenterPoint territory, where you pick your own retail electric company.' },
    ],
  },
  {
    slug: 'magnolia',
    name: 'Magnolia',
    short: 'Land, space and small-town charm.',
    fitsBest: 'Land and a country feel',
    metaDescription:
      'Living in Magnolia, TX: land, space and small-town feel northwest of Houston. Communities, Magnolia ISD, things to do, and the honest cons from a local Realtor.',
    intro: [
      'Magnolia gives you land, space and a small-town feel about 45 miles northwest of downtown Houston. Most Magnolia addresses aren’t actually inside the city, and that’s a big part of the appeal: bigger lots, room for horses, and a country feel with Highway 249 to get you to Houston.',
    ],
    favorites: [
      { title: 'Big lots with easy access', body: 'Real land and room to spread out, with Highway 249 for an easy drive to Houston.' },
      { title: 'The Magnolia Stroll', body: 'Historic downtown Magnolia’s market and community events.' },
      { title: 'Renaissance Festival season', body: 'The Texas Renaissance Festival is the most famous thing in Magnolia. My honest take is in the video.' },
    ],
    communityTypes: ['Master-planned new construction', 'Gated acreage', 'Unrestricted land', 'Equestrian property'],
    thingsToDo: ['The Texas Renaissance Festival', 'Unity Park', 'The Magnolia Stroll', 'Historic downtown Magnolia'],
    schools: 'Most of the area is Magnolia ISD, including Woodhavyn and Kresston. I confirm the zoned schools for every home before we tour it.',
    cons: [
      'FM 1488 traffic',
      'Driving for big shopping and dining',
      'MUD taxes in many new communities, so compare the total tax rate, not just the price',
    ],
    communities: [
      {
        name: 'Woodhavyn',
        body: 'A smaller master-planned community of about 600 homes off Dobbin-Huffsmith Road near Highway 249, about 8 minutes from The Woodlands. A new road slated for 2027 will connect it to FM 2978. Pool, dog park, lake, clubhouse, park and trails. Toll Brothers, Shea Homes and Perry Homes on 40-, 50- and 60-foot homesites, zoned to Magnolia ISD.',
      },
      {
        name: 'Kresston',
        body: 'A Johnson Development community of about 1,400 acres on FM 1486 between Highway 105 and Highway 249, so Lake Conroe is one way and Houston is the other. The mailing address says Montgomery, but it’s zoned to Magnolia ISD. Legends Pointe (pickleball, splash pad, playground) and the Boot House are open now.',
      },
    ],
    faqs: [
      { q: 'How far is Magnolia from Houston?', a: 'About 45 miles northwest of downtown Houston, with Highway 249 as the main route.' },
      { q: 'Is Magnolia, TX a good place for acreage?', a: 'Yes. Magnolia has gated acreage communities, unrestricted land and equestrian property, alongside master-planned new construction.' },
      { q: 'What are the downsides of living in Magnolia?', a: 'FM 1488 traffic, driving for big shopping and dining, and MUD taxes in many new communities.' },
      { q: 'What school district serves Magnolia?', a: 'Most of the area is Magnolia ISD. Confirm the zoned schools for the exact address.' },
    ],
  },
  {
    slug: 'montgomery',
    name: 'Montgomery',
    short: 'Lake Conroe living and historic downtown.',
    fitsBest: 'Lake life and small-town charm',
    metaDescription:
      'Living in Montgomery, TX on Lake Conroe: lake and golf communities, new construction, Montgomery ISD, commute and the honest cons from a local Realtor.',
    intro: [
      'Montgomery sits on the west side of Lake Conroe, about an hour north of downtown Houston, with lake life, golf, a historic small-town downtown and more room to spread out. This tiny town is the birthplace of the Texas flag.',
    ],
    favorites: [
      { title: 'Rolling hills and that breeze', body: 'The land rolls here, and there’s an always-there breeze off the lake.' },
      { title: 'Lake Conroe', body: 'Waterfront restaurants and lake days. You can spend for true waterfront or save and still get lake life.' },
      { title: 'Old-world small-town charm', body: 'Historic downtown Montgomery feels like a small town, because it is one.' },
    ],
    communityTypes: ['Lake and golf communities', 'Master-planned new construction', 'Acreage', 'Equestrian', 'Unrestricted land'],
    thingsToDo: ['Lake Conroe', 'Historic downtown Montgomery', 'Fernland Historical Park', 'Golf', 'Sam Houston National Forest'],
    schools: 'Much of the area is Montgomery ISD, including Two Step Farm. Some Montgomery mailing addresses, like Kresston, are zoned to Magnolia ISD, so I check every address.',
    cons: [
      'Highway 105 traffic',
      'Driving for bigger shopping and medical',
      'The real costs of living on the water',
    ],
    communities: [
      {
        name: 'Two Step Farm',
        body: 'North of FM 1488 between I-45 and Highway 249, close enough to drive into The Woodlands for dinner and a short drive to Lake Conroe. An amphitheater, a dance hall, a goat farm and a farm café. Zoned to Montgomery ISD.',
      },
    ],
    faqs: [
      { q: 'Where is Montgomery, TX?', a: 'On the west side of Lake Conroe, about an hour north of downtown Houston.' },
      { q: 'What kinds of homes are in Montgomery?', a: 'Lake and golf communities, master-planned new construction, acreage, equestrian property and unrestricted land.' },
      { q: 'What are the downsides of living in Montgomery?', a: 'Highway 105 traffic, driving for bigger shopping and medical, and the real costs of owning on the water.' },
      { q: 'Why is Montgomery called the birthplace of the Texas flag?', a: 'Montgomery is known as the birthplace of the Lone Star Flag. It’s one of the stories I cover in my Montgomery video.' },
    ],
  },
  {
    slug: 'conroe',
    name: 'Conroe',
    short: 'New construction and resort-style amenities.',
    fitsBest: 'New construction and resort-style amenities',
    metaDescription:
      'Living in Conroe, TX: new construction communities with lakes and resort-style pools, downtown markets and Grand Central Park, from a local Realtor.',
    intro: [
      'If you want new construction with resort-style amenities north of Houston, Conroe is where I send you first. Newer master-planned communities with lakes and resort-style pools, plus a downtown with real community energy.',
    ],
    favorites: [
      { title: 'Downtown Conroe', body: 'Community markets and events in a downtown that keeps getting better.' },
      { title: 'New construction communities', body: 'Lakes and resort-style pools in the newer master-planned communities.' },
      { title: 'Grand Central Park', body: 'One of my favorite spots in Conroe.' },
    ],
    schools: 'Much of Conroe is in Conroe ISD, but some communities fall in neighboring districts. I confirm the zoned schools for every home before we tour it.',
    cons: [
      'Total tax rates vary a lot between new communities, so compare the full rate, not just the price',
      'I-45 traffic at rush hour',
    ],
    faqs: [
      { q: 'Is Conroe good for new construction?', a: 'Yes. Conroe has many newer master-planned communities, many with lakes and resort-style pools.' },
      { q: 'What school district is Conroe in?', a: 'Much of Conroe is in Conroe ISD, but some communities are in neighboring districts. Confirm the zoned schools for the exact address.' },
    ],
  },
];

export const townBySlug = (slug: string) => towns.find((t) => t.slug === slug)!;
