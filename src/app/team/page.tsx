import type { Metadata } from 'next';
import Image from 'next/image';
import { Linkedin, Users } from 'lucide-react';
import { getCoordinators, getFounders, type CommunityMember } from '@/data/members';
import { PartnersSection } from '@/components/team/PartnersSection';

export const metadata: Metadata = {
  title: 'Team & Community | techKoodaram',
  description:
    'Meet the founders, coordinators, and partners behind techKoodaram — building a grassroots developer community across Sivakasi, Tenkasi, and South Tamil Nadu.',
  alternates: {
    canonical: 'https://www.techkoodaram.in/team',
  },
  openGraph: {
    title: 'Team & Community | techKoodaram',
    description:
      'Meet the founders, coordinators, and partners behind techKoodaram across Sivakasi, Tenkasi, and South Tamil Nadu.',
    url: 'https://www.techkoodaram.in/team',
    siteName: 'techKoodaram',
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: 'techKoodaram Team',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Team & Community | techKoodaram',
    description:
      'Meet the founders, coordinators, and partners behind techKoodaram across Sivakasi, Tenkasi, and South Tamil Nadu.',
    images: ['/og-image.png'],
  },
};

function TeamMemberCard({
  member,
  priority = false,
}: {
  member: CommunityMember;
  priority?: boolean;
}) {
  const label = member.displayName || member.name;

  return (
    <article className="group bg-card rounded-xl border border-border/70 shadow-sm hover:shadow-md hover:border-accent/40 transition-all duration-300 overflow-hidden flex flex-col justify-between">
      {/* Photo Container with clean framing and compact aspect */}
      <div className="relative w-full aspect-[4/4.2] bg-muted/20 overflow-hidden">
        <Image
          src={member.image}
          alt={member.imageAlt}
          fill
          priority={priority}
          quality={90}
          className="object-cover group-hover:scale-105 transition-transform duration-300"
          style={{ objectPosition: member.objectPosition }}
          sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
        />
      </div>

      {/* Card Details */}
      <div className="p-3 sm:p-3.5 flex items-center justify-between gap-2 border-t border-border/50 bg-card">
        <div className="min-w-0 pr-1">
          <h3 className="text-xs sm:text-sm font-bold text-foreground leading-snug group-hover:text-accent transition-colors truncate">
            {label}
          </h3>
          <p className="text-[11px] font-semibold text-accent uppercase tracking-wider mt-0.5">
            {member.role}
          </p>
        </div>

        {member.linkedinUrl ? (
          <a
            href={member.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="h-7 w-7 sm:h-8 sm:w-8 rounded-full flex items-center justify-center text-muted-foreground hover:text-white hover:bg-primary border border-border/60 hover:border-primary transition-all duration-200 shrink-0"
            title={`${label}'s LinkedIn profile`}
            aria-label={`${label}'s LinkedIn profile`}
          >
            <Linkedin size={14} />
          </a>
        ) : null}
      </div>
    </article>
  );
}

export default function TeamPage() {
  const founders = getFounders();
  const coordinators = getCoordinators();

  const foundersGridClass =
    founders.length <= 3
      ? 'grid grid-cols-2 sm:grid-cols-3 gap-4 sm:gap-5 lg:gap-6 max-w-3xl mx-auto'
      : 'grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-5 lg:gap-6';

  return (
    <div className="relative min-h-[calc(100vh-4rem)]">
      {/* Subtle ambient background glow */}
      <div className="absolute top-12 right-0 w-72 h-72 bg-accent/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute top-80 left-0 w-80 h-80 bg-warmGlow/10 rounded-full blur-3xl pointer-events-none" />

      <div className="container mx-auto px-4 sm:px-6 pt-24 sm:pt-28 pb-14 md:pb-20 max-w-5xl relative z-10">
        {/* Page Header */}
        <header className="mb-10 sm:mb-12 text-center max-w-2xl mx-auto">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-accent/10 text-accent mb-2.5">
            <Users size={13} />
            <span>Community Team</span>
          </div>
          <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight text-foreground">
            Meet Our Team
          </h1>
          <p className="text-xs sm:text-sm text-muted-foreground mt-2 max-w-xl mx-auto leading-relaxed">
            The founders and coordinators building meetups, hosting build sessions, and nurturing an open technology community across Sivakasi, Tenkasi, and South Tamil Nadu.
          </p>
        </header>

        {/* Section 1: Founded By */}
        <section aria-labelledby="founded-by-heading">
          <div className="text-center mb-6 sm:mb-8">
            <h2
              id="founded-by-heading"
              className="text-xl sm:text-2xl font-bold tracking-tight text-foreground"
            >
              Founded By
            </h2>
          </div>

          <div className={foundersGridClass}>
            {founders.map((founder, idx) => (
              <TeamMemberCard key={founder.id} member={founder} priority={idx < 3} />
            ))}
          </div>
        </section>

        {/* Section 2: Coordinators */}
        <section
          aria-labelledby="coordinators-heading"
          className="mt-12 sm:mt-16 pt-10 sm:pt-12 border-t border-border/60"
        >
          <div className="text-center mb-6 sm:mb-8">
            <h2
              id="coordinators-heading"
              className="text-xl sm:text-2xl font-bold tracking-tight text-foreground"
            >
              Coordinators
            </h2>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-5 lg:gap-6">
            {coordinators.map((coordinator) => (
              <TeamMemberCard key={coordinator.id} member={coordinator} />
            ))}
          </div>
        </section>

        {/* Section 3: Dynamic Partners Section */}
        <PartnersSection />
      </div>
    </div>
  );
}
