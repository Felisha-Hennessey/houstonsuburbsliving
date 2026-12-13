// One place for contact details and links. Change something here and it updates everywhere.
export const site = {
  url: 'https://houstonsuburbsliving.com',
  name: 'Houston Suburbs Living',
  title: 'Felisha Hennessey | Relocation Guides North of Houston',
  description:
    'Relocating north of Houston? Free guides to The Woodlands, Magnolia, Montgomery and Conroe from Realtor Felisha Hennessey, who moved her own family here from California in 2022.',
  agent: {
    name: 'Felisha Hennessey',
    jobTitle: 'Realtor',
    license: '764791',
    phoneWork: '832-662-4413',
    phoneCell: '951-207-7154',
    email: 'Felisha@bridgetmooregroup.com',
    photo: '/images/felisha-hennessey-realtor.jpg',
    team: 'Bridget Moore Group',
    brokerage: 'CB&A, Realtors',
    address: {
      street: "10200 Grogan's Mill Rd, Ste 125",
      city: 'The Woodlands',
      region: 'TX',
      zip: '77380',
    },
  },
  links: {
    youtube: 'https://www.youtube.com/@LivingintheHoustonSuburbs',
    youtubeSubscribe: 'https://www.youtube.com/@LivingintheHoustonSuburbs?sub_confirmation=1',
    instagram: 'https://www.instagram.com/felisha_hennessey/',
    har: 'https://www.har.com/felisha-hennessey/agent_Hennfel',
    facebookGroup: 'https://www.facebook.com/groups/1654084789390232/',
    iabs: 'https://www.trec.texas.gov/forms/information-about-brokerage-services/',
    consumerProtection: 'https://www.trec.texas.gov/forms/consumer-protection-notice',
  },
  areasServed: ['The Woodlands', 'Magnolia', 'Montgomery', 'Conroe', 'Spring', 'Shenandoah', 'Tomball', 'Willis'],
};

export const tel = (n: string) => 'tel:+1' + n.replace(/\D/g, '');
