import Image from 'next/image';
import { Mic } from 'lucide-react';
import { getCommunitySpeakers, type SpeakerProfile } from '@/data/speakers';

function SpeakerGalleryCard({ speaker }: { speaker: SpeakerProfile }) {
  const cardBody = (
    <article className="group bg-card rounded-xl border border-border/70 shadow-sm hover:shadow-md hover:border-accent/40 transition-all duration-200 overflow-hidden flex flex-col h-full">
      {/* Landscape 4:3 Photo Area (~85% of card height) */}
      <div className="relative w-full aspect-[4/3] bg-muted/30 overflow-hidden shrink-0">
        <Image
          src={speaker.image}
          alt={
            speaker.hasVerifiedPhoto
              ? `${speaker.name} — techKoodaram speaker`
              : `${speaker.name} — speaker portrait placeholder`
          }
          fill
          quality={90}
          className={
            speaker.hasVerifiedPhoto
              ? 'object-cover group-hover:scale-[1.03] transition-transform duration-300'
              : 'object-cover'
          }
          style={{ objectPosition: speaker.objectPosition || 'center 20%' }}
          sizes="(max-width: 640px) 46vw, (max-width: 1024px) 24vw, 240px"
        />
      </div>

      {/* Compact Name Area (~15% of card height) */}
      <div className="px-2.5 py-2 flex-1 min-h-[34px] flex items-center justify-center border-t border-border/50 bg-card">
        <h3 className="text-[11px] sm:text-xs font-semibold text-foreground leading-tight text-center group-hover:text-accent transition-colors line-clamp-2">
          {speaker.name}
        </h3>
      </div>
    </article>
  );

  if (speaker.linkedinUrl) {
    return (
      <a
        href={speaker.linkedinUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="block h-full rounded-xl focus:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        title={`${speaker.name}'s LinkedIn profile`}
        aria-label={`${speaker.name}'s LinkedIn profile`}
      >
        {cardBody}
      </a>
    );
  }

  return cardBody;
}

export function SpeakersGallerySection() {
  const speakers = getCommunitySpeakers();

  return (
    <section
      aria-labelledby="our-speakers-heading"
      className="mt-16 sm:mt-20 pt-12 sm:pt-16 border-t border-border/60 w-full"
    >
      {/* Section Header */}
      <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-3 mb-6 sm:mb-8">
        <div>
          <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-accent/10 text-accent mb-2">
            <Mic size={12} />
            <span>Community Voices</span>
          </div>
          <h2
            id="our-speakers-heading"
            className="text-xl sm:text-2xl font-bold text-foreground"
          >
            Our Speakers
          </h2>
          <p className="text-xs sm:text-sm text-muted-foreground mt-1 max-w-2xl">
            Every practitioner, founder, engineer, and student who shared knowledge across techKoodaram meetups and special sessions.
          </p>
        </div>

        <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-secondary text-secondary-foreground border border-border/50 self-start sm:self-auto shrink-0">
          {speakers.length} Speakers
        </span>
      </div>

      {/* Responsive Grid: 5 per row desktop, 3-4 tablet, 2 mobile */}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3 sm:gap-4">
        {speakers.map((speaker) => (
          <SpeakerGalleryCard key={speaker.id} speaker={speaker} />
        ))}
      </div>
    </section>
  );
}
