export type PartnerCategoryId = 'community' | 'college' | 'corporate';

export interface PartnerCategoryMeta {
  id: PartnerCategoryId;
  title: string;
  description: string;
}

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

export const partnerCategories: PartnerCategoryMeta[] = [
  {
    id: 'community',
    title: 'Community Partners',
    description:
      'Regional developer chapters and grassroots technology collectives collaborating on open knowledge sharing across South Tamil Nadu.',
  },
  {
    id: 'college',
    title: 'College Partners',
    description:
      'Academic institutions and campus incubation centers hosting meetups, student workshops, and collaborative build days.',
  },
  {
    id: 'corporate',
    title: 'Corporate Partners',
    description:
      'Industry teams and technology studios supporting community venues, engineering mentorship, and local ecosystem initiatives.',
  },
];

/**
 * Centralized partner registry.
 * To add a new partner in the future, append an entry below with its category
 * (`community` | `college` | `corporate`) and place its logo in `public/images/partners/`.
 */
export const partners: Partner[] = [
  // A. Community Partners
  {
    id: 'gdg-madurai',
    name: 'Google Developer Group Madurai',
    category: 'community',
    logo: '/images/partners/gdg-madurai.jpg',
    alt: 'Google Developer Group Madurai official logo',
    website: 'https://gdg.community.dev/gdg-madurai/',
    linkedin: 'https://www.linkedin.com/company/google-developer-group-madurai/',
  },
  {
    id: 'openmadurai',
    name: 'OpenMadurai',
    category: 'community',
    logo: '/images/partners/openmadurai.png',
    alt: 'OpenMadurai official logo',
    website: 'https://openmadurai.org/',
    linkedin: 'https://www.linkedin.com/showcase/openmadurai/',
  },
  {
    id: 'virudhunagar-techies',
    name: 'Virudhunagar Techies',
    category: 'community',
    logo: '/images/partners/virudhunagar-techies.jpg',
    alt: 'Virudhunagar Techies official logo',
    website: 'https://virudhunagartechies.in/',
    linkedin: 'https://www.linkedin.com/company/virudhunagar-techies/',
  },

  // B. College Partners
  {
    id: 'svcet',
    name: 'S. Veerasamy Chettiar College of Engineering & Technology',
    shortLabel: 'SVCET, Puliyangudi',
    category: 'college',
    logo: '/images/partners/svcet.png',
    alt: 'SVCET Puliyangudi official logo',
    website: 'http://www.svccollege.ac.in/',
  },
  {
    id: 'ramco',
    name: 'Ramco Institute of Technology',
    shortLabel: 'Ramco, Rajapalayam',
    category: 'college',
    logo: '/images/partners/ramco.png',
    alt: 'Ramco Institute of Technology official logo',
    website: 'https://www.ritrjpm.ac.in/',
    linkedin: 'https://www.linkedin.com/company/ramco-institute-of-technology/',
  },
  {
    id: 'fx-tirunelveli',
    name: 'Francis Xavier Engineering College',
    shortLabel: 'FX, Tirunelveli',
    category: 'college',
    logo: '/images/partners/fx-tirunelveli.png',
    alt: 'Francis Xavier Engineering College, Tirunelveli official logo',
    website: 'https://www.francisxavier.ac.in/',
    linkedin: 'https://www.linkedin.com/school/fxengg/',
  },
  {
    id: 'psr',
    name: 'P.S.R. Engineering College',
    shortLabel: 'PSR, Sivakasi',
    category: 'college',
    logo: '/images/partners/psr.png',
    alt: 'P.S.R. Engineering College, Sivakasi official logo',
    website: 'https://www.psr.edu.in/',
  },

  // C. Corporate Partners
  {
    id: 'nanaa-pixels',
    name: 'Nanaa Pixels',
    shortLabel: 'Sivakasi',
    category: 'corporate',
    logo: '/images/partners/nanaa-pixels.png',
    alt: 'Nanaa Pixels official logo',
    website: 'https://www.nanaapixels.com/',
    linkedin: 'https://www.linkedin.com/company/nanaa-pixels/',
  },
  {
    id: 'skill-instill',
    name: 'Skill Instill',
    shortLabel: 'SkillInstill Technologies',
    category: 'corporate',
    logo: '/images/partners/skill-instill.png',
    alt: 'Skill Instill official logo',
    website: 'https://www.skillinstill.com/',
    linkedin: 'https://www.linkedin.com/company/skill-instill/',
  },
];

export interface PartnerSectionData extends PartnerCategoryMeta {
  items: Partner[];
}

export function getPartnerSections(): PartnerSectionData[] {
  return partnerCategories.map((category) => ({
    ...category,
    items: partners.filter((partner) => partner.category === category.id),
  }));
}
