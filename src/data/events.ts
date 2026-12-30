export type EventType = 'speaker' | 'build' | 'special';
export type EventMode = 'offline' | 'online';

export interface EventSpeaker {
  name: string;
  designation?: string;
  company?: string;
  institution?: string;
  additional?: string;
  organization?: string;
  organizationLink?: string;
  linkedin?: string;
  website?: string;
  topic?: string;
  talk?: string;
  description?: string;
}

export interface EventSession {
  sessionNumber?: number;
  speaker: EventSpeaker;
  title?: string;
  talk?: string;
  description?: string;
}

export interface TechKoodaramEvent {
  id: string;
  slug: string;
  meetupNumber?: number; // undefined for Special Events
  type: EventType;
  typeLabel: 'Speaker Session' | 'Build Day' | 'Special Event';
  title: string;
  date: string;
  isoDate: string;
  time: string;
  schedule?: string;
  venue?: string;
  mode: EventMode;
  organization?: string;
  organizationLink?: string;
  bannerImage?: string;
  bannerImageAlt?: string;
  description?: string;
  speakers?: EventSpeaker[];
  sessions?: EventSession[];
  registrationLink?: string;
  galleryLink?: string;
  blogSlug?: string;
  isUpcoming?: boolean;
}

export const techKoodaramEvents: TechKoodaramEvent[] = [
  // Meet-up #1
  {
    id: 'meetup-1',
    slug: 'meetup-1',
    meetupNumber: 1,
    type: 'speaker',
    typeLabel: 'Speaker Session',
    title: 'Meet-up #1',
    date: 'January 24, 2026 (Saturday)',
    isoDate: '2026-01-24',
    time: '9:30 AM – 1:00 PM IST',
    venue: 'P.S.R Engineering College, Sivakasi',
    mode: 'offline',
    blogSlug: 'techkoodaram-meetup-psr-engineering-college',
    speakers: [
      {
        name: 'Sankara Velu',
        company: 'Aquaconnect',
        linkedin: 'https://www.linkedin.com/in/sankaravelu/',
        website: 'https://www.linkedin.com/company/aquaconnect1/',
        talk: 'Inside Large Language Models: How They Really Work',
      },
      {
        name: 'Nithya Gomathi.G',
        designation: 'III Year – Computer Science & Engineering',
        institution: 'PSR Engineering College, Sivakasi',
        additional: 'Hailing from Sankarankovil',
        linkedin: 'https://www.linkedin.com/in/nithya-gomathi-g-20441730/',
        topic: 'Advanced SQL and Data Analytics using Power BI',
      },
      {
        name: 'Mahendran Kanagaraj',
        linkedin: 'https://www.linkedin.com/in/mahendran-kanagaraj-99248317a/',
        topic: 'Modern React: What’s New & How We Build Faster',
      },
    ],
  },

  // Meet-up #2
  {
    id: 'meetup-2',
    slug: 'meetup-2',
    meetupNumber: 2,
    type: 'build',
    typeLabel: 'Build Day',
    title: 'Meet-up #2',
    date: 'February 28, 2026',
    isoDate: '2026-02-28',
    time: '9:30 AM – 1:00 PM IST',
    venue: 'Vaazhai Incubation Centre, SVCET, Puliyangudi',
    mode: 'offline',
    blogSlug: 'techkoodaram-meetup-2',
    speakers: [],
  },

  // March Special – Women in Tech Webinar Series
  {
    id: 'women-in-tech-march',
    slug: 'women-in-tech-march',
    type: 'special',
    typeLabel: 'Special Event',
    title: 'March Special – Women in Tech Webinar Series',
    schedule: 'Every Saturday in March',
    date: 'Every Saturday in March 2026',
    isoDate: '2026-03-07',
    time: '7:10 PM – 7:40 PM',
    venue: 'Online Sessions',
    mode: 'online',
    blogSlug: 'women-in-tech-march-series-2025',
    bannerImage: '/images/women-in-tech/banner.jpeg',
    bannerImageAlt: 'March Special – Women in Tech Webinar Series Banner',
    sessions: [
      {
        sessionNumber: 1,
        speaker: {
          name: 'Sowmya L R',
          linkedin: 'https://www.linkedin.com/in/sowmyalr/',
          talk: 'Building GuardVision: AI Systems for Privacy Protection',
        },
      },
      {
        sessionNumber: 2,
        speaker: {
          name: 'Reshma Subash',
          linkedin: 'https://www.linkedin.com/in/reshma-subash-17538b191/',
          talk: 'Thriving in the Age of AI: Preparing for the Future of Work',
        },
      },
      {
        sessionNumber: 3,
        speaker: {
          name: 'Avanthika Sampath Kumar',
          designation: 'AI Product Analyst @ Rocket',
          linkedin: 'https://www.linkedin.com/in/avanthika-sampath-kumar-0525231bb/',
          talk: 'Finding Your Voice and Showing Up with Confidence',
          description:
            'Sharing her thoughts and experiences on finding your voice and showing up with confidence.',
        },
      },
    ],
  },

  // Meet-up #3
  {
    id: 'meetup-3',
    slug: 'meetup-3',
    meetupNumber: 3,
    type: 'speaker',
    typeLabel: 'Speaker Session',
    title: 'Meet-up #3',
    date: 'March 28, 2026',
    isoDate: '2026-03-28',
    time: '9:30 AM – 1:00 PM IST',
    venue: 'Vaazhai Incubation Centre, SVCET, Puliyangudi',
    mode: 'offline',
    blogSlug: 'techkoodaram-meetup-3',
    speakers: [
      {
        name: 'Mathumathi V',
        designation: 'DevOps Engineer – ZipStack',
        linkedin: 'https://www.linkedin.com/in/mathumathi-v/',
        topic: 'DevOps: The Niche You Need to Know',
      },
      {
        name: 'Karunya Gunavathy K',
        designation: 'CEO – Kottravai.in & Building Design-Led Livelihoods for Rural Women',
        linkedin: 'https://www.linkedin.com/in/karunyagunavathy/',
        website: 'http://kottravai.in/',
        topic: 'Authority > Popularity',
      },
      {
        name: 'Pooja Mani',
        organization: 'Aram Analytics',
        linkedin: 'https://www.linkedin.com/in/pooja-mani-aa540b255/',
        topic: 'From Words to Workers – The Rise of AI Agents',
      },
    ],
  },


  // April Special
  {
    id: 'labour-laws-april',
    slug: 'labour-laws-april',
    type: 'special',
    typeLabel: 'Special Event',
    title: 'April Special – Labour Laws Session',
    date: 'April 15, 2026',
    isoDate: '2026-04-15',
    time: '7:30 PM IST',
    venue: 'Online',
    mode: 'online',
    blogSlug: 'techkoodaram-labour-laws-session',
    speakers: [
      {
        name: 'Raj Gajendran',
        topic: 'Why don\'t many tech employees engage with labour laws?',
      }
    ],
  },

  // Meet-up #4
  {
    id: 'meetup-4',
    slug: 'meetup-4',
    meetupNumber: 4,
    type: 'build',
    typeLabel: 'Build Day',
    title: 'Meet-up #4',
    date: 'April 25, 2026',
    isoDate: '2026-04-25',
    time: '9:30 AM – 1:00 PM IST',
    venue: 'AAA College, Sivakasi',
    mode: 'offline',
    blogSlug: 'techkoodaram-meetup-4',
    speakers: [],
  },

  // Meet-up #5
  {
    id: 'meetup-5',
    slug: 'meetup-5',
    meetupNumber: 5,
    type: 'speaker',
    typeLabel: 'Speaker Session',
    title: 'Meet-up #5',
    date: 'May 9, 2026',
    isoDate: '2026-05-09',
    time: '7:00 PM – 7:45 PM',
    venue: 'Online',
    mode: 'online',
    blogSlug: 'techkoodaram-meetup-5',
    speakers: [
      {
        name: 'Arivusudar D',
        designation: 'Prompt Engineer',
        linkedin: 'https://www.linkedin.com/in/arivusudar-d-345381146/',
        topic: 'How to Scam Fresh Graduates',
      },
      {
        name: 'Vijay K P',
        designation: 'Solution Engineer – Zoho',
        linkedin: 'https://www.linkedin.com/in/vijay0805/',
        topic: 'From Product to Customer: How SaaS Distribution Really Works',
      },
    ],
  },

  // Meet-up #6
  {
    id: 'meetup-6',
    slug: 'meetup-6',
    meetupNumber: 6,
    type: 'speaker',
    typeLabel: 'Speaker Session',
    title: 'Meet-up #6',
    date: 'June 28, 2026 (Sunday)',
    isoDate: '2026-06-28',
    time: '5:00 PM – 6:00 PM',
    venue: 'Online',
    mode: 'online',
    blogSlug: 'techkoodaram-meetup-6',
    speakers: [
      {
        name: 'Nandakumar Devadoss',
        topic: 'AI in Cybersecurity',
      },
    ],
  },

  // Meet-up #7
  {
    id: 'meetup-7',
    slug: 'meetup-7',
    meetupNumber: 7,
    type: 'speaker',
    typeLabel: 'Speaker Session',
    title: 'Meet-up #7',
    date: 'July 25, 2026',
    isoDate: '2026-07-25',
    time: '9:30 AM – 1:00 PM IST',
    venue: 'RAMCO INSTITUTE OF TECHNOLOGY',
    organization: 'RAMCO INSTITUTE OF TECHNOLOGY',
    organizationLink: 'https://www.linkedin.com/company/ramco-institute-of-technology/',
    mode: 'offline',
    blogSlug: 'techkoodaram-meetup-7',
    speakers: [
      {
        name: 'Srinivasan KB',
        linkedin: 'https://www.linkedin.com/in/srinivasan-kb/',
        talk: 'Anatomy of an MVP: How to Build Less and Ship Faster',
      },
      {
        name: 'Dhanusiya T',
        linkedin: 'https://www.linkedin.com/in/dhanusiya-t-8b6217330/',
        talk: 'The Future is AI: Emerging Technologies Every Student Must Master',
      },
      {
        name: 'Malaiarasu G Raj',
        linkedin: 'https://www.linkedin.com/in/mgraj/',
        talk: 'Building AI Agents That Actually Work',
      },
    ],
  },

  // Meet-up #8
  {
    id: 'meetup-8',
    slug: 'meetup-8',
    meetupNumber: 8,
    type: 'build',
    typeLabel: 'Build Day',
    title: 'Meet-up #8',
    date: 'August 29, 2026',
    isoDate: '2026-08-29',
    time: '9:30 AM – 1:00 PM IST',
    venue: 'Vaazhai Incubation Center, SVCET Campus, Puliyangudi',
    mode: 'offline',
    blogSlug: 'techkoodaram-meetup-8',
    speakers: [],
  },

  // Meet-up #9
  {
    id: 'meetup-9',
    slug: 'meetup-9',
    meetupNumber: 9,
    type: 'speaker',
    typeLabel: 'Speaker Session',
    title: 'Meet-up #9',
    date: 'September 13, 2026 (Sunday)',
    isoDate: '2026-09-13',
    time: '9:30 AM – 1:00 PM IST',
    venue: 'Nanaa Pixels, Sivakasi',
    organization: 'Nanaa Pixels',
    organizationLink: 'https://www.linkedin.com/company/nanaa-pixels/',
    mode: 'offline',
    blogSlug: 'techkoodaram-meetup-9',
    speakers: [
      {
        name: 'Haritha MaduraiVeeran',
        linkedin: 'https://www.linkedin.com/in/haritha-maduraiveeran/',
        talk: 'Building a RAG System Without Vector',
      },
      {
        name: 'Abishek Raj P R',
        linkedin: 'https://www.linkedin.com/in/abishek-raj-p-r-0b09152a3/',
        talk: 'Teaching Compilers to Think Like Hardware',
      },
      {
        name: 'Vennila G',
        linkedin: 'https://www.linkedin.com/in/vennila-g-a1053628a/',
        talk: 'How Does Caching Work in AI?',
      },
    ],
  },
];

