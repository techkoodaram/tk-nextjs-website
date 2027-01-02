export type MemberRole = 'Founder' | 'Coordinator';

export interface CommunityMember {
  id: string;
  name: string;
  displayName?: string;
  role: MemberRole;
  image: string;
  imageAlt: string;
  objectPosition: string;
  linkedinUrl: string;
  displayOrder: number;
}

/**
 * Centralized dynamic team list for TechKoodaram.
 *
 * Adding a new Founder or Coordinator here automatically updates the
 * "Founded By" or "Coordinators" section on the Team page sorted by `displayOrder`.
 * Note: Image resolutions follow original available source assets in `public/images/members/`
 * (several portrait photos have low natural resolution from original uploads and are framed with
 * high `object-position` clarity without CSS blur or stretching).
 */
export const communityMembers: CommunityMember[] = [
  // Founders (exact required order)
  {
    id: 'selvakumar-duraipandian',
    name: 'Selvakumar Duraipandian',
    displayName: 'Selvakumar Duraipandian',
    role: 'Founder',
    image: '/images/members/selvakumar-d.jpeg',
    imageAlt: 'Selvakumar Duraipandian - Founder',
    objectPosition: 'center 25%',
    linkedinUrl: 'https://www.linkedin.com/in/selvakumarduraipandian/',
    displayOrder: 1,
  },
  {
    id: 'vijay-kp',
    name: 'Vijay KP',
    displayName: 'Vijay KP',
    role: 'Founder',
    image: '/images/members/vijay-kp.webp',
    imageAlt: 'Vijay KP - Founder',
    objectPosition: 'center 20%',
    linkedinUrl: 'https://www.linkedin.com/in/vijay0805/',
    displayOrder: 2,
  },
  {
    id: 'muruga-lakshmi-g',
    name: 'Muruga Lakshmi G',
    displayName: 'Muruga Lakshmi G',
    role: 'Founder',
    image: '/images/members/muruga-lakshmi-g.jpeg',
    imageAlt: 'Muruga Lakshmi G - Founder',
    objectPosition: 'center 20%',
    linkedinUrl: 'https://www.linkedin.com/in/muruga-lakshmi-g-97101730a/',
    displayOrder: 3,
  },

  // Coordinators (exact required order)
  {
    id: 'malik-chandra-pandian-t',
    name: 'Malik Chandra Pandian T',
    displayName: 'Malik Chandra Pandian T',
    role: 'Coordinator',
    image: '/images/members/malik-chandra-pandian-t.jpeg',
    imageAlt: 'Malik Chandra Pandian T - Coordinator',
    objectPosition: 'center 20%',
    linkedinUrl: 'https://www.linkedin.com/in/malikchandrapandian/',
    displayOrder: 1,
  },
  {
    id: 'nithya',
    name: 'Nithya',
    displayName: 'Nithya',
    role: 'Coordinator',
    image: '/images/members/nithya-gomathi-g.jpeg',
    imageAlt: 'Nithya - Coordinator',
    objectPosition: 'center 20%',
    linkedinUrl: 'https://www.linkedin.com/in/nithya-gomathi-g-20441730/',
    displayOrder: 2,
  },
  {
    id: 'malaiarasu',
    name: 'Malaiarasu',
    displayName: 'Malaiarasu',
    role: 'Coordinator',
    image: '/images/members/malaiarasu-g-raj.jpg',
    imageAlt: 'Malaiarasu - Coordinator',
    objectPosition: 'center 20%',
    linkedinUrl: 'https://www.linkedin.com/in/mgraj/',
    displayOrder: 3,
  },
  {
    id: 'mareeswaran-j',
    name: 'Mareeswaran J',
    displayName: 'Mareeswaran J',
    role: 'Coordinator',
    image: '/images/members/mareeswaran-j.jpeg',
    imageAlt: 'Mareeswaran J - Coordinator',
    objectPosition: 'center 20%',
    linkedinUrl: 'https://www.linkedin.com/in/mareeswaran-j-609810202/',
    displayOrder: 4,
  },
];

export function getMembersByRole(role: MemberRole): CommunityMember[] {
  return communityMembers
    .filter((member) => member.role === role)
    .sort((a, b) => a.displayOrder - b.displayOrder);
}

export function getFounders(): CommunityMember[] {
  return getMembersByRole('Founder');
}

export function getCoordinators(): CommunityMember[] {
  return getMembersByRole('Coordinator');
}

export function getCommunityMembers(): CommunityMember[] {
  return [...getFounders(), ...getCoordinators()];
}
