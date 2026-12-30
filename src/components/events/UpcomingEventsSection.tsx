import Link from 'next/link';
import { Calendar, Sparkles, Bell, Linkedin, ArrowRight } from 'lucide-react';
import type { TechKoodaramEvent } from '@/data/events';
import { EventCard } from '@/components/events/EventCard';
import { Button } from '@/components/ui/button';

interface UpcomingEventsSectionProps {
  events: TechKoodaramEvent[];
}

export function UpcomingEventsSection({ events }: UpcomingEventsSectionProps) {
  const hasUpcoming = events && events.length > 0;

  return (
    <section className="mb-16 md:mb-24">
      {/* Section Header */}
      <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-3 mb-6 sm:mb-8">
        <div>
          <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-accent/10 text-accent mb-2">
            <Sparkles size={12} />
            <span>Mark Your Calendar</span>
          </div>
          <h2 className="text-xl sm:text-2xl font-bold text-foreground">
            Upcoming Events
          </h2>
          <p className="text-xs sm:text-sm text-muted-foreground mt-1 max-w-xl">
            Join hands-on build days, deep-dive speaker sessions, and tech meetups across Sivakasi, Tenkasi, and South Tamil Nadu.
          </p>
        </div>

        {hasUpcoming && (
          <span className="text-xs font-medium text-muted-foreground self-start sm:self-auto px-2.5 py-1 rounded-full bg-secondary">
            {events.length} {events.length === 1 ? 'event scheduled' : 'events scheduled'}
          </span>
        )}
      </div>

      {/* Events Grid or Reusable Empty State */}
      {hasUpcoming ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {events.map((event) => (
            <EventCard key={event.id} event={event} upcoming={true} />
          ))}
        </div>
      ) : (
        <div className="rounded-2xl border border-border/70 bg-card/60 p-6 sm:p-10 text-center soft-shadow relative overflow-hidden">
          {/* Subtle background glow */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-accent/5 rounded-full blur-3xl pointer-events-none" />

          <div className="relative z-10 max-w-md mx-auto flex flex-col items-center">
            <div className="w-12 h-12 rounded-xl bg-secondary flex items-center justify-center text-accent mb-3 shadow-sm border border-border/50">
              <Calendar size={24} />
            </div>

            <h3 className="text-base sm:text-lg font-bold text-foreground mb-1.5">
              Stay tuned! Upcoming TechKoodaram events will be announced soon.
            </h3>

            <p className="text-xs sm:text-sm text-muted-foreground mb-5 leading-relaxed">
              We are curating our next series of hands-on build days and developer meetups. Follow us on LinkedIn to receive announcements the moment registrations open.
            </p>

            <div className="flex flex-wrap items-center justify-center gap-3">
              <Button asChild variant="outline" size="sm" className="gap-2">
                <a
                  href="https://www.linkedin.com/company/techkoodaram/"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Linkedin size={15} className="text-accent" />
                  Follow on LinkedIn
                </a>
              </Button>
              <Button asChild variant="hero" size="sm" className="gap-1.5">
                <Link href="/techkoodaram-build-day">
                  Learn About Build Day
                  <ArrowRight size={14} />
                </Link>
              </Button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
