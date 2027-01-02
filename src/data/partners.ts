export type PartnerCategoryId = 'venue';

export interface Partner {
  id: string;
  name: string;
  shortLabel?: string;
  category: PartnerCategoryId;
  logo: string;
  alt: string;
  website?: string;
  linkedin?: string;
}

/**
 * Centralized venue partner registry.
 * To add a new venue partner in the future, append an entry below
 * and place its logo in `public/images/partners/`.
 */
export const venuePartners: Partner[] = [
  {
    id: 'svcet',
    name: 'S. Veerasamy Chettiar College of Engineering & Technology',
    shortLabel: 'SVCET, Puliyangudi',
    category: 'venue',
    logo: '/images/partners/svcet.png',
    alt: 'SVCET Puliyangudi official logo',
    website: 'http://www.svccollege.ac.in/',
  },
  {
    id: 'ramco',
    name: 'Ramco Institute of Technology',
    shortLabel: 'Ramco, Rajapalayam',
    category: 'venue',
    logo: '/images/partners/ramco.png',
    alt: 'Ramco Institute of Technology official logo',
    website: 'https://www.ritrjpm.ac.in/',
    linkedin: 'https://www.linkedin.com/company/ramco-institute-of-technology/',
  },
  {
    id: 'fx-tirunelveli',
    name: 'Francis Xavier Engineering College',
    shortLabel: 'FX, Tirunelveli',
    category: 'venue',
    logo: '/images/partners/fx-tirunelveli.png',
    alt: 'Francis Xavier Engineering College, Tirunelveli official logo',
    website: 'https://www.francisxavier.ac.in/',
    linkedin: 'https://www.linkedin.com/school/fxengg/',
  },
  {
    id: 'psr',
    name: 'P.S.R. Engineering College',
    shortLabel: 'PSR, Sivakasi',
    category: 'venue',
    logo: '/images/partners/psr.png',
    alt: 'P.S.R. Engineering College, Sivakasi official logo',
    website: 'https://www.psr.edu.in/',
  },
  {
    id: 'nanaa-pixels',
    name: 'Nanaa Pixels',
    shortLabel: 'Sivakasi',
    category: 'venue',
    logo: '/images/partners/nanaa-pixels.png',
    alt: 'Nanaa Pixels official logo',
    website: 'https://www.nanaapixels.com/',
    linkedin: 'https://www.linkedin.com/company/nanaa-pixels/',
  },
  {
    id: 'skill-instill',
    name: 'Skill Instill',
    shortLabel: 'SkillInstill Technologies',
    category: 'venue',
    logo: '/images/partners/skill-instill.png',
    alt: 'Skill Instill official logo',
    website: 'https://www.skillinstill.com/',
    linkedin: 'https://www.linkedin.com/company/skill-instill/',
  },
  {
    id: 'vaazhai-incubator',
    name: 'Vaazhai Incubator',
    shortLabel: 'Puliyangudi',
    category: 'venue',
    logo: '/images/partners/vaazhai-incubator.png',
    alt: 'Vaazhai Incubator official logo',
    website: 'https://www.vaazhai.org/',
  },
  {
    id: 'aaa-college',
    name: 'AAA College of Engineering and Technology',
    shortLabel: 'AAA College, Sivakasi',
    category: 'venue',
    logo: '/images/partners/aaa-college.webp',
    alt: 'AAA College of Engineering and Technology official logo',
    website: 'https://aaaenggcoll.ac.in/',
    linkedin: 'https://www.linkedin.com/school/aaa-college-of-engineering-and-technology/',
  },
];

export const partners = venuePartners;

export function getVenuePartners(): Partner[] {
  return venuePartners;
}
