import Image from 'next/image';
import { Building2, Globe, GraduationCap, Handshake, Linkedin, Users } from 'lucide-react';
import {
  getPartnerSections,
  type Partner,
  type PartnerCategoryId,
} from '@/data/partners';

const categoryIcons: Record<PartnerCategoryId, typeof Users> = {
  community: Users,
  college: GraduationCap,
  corporate: Building2,
};

function PartnerCard({ partner }: { partner: Partner }) {
  const primaryHref = partner.website || partner.linkedin;

  const logoStage = (
    <div className="relative w-full aspect-[4/3] bg-white border-b border-border/50 p-4 sm:p-5 flex items-center justify-center">
      <div className="relative w-full h-full">
        <Image
          src={partner.logo}
          alt={partner.alt}
          fill
          quality={90}
          className="object-contain"
          sizes="(max-width: 640px) 46vw, (max-width: 1024px) 30vw, 240px"
        />
      </div>
    </div>
  );

  return (
    <article className="group bg-card rounded-xl border border-border/70 shadow-sm hover:shadow-md hover:border-accent/40 transition-all duration-200 overflow-hidden flex flex-col justify-between h-full">
      {primaryHref ? (
        <a
          href={primaryHref}
          target="_blank"
          rel="noopener noreferrer"
          className="block focus:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          aria-label={`Visit ${partner.name}`}
          title={partner.name}
        >
          {logoStage}
        </a>
      ) : (
        logoStage
      )}

      <div className="p-3 sm:p-3.5 flex items-center justify-between gap-2 bg-card flex-1">
        <div className="min-w-0">
          {primaryHref ? (
            <a
              href={primaryHref}
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs sm:text-sm font-bold text-foreground leading-snug hover:text-accent transition-colors line-clamp-2"
              title={partner.name}
            >
              {partner.name}
            </a>
          ) : (
            <h4 className="text-xs sm:text-sm font-bold text-foreground leading-snug line-clamp-2">
              {partner.name}
            </h4>
          )}

          {partner.shortLabel ? (
            <p className="text-[11px] font-medium text-muted-foreground mt-0.5 truncate">
              {partner.shortLabel}
            </p>
          ) : null}
        </div>

        {(partner.website || partner.linkedin) ? (
          <div className="flex items-center gap-1.5 shrink-0">
            {partner.website ? (
              <a
                href={partner.website}
                target="_blank"
                rel="noopener noreferrer"
                className="h-7 w-7 rounded-full flex items-center justify-center text-muted-foreground hover:text-white hover:bg-primary border border-border/60 hover:border-primary transition-colors duration-200"
                title={`${partner.name} website`}
                aria-label={`${partner.name} website`}
              >
                <Globe size={13} />
              </a>
            ) : null}

            {partner.linkedin ? (
              <a
                href={partner.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="h-7 w-7 rounded-full flex items-center justify-center text-muted-foreground hover:text-white hover:bg-primary border border-border/60 hover:border-primary transition-colors duration-200"
                title={`${partner.name} on LinkedIn`}
                aria-label={`${partner.name} on LinkedIn`}
              >
                <Linkedin size={13} />
              </a>
            ) : null}
          </div>
        ) : null}
      </div>
    </article>
  );
}

export function PartnersSection() {
  const sections = getPartnerSections();

  return (
    <section
      aria-labelledby="our-partners-heading"
      className="mt-16 sm:mt-20 pt-12 sm:pt-16 border-t border-border/60"
    >
      {/* Section Header */}
      <header className="mb-10 sm:mb-12 text-center max-w-2xl mx-auto">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-accent/10 text-accent mb-2.5">
          <Handshake size={13} />
          <span>Ecosystem Collaborations</span>
        </div>
        <h2
          id="our-partners-heading"
          className="text-2xl sm:text-3xl font-bold tracking-tight text-foreground"
        >
          Our Partners
        </h2>
        <p className="text-xs sm:text-sm text-muted-foreground mt-2 max-w-xl mx-auto leading-relaxed">
          The communities, educational institutions, and technology organizations partnering with techKoodaram to nurture learning and innovation across South Tamil Nadu.
        </p>
      </header>

      {/* Distinct Partner Categories rendered dynamically */}
      <div className="space-y-12 sm:space-y-14">
        {sections.map((section) => {
          if (section.items.length === 0) return null;
          const CategoryIcon = categoryIcons[section.id];

          return (
            <div key={section.id} className="space-y-5">
              {/* Category Header */}
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 pb-3 border-b border-border/50">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="inline-flex h-7 w-7 items-center justify-center rounded-lg bg-secondary text-accent border border-border/60">
                      <CategoryIcon size={15} />
                    </span>
                    <h3 className="text-lg sm:text-xl font-bold text-foreground">
                      {section.title}
                    </h3>
                  </div>
                  <p className="text-xs sm:text-sm text-muted-foreground mt-1.5 max-w-2xl">
                    {section.description}
                  </p>
                </div>

                <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-secondary text-secondary-foreground border border-border/50 self-start sm:self-auto shrink-0">
                  {section.items.length}{' '}
                  {section.items.length === 1 ? 'Partner' : 'Partners'}
                </span>
              </div>

              {/* Responsive 4-column desktop logo grid */}
              <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-5 lg:gap-6">
                {section.items.map((partner) => (
                  <PartnerCard key={partner.id} partner={partner} />
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
