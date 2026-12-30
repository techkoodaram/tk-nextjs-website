import type { Metadata } from 'next';
import { getPastEvents, getUpcomingEvents } from '@/data/events';
import { UpcomingEventsSection } from '@/components/events/UpcomingEventsSection';
import { PastEventsCarousel } from '@/components/events/PastEventsCarousel';
import { SpeakersGallerySection } from '@/components/events/SpeakersGallerySection';

export const metadata: Metadata = {
  title: 'Events | techKoodaram',
  description:
    'Explore upcoming and past tech meetups, build days, and speaker sessions organized by techKoodaram across Sivakasi, Tenkasi, and South Tamil Nadu.',
  alternates: {
    canonical: 'https://www.techkoodaram.in/events',
  },
  openGraph: {
    title: 'Events | techKoodaram',
    description:
      'Explore upcoming and past tech meetups, build days, and speaker sessions organized by techKoodaram across Sivakasi, Tenkasi, and South Tamil Nadu.',
    url: 'https://www.techkoodaram.in/events',
    siteName: 'techKoodaram',
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: 'techKoodaram Events',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Events | techKoodaram',
    description:
      'Upcoming and past events from the techKoodaram community across South Tamil Nadu.',
    images: ['/og-image.png'],
  },
};

export default function EventsIndex() {
  const upcomingEvents = getUpcomingEvents();
  const pastEvents = getPastEvents();

  return (
    <div className="relative min-h-screen">
      {/* Decorative ambient background accents */}
      <div className="absolute top-16 right-0 w-80 h-80 bg-accent/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute top-96 left-0 w-96 h-96 bg-warmGlow/10 rounded-full blur-3xl pointer-events-none" />

      <div className="container mx-auto px-4 sm:px-6 pt-24 sm:pt-28 pb-16 md:pb-24 max-w-7xl relative z-10">
        {/* Section A: Upcoming Events */}
        <UpcomingEventsSection events={upcomingEvents} />

        {/* Section B: Past Events Carousel */}
        <PastEventsCarousel events={pastEvents} />

        {/* Section C: Our Speakers Gallery */}
        <SpeakersGallerySection />
      </div>
    </div>
  );
}
