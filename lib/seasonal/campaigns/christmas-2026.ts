import type { SeasonalCampaign } from '../types';

export const christmas2026: SeasonalCampaign = {
  slug: 'christmas',
  theme: 'christmas',

  // Live through the end of Dec 31 everywhere in the U.S. (Hawaii is the last
  // time zone to reach midnight).
  startsAt: '2026-12-01T00:00:00-05:00',
  endsAt: '2027-01-01T00:00:00-10:00',

  shareImage: {
    path: '/og/christmas-2026.png',
    alt: 'Share the Gift of Giving: Christmas giving and volunteer resources from America First',
  },

  navLabel: 'Christmas Giving',

  banner: {
    eyebrow: 'Christmas 2026',
    title: 'Share the Gift of Giving',
    text: 'Find trusted ways to give, volunteer, and bring hope to families across America this Christmas.',
    cta: 'Find Ways to Give',
  },

  page: {
    metaTitle: 'Christmas Giving & Volunteer Resources',
    metaDescription:
      'Nationwide Christmas giving and volunteer programs, local opportunities, and tools to verify charities before you give.',
    eyebrow: 'Christmas Giving & Volunteer Resources',
    heading: 'Share the Gift of Giving',
    subheading:
      "The true spirit of Christmas is found in kindness, generosity, and love for our neighbors. Inspired by Christ's example, explore these organizations and opportunities to bring hope, provide for those in need, and make Christmas brighter for families and individuals across America.",
    disclaimerTitle: 'External Links Disclaimer',
    disclaimer:
      'America First provides these third-party links as a public resource to help individuals discover charitable organizations and opportunities to serve those in need. America First does not own, operate, endorse, or control these external websites and assumes no responsibility for their content, accuracy, practices, or services. Users access these resources at their own discretion and are encouraged to independently verify each organization before donating or participating.',
    closingEyebrow: 'From all of us at America First',
    closingHeading: 'Merry Christmas',
    closingText:
      'A single gift, meal, or hour of service can change someone’s Christmas. Thank you for lifting your neighbors this season.',
  },

  sections: [
    {
      id: 'nationwide',
      heading: 'Nationwide Christmas Giving & Volunteer Programs',
      badge: 'Give & Volunteer',
      resources: [
        {
          id: 'toys-for-tots',
          title: 'Marine Toys for Tots',
          url: 'https://www.toysfortots.org/',
          description:
            'Collects and distributes new toys to children from families experiencing financial hardship. Visitors can donate toys, volunteer, organize toy drives, and find their local campaign.',
          icon: 'gift',
        },
        {
          id: 'salvation-army-christmas',
          title: 'The Salvation Army – Christmas Giving',
          url: 'https://www.salvationarmyusa.org/holiday-giving/',
          description:
            'Provides Christmas assistance through Angel Tree, connecting donors with children who need gifts. Visitors can also volunteer as Red Kettle bell ringers, donate toys, and support Christmas meals.',
          icon: 'bell',
        },
        {
          id: 'usps-operation-santa',
          title: 'USPS Operation Santa',
          url: 'https://www.uspsoperationsanta.com/',
          description:
            'Allows people to adopt letters written to Santa by children and families and purchase gifts from their wish lists.',
          icon: 'letter',
        },
        {
          id: 'feeding-america',
          title: 'Feeding America – Holiday Volunteering',
          url: 'https://www.feedingamerica.org/take-action/volunteer/holidays',
          description:
            'Connects volunteers with food banks and holiday food assistance programs. Opportunities include preparing meals, organizing food donations, packing holiday food boxes, and helping families facing hunger.',
          icon: 'meal',
        },
        {
          id: 'giving-machines',
          title: 'Light the World Giving Machines',
          url: 'https://www.churchofjesuschrist.org/welcome/christmas/light-the-world/giving-machine',
          description:
            'Red Giving Machine kiosks from The Church of Jesus Christ of Latter-day Saints let people purchase charitable gifts such as meals, clean water, clothing, and school supplies through participating nonprofit organizations. Search for Giving Machine locations by city, ZIP code, or address. The initiative operates nationwide and internationally.',
          icon: 'star',
        },
      ],
    },
    {
      id: 'local',
      heading: 'Find Christmas Opportunities Near You',
      badge: 'Local',
      resources: [
        {
          id: 'toys-for-tots-local',
          title: 'Toys for Tots – Find Your Local Campaign',
          url: 'https://www.toysfortots.org/find-your-local-chapter/',
          description:
            'Search by state, city, or county to find local toy drives, volunteer opportunities, donation locations, and Christmas assistance programs.',
          icon: 'map',
        },
        {
          id: 'salvation-army-local',
          title: 'The Salvation Army – Holiday Giving',
          url: 'https://www.salvationarmyusa.org/holiday-giving/',
          description:
            'Find ways to participate in Angel Tree and Red Kettle campaigns in local communities, supporting Christmas gifts, meals, and seasonal volunteer opportunities.',
          icon: 'map',
        },
      ],
    },
    {
      id: 'verify',
      heading: 'Verify a Charity Before You Give',
      badge: 'Charity Verification',
      resources: [
        {
          id: 'charity-navigator',
          title: 'Charity Navigator',
          url: 'https://www.charitynavigator.org/',
          description:
            'Helps donors research nonprofit organizations, examine financial health, and review accountability and transparency information.',
          icon: 'shield',
        },
        {
          id: 'bbb-give',
          title: 'BBB Give.org',
          url: 'https://give.org/',
          description:
            'Provides independent charity accountability reports based on standards covering governance, finances, and transparency.',
          icon: 'shield',
        },
        {
          id: 'charitywatch',
          title: 'CharityWatch',
          url: 'https://www.charitywatch.org/',
          description:
            'Researches charitable organizations and evaluates financial efficiency, fundraising practices, and accountability.',
          icon: 'shield',
        },
      ],
    },
  ],
};
