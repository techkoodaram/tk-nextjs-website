export interface SpeakerSessionRecord {
  eventId: string;
  eventTitle: string;
  meetupNumber?: number;
  talk: string;
}

export interface SpeakerProfile {
  id: string;
  name: string;
  image: string;
  hasVerifiedPhoto: boolean;
  objectPosition?: string;
  linkedinUrl?: string;
  meetupNumbers: number[];
  sessions?: SpeakerSessionRecord[];
  imageSource?: string;
}

export const SPEAKER_PLACEHOLDER_IMAGE = '/images/our-speakers/placeholder.svg';

/**
 * Centralized TechKoodaram Speakers Registry (Meet-up #1 through Meet-up #9).
 *
 * Adding a new speaker:
 * - Append a new entry with `id`, `name`, `image`, `hasVerifiedPhoto`, `meetupNumbers`,
 *   and optional `linkedinUrl`, `sessions`, and `imageSource`.
 * - If an existing speaker returns for a future meetup, update their `meetupNumbers`
 *   and `sessions` array here rather than creating a duplicate entry.
 */
export const communitySpeakers: SpeakerProfile[] = [
  // Meet-up #1 (January 24, 2026)
  {
    id: 'sankara-velu',
    name: 'Sankara Velu',
    image: '/images/our-speakers/sankara-velu.jpg',
    hasVerifiedPhoto: true,
    objectPosition: 'center 20%',
    linkedinUrl: 'https://www.linkedin.com/in/sankaravelu/',
    meetupNumbers: [1],
    sessions: [
      {
        eventId: 'meetup-1',
        eventTitle: 'Meet-up #1',
        meetupNumber: 1,
        talk: 'Inside Large Language Models: How They Really Work',
      },
    ],
    imageSource:
      'Official TechKoodaram Meet-up #1 photo (public/images/meet-one/sankar-explains-about-llm.jpeg)',
  },
  {
    id: 'nithya-gomathi-g',
    name: 'Nithya Gomathi G',
    image: '/images/members/nithya-gomathi-g.jpeg',
    hasVerifiedPhoto: true,
    objectPosition: 'center 18%',
    linkedinUrl: 'https://www.linkedin.com/in/nithya-gomathi-g-20441730/',
    meetupNumbers: [1],
    sessions: [
      {
        eventId: 'meetup-1',
        eventTitle: 'Meet-up #1',
        meetupNumber: 1,
        talk: 'Advanced SQL and Data Analytics using Power BI',
      },
    ],
    imageSource:
      'Official TechKoodaram member portrait (public/images/members/nithya-gomathi-g.jpeg)',
  },
  {
    id: 'mahendran-kanagaraj',
    name: 'Mahendran Kanagaraj',
    image: '/images/our-speakers/mahendran-kanagaraj.jpg',
    hasVerifiedPhoto: true,
    objectPosition: 'center 20%',
    linkedinUrl: 'https://www.linkedin.com/in/mahendran-kanagaraj-99248317a/',
    meetupNumbers: [1],
    sessions: [
      {
        eventId: 'meetup-1',
        eventTitle: 'Meet-up #1',
        meetupNumber: 1,
        talk: 'Modern React: What’s New & How We Build Faster',
      },
    ],
    imageSource:
      'Official TechKoodaram Meet-up #1 photo (public/images/meet-one/mahendran-explains-about-react.jpeg)',
  },

  // March Special – Women in Tech Webinar Series (March 2026)
  {
    id: 'sowmya-lr',
    name: 'Sowmya L R',
    image: '/images/our-speakers/sowmya-lr.jpg',
    hasVerifiedPhoto: true,
    objectPosition: 'center 20%',
    linkedinUrl: 'https://www.linkedin.com/in/sowmyalr/',
    meetupNumbers: [],
    sessions: [
      {
        eventId: 'women-in-tech-march',
        eventTitle: 'March Special – Women in Tech Webinar Series',
        talk: 'Building GuardVision: AI Systems for Privacy Protection',
      },
    ],
    imageSource:
      'Official TechKoodaram speaker graphic (public/images/women-in-tech/sowmya-lr.jpeg)',
  },
  {
    id: 'reshma-subash',
    name: 'Reshma Subash',
    image: '/images/our-speakers/reshma-subash.jpg',
    hasVerifiedPhoto: true,
    objectPosition: 'center 20%',
    linkedinUrl: 'https://www.linkedin.com/in/reshma-subash-17538b191/',
    meetupNumbers: [],
    sessions: [
      {
        eventId: 'women-in-tech-march',
        eventTitle: 'March Special – Women in Tech Webinar Series',
        talk: 'Thriving in the Age of AI: Preparing for the Future of Work',
      },
    ],
    imageSource:
      'Official TechKoodaram speaker graphic (public/images/women-in-tech/reshma-subash.jpeg)',
  },
  {
    id: 'avanthika-sampath-kumar',
    name: 'Avanthika Sampath Kumar',
    image: '/images/our-speakers/avanthika-sampath-kumar.jpg',
    hasVerifiedPhoto: true,
    objectPosition: 'center 20%',
    linkedinUrl:
      'https://www.linkedin.com/in/avanthika-sampath-kumar-0525231bb/',
    meetupNumbers: [],
    sessions: [
      {
        eventId: 'women-in-tech-march',
        eventTitle: 'March Special – Women in Tech Webinar Series',
        talk: 'Finding Your Voice and Showing Up with Confidence',
      },
    ],
    imageSource:
      'Official TechKoodaram speaker graphic (public/images/women-in-tech/avanthika-sampath-kumar.jpeg)',
  },

  // Meet-up #3 (March 28, 2026)
  {
    id: 'mathumathi-v',
    name: 'Mathumathi V',
    image: '/images/members/mathumathi-v.jpeg',
    hasVerifiedPhoto: true,
    objectPosition: 'center 20%',
    linkedinUrl: 'https://www.linkedin.com/in/mathumathi-v/',
    meetupNumbers: [3],
    sessions: [
      {
        eventId: 'meetup-3',
        eventTitle: 'Meet-up #3',
        meetupNumber: 3,
        talk: 'DevOps: The Niche You Need to Know',
      },
    ],
    imageSource:
      'Official TechKoodaram member portrait (public/images/members/mathumathi-v.jpeg)',
  },
  {
    id: 'karunya-gunavathy-k',
    name: 'Karunya Gunavathy K',
    image: '/images/our-speakers/karunya-gunavathy.jpg',
    hasVerifiedPhoto: true,
    objectPosition: 'center 20%',
    linkedinUrl: 'https://www.linkedin.com/in/karunyagunavathy/',
    meetupNumbers: [3],
    sessions: [
      {
        eventId: 'meetup-3',
        eventTitle: 'Meet-up #3',
        meetupNumber: 3,
        talk: 'Authority > Popularity',
      },
    ],
    imageSource:
      'Official TechKoodaram speaker graphic (public/images/women-in-tech/karunya-gunavathy.jpeg)',
  },
  {
    id: 'pooja-mani',
    name: 'Pooja Mani',
    image: '/images/our-speakers/pooja-mani.jpg',
    hasVerifiedPhoto: true,
    objectPosition: 'center 20%',
    linkedinUrl: 'https://www.linkedin.com/in/pooja-mani-aa540b255/',
    meetupNumbers: [3],
    sessions: [
      {
        eventId: 'meetup-3',
        eventTitle: 'Meet-up #3',
        meetupNumber: 3,
        talk: 'From Words to Workers – The Rise of AI Agents',
      },
    ],
    imageSource:
      'Official TechKoodaram speaker graphic (public/images/women-in-tech/pooja-mani.jpeg)',
  },

  // April Special – Labour Laws Session (April 15, 2026)
  {
    id: 'raj-gajendran',
    name: 'Raj Gajendran',
    image: '/images/our-speakers/raj-gajendran.jpg',
    hasVerifiedPhoto: true,
    objectPosition: 'center 20%',
    meetupNumbers: [],
    sessions: [
      {
        eventId: 'labour-laws-april',
        eventTitle: 'April Special – Labour Laws Session',
        talk: "Why don't many tech employees engage with labour laws?",
      },
    ],
    imageSource: 'Provided directly by TechKoodaram team (Raj Gajendran portrait)',
  },

  // Meet-up #5 (May 9, 2026)
  {
    id: 'arivusudar-d',
    name: 'Arivusudar D',
    image: '/images/our-speakers/arivusudar-d.jpg',
    hasVerifiedPhoto: true,
    objectPosition: 'center 20%',
    linkedinUrl: 'https://www.linkedin.com/in/arivusudar-d-345381146/',
    meetupNumbers: [5],
    sessions: [
      {
        eventId: 'meetup-5',
        eventTitle: 'Meet-up #5',
        meetupNumber: 5,
        talk: 'How to Scam Fresh Graduates',
      },
    ],
    imageSource: 'Provided directly by TechKoodaram team (Arivusudar D speaking photo)',
  },
  {
    id: 'vijay-kp',
    name: 'Vijay K P',
    image: '/images/members/vijay-kp.jpeg',
    hasVerifiedPhoto: true,
    objectPosition: 'center 20%',
    linkedinUrl: 'https://www.linkedin.com/in/vijay0805/',
    meetupNumbers: [5],
    sessions: [
      {
        eventId: 'meetup-5',
        eventTitle: 'Meet-up #5',
        meetupNumber: 5,
        talk: 'From Product to Customer: How SaaS Distribution Really Works',
      },
    ],
    imageSource:
      'Official TechKoodaram member portrait (public/images/members/vijay-kp.jpeg)',
  },

  // Meet-up #6 (June 28, 2026)
  {
    id: 'nandakumar-devadoss',
    name: 'Nandakumar Devadoss',
    image: '/images/our-speakers/nandakumar-devadoss-portrait.jpg',
    hasVerifiedPhoto: true,
    objectPosition: 'center 6%',
    meetupNumbers: [6],
    sessions: [
      {
        eventId: 'meetup-6',
        eventTitle: 'Meet-up #6',
        meetupNumber: 6,
        talk: 'AI in Cybersecurity',
      },
    ],
    imageSource: 'Provided directly by TechKoodaram team (Nandakumar Devadoss portrait)',
  },

  // Meet-up #7 (July 25, 2026)
  {
    id: 'srinivasan-kb',
    name: 'Srinivasan KB',
    image: '/images/our-speakers/srinivasan-kb.jpg',
    hasVerifiedPhoto: true,
    objectPosition: 'center 20%',
    linkedinUrl: 'https://www.linkedin.com/in/srinivasan-kb/',
    meetupNumbers: [7],
    sessions: [
      {
        eventId: 'meetup-7',
        eventTitle: 'Meet-up #7',
        meetupNumber: 7,
        talk: 'Anatomy of an MVP: How to Build Less and Ship Faster',
      },
    ],
    imageSource:
      'Speaker official personal website (https://srinivasan.online/images/avatars/srinivasan_kb.png)',
  },
  {
    id: 'dhanusiya-t',
    name: 'Dhanusiya T',
    image: '/images/our-speakers/dhanusiya-t.jpg',
    hasVerifiedPhoto: true,
    objectPosition: 'center 18%',
    linkedinUrl: 'https://www.linkedin.com/in/dhanusiya-t-8b6217330/',
    meetupNumbers: [7],
    sessions: [
      {
        eventId: 'meetup-7',
        eventTitle: 'Meet-up #7',
        meetupNumber: 7,
        talk: 'The Future is AI: Emerging Technologies Every Student Must Master',
      },
    ],
    imageSource:
      'Official TechKoodaram Meet-up #7 photo (public/images/speakers/meet7-s2.jpg)',
  },
  {
    id: 'malaiarasu-g-raj',
    name: 'Malaiarasu G Raj',
    image: '/images/members/malaiarasu-g-raj.jpg',
    hasVerifiedPhoto: true,
    objectPosition: 'center 20%',
    linkedinUrl: 'https://www.linkedin.com/in/mgraj/',
    meetupNumbers: [7],
    sessions: [
      {
        eventId: 'meetup-7',
        eventTitle: 'Meet-up #7',
        meetupNumber: 7,
        talk: 'Building AI Agents That Actually Work',
      },
    ],
    imageSource:
      'Official TechKoodaram member portrait (public/images/members/malaiarasu-g-raj.jpg)',
  },

  // Meet-up #9 (September 13, 2026)
  {
    id: 'haritha-maduraiveeran',
    name: 'Haritha MaduraiVeeran',
    image: '/images/our-speakers/haritha-maduraiveeran.jpg',
    hasVerifiedPhoto: true,
    objectPosition: 'center 18%',
    linkedinUrl: 'https://www.linkedin.com/in/haritha-maduraiveeran/',
    meetupNumbers: [9],
    sessions: [
      {
        eventId: 'meetup-9',
        eventTitle: 'Meet-up #9',
        meetupNumber: 9,
        talk: 'Building a RAG System Without Vector',
      },
    ],
    imageSource:
      'Official TechKoodaram Meet-up #9 photo (public/images/speakers/meet9-s1.jpg)',
  },
  {
    id: 'abishek-raj-pr',
    name: 'Abishek Raj P R',
    image: '/images/our-speakers/abishek-raj-pr.jpg',
    hasVerifiedPhoto: true,
    objectPosition: 'center 18%',
    linkedinUrl: 'https://www.linkedin.com/in/abishek-raj-p-r-0b09152a3/',
    meetupNumbers: [9],
    sessions: [
      {
        eventId: 'meetup-9',
        eventTitle: 'Meet-up #9',
        meetupNumber: 9,
        talk: 'Teaching Compilers to Think Like Hardware',
      },
    ],
    imageSource:
      'Official TechKoodaram Meet-up #9 photo (public/images/speakers/meet9-s2.jpg)',
  },
  {
    id: 'vennila-g',
    name: 'Vennila G',
    image: '/images/our-speakers/vennila-g.jpg',
    hasVerifiedPhoto: true,
    objectPosition: 'center 18%',
    linkedinUrl: 'https://www.linkedin.com/in/vennila-g-a1053628a/',
    meetupNumbers: [9],
    sessions: [
      {
        eventId: 'meetup-9',
        eventTitle: 'Meet-up #9',
        meetupNumber: 9,
        talk: 'How Does Caching Work in AI?',
      },
    ],
    imageSource:
      'Official TechKoodaram Meet-up #9 photo (public/images/speakers/meet9-s3.jpg)',
  },
];

export function getCommunitySpeakers(): SpeakerProfile[] {
  return communitySpeakers;
}
