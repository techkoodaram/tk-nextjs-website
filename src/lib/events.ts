import { client } from '@/sanity/lib/client';
import { urlFor } from '@/sanity/lib/image';
import { isSanityConfigured } from '@/sanity/env';
import type { PortableTextBlock } from 'next-sanity';

export interface EventContactPerson {
  name?: string;
  role?: string;
  phoneOrEmail?: string;
}

export interface EventGalleryImage {
  url: string;
  alt?: string;
}

export interface EventItem {
  slug: string;
  title: string;
  eventDate: string;
  isUpcoming: boolean;
  venue: string;
  mapLink?: string;
  registrationLink: string;
  ctaText: string;
  description: PortableTextBlock[];
  contactPerson?: EventContactPerson;
  bannerImage: string;
  bannerImageAlt?: string;
  bannerImageRaw?: any;
  useNativeForm?: boolean;
  externalFormUrl?: string;
  formTemplate?: any;
  customFields?: any[];
  gallery?: EventGalleryImage[];
  [key: string]: any;
}

/** Upcoming/Past status is derived purely from eventDate vs now — not the editorial `isUpcoming` toggle. */
export function isEventUpcoming(eventDate: string): boolean {
  return new Date(eventDate).getTime() >= Date.now();
}

const eventFields = `
  _id,
  title,
  "slug": slug.current,
  eventDate,
  isUpcoming,
  venue,
  mapLink,
  registrationLink,
  ctaText,
  "bannerImage": bannerImage.asset->url,
  "bannerImageAlt": bannerImage.alt,
  "bannerImageRaw": bannerImage
`;

export async function getAllEvents(): Promise<EventItem[]> {
  if (!isSanityConfigured) return [];
  try {
    return await client.fetch(
      `*[_type == "event"] | order(eventDate desc) { ${eventFields} }`,
      {},
      { next: { revalidate: 60 } }
    );
  } catch (error) {
    console.warn('Could not fetch events from Sanity:', error);
    return [];
  }
}

export async function getEventBySlug(slug: string): Promise<EventItem | null> {
  if (!isSanityConfigured) return null;
  try {
    return await client.fetch(
      `*[_type == "event" && slug.current == $slug][0] {
        ${eventFields},
        description,
        contactPerson,
        useNativeForm,
        externalFormUrl,
        "formTemplate": formTemplate->,
        customFields,
        "gallery": gallery[]{ "url": asset->url, alt }
      }`,
      { slug },
      { next: { revalidate: 60 } }
    );
  } catch (error) {
    console.warn(`Could not fetch event ${slug} from Sanity:`, error);
    return null;
  }
}

export async function getActiveAnnouncementEvent(): Promise<EventItem | null> {
  if (!isSanityConfigured) return null;
  try {
    return await client.fetch(
      `*[_type == "event" && isUpcoming == true && eventDate >= now()] | order(eventDate asc) [0] { ${eventFields} }`,
      {},
      { next: { revalidate: 60 } }
    );
  } catch (error) {
    console.warn('Could not fetch announcement from Sanity:', error);
    return null;
  }
}

export { urlFor };