/**
 * Returns past events in the exact reverse chronological order requested:
 * Meet-up #9, Meet-up #8, Meet-up #7, Meet-up #6, Meet-up #5,
 * Meet-up #4, Meet-up #3, March Special, Meet-up #2, Meet-up #1
 */
export function getPastEvents(): TechKoodaramEvent[] {
  const reverseOrderIds = [
    'meetup-9',
    'meetup-8',
    'meetup-7',
    'meetup-6',
    'meetup-5',
    'meetup-4',
    'labour-laws-april',
    'meetup-3',
    'women-in-tech-march',
    'meetup-2',
    'meetup-1',
  ];

  return reverseOrderIds
    .map((id) => techKoodaramEvents.find((event) => event.id === id))
    .filter((event): event is TechKoodaramEvent => event !== undefined);
}

/**
 * Returns upcoming events.
 * Cleanly designed so future events can easily be added to techKoodaramEvents
 * or queried dynamically without modifying the page structure.
 */
export function getUpcomingEvents(): TechKoodaramEvent[] {
  return techKoodaramEvents.filter((event) => event.isUpcoming === true);
}

/**
 * Look up an event by its unique slug or id.
 */
export function getEventBySlugOrId(identifier: string): TechKoodaramEvent | undefined {
  return techKoodaramEvents.find(
    (event) => event.slug === identifier || event.id === identifier
  );
}
