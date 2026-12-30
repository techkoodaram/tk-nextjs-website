import Link from 'next/link';
import {
  Calendar,
  Clock,
  MapPin,
  Globe,
  ExternalLink,
  Users,
  Hammer,
  Presentation,
  CheckCircle2,
} from 'lucide-react';
import type { TechKoodaramEvent, EventSpeaker, EventSession } from '@/data/events';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';

interface EventCardProps {
  event: TechKoodaramEvent;
  upcoming?: boolean;
}

function SpeakerItem({ speaker }: { speaker: EventSpeaker }) {
  const talkTitle = speaker.talk || speaker.topic;

  return (
    <div className="p-2 sm:p-2.5 rounded-lg bg-background/80 border border-border/50 text-xs space-y-0.5 transition-colors hover:border-accent/40">
      <div className="flex items-start justify-between gap-2">
        <div className="font-semibold text-foreground flex items-center gap-1.5 flex-wrap text-xs">
          {speaker.linkedin ? (
            <a
              href={speaker.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-foreground hover:text-accent font-semibold transition-colors underline-offset-2 hover:underline"
              title={`${speaker.name}'s LinkedIn profile`}
            >
              <span>{speaker.name}</span>
              <ExternalLink size={10} className="text-muted-foreground/70 shrink-0" />
            </a>
          ) : (
            <span>{speaker.name}</span>
          )}
        </div>
      </div>

      {/* Topic / Talk */}
      {talkTitle && (
        <div className="pt-0.5 flex items-start gap-1 text-[11px] sm:text-xs text-primary font-medium">
          <Presentation size={11} className="shrink-0 mt-0.5 text-accent" />
          <span className="italic leading-snug">&ldquo;{talkTitle}&rdquo;</span>
        </div>
      )}
    </div>
  );
}

function SessionItem({ session }: { session: EventSession }) {
  return (
    <div className="p-2 sm:p-2.5 rounded-lg bg-background/80 border border-border/50 text-xs space-y-0.5 transition-colors hover:border-accent/40">
      <div className="flex items-center gap-2 mb-0.5">
        {session.sessionNumber && (
          <span className="px-1.5 py-0.5 rounded-full text-[10px] font-semibold bg-accent/15 text-accent">
            Session {session.sessionNumber}
          </span>
        )}
        <div className="font-semibold text-foreground text-xs">
          {session.speaker.linkedin ? (
            <a
              href={session.speaker.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 hover:text-accent transition-colors underline-offset-2 hover:underline"
            >
              <span>{session.speaker.name}</span>
              <ExternalLink size={10} className="text-muted-foreground shrink-0" />
            </a>
          ) : (
            <span>{session.speaker.name}</span>
          )}
        </div>
      </div>

      {(session.talk || session.speaker.talk) && (
        <div className="pt-0.5 flex items-start gap-1 text-[11px] sm:text-xs text-primary font-medium pl-0.5">
          <Presentation size={11} className="shrink-0 mt-0.5 text-accent" />
          <span className="italic leading-snug">&ldquo;{session.talk || session.speaker.talk}&rdquo;</span>
        </div>
      )}
    </div>
  );
}

export function EventCard({ event, upcoming = false }: EventCardProps) {
  const isBuildDay = event.type === 'build';
  const isSpecialEvent = event.type === 'special';

  return (
    <article className="group bg-card rounded-xl border border-border/70 shadow-sm hover:shadow-md hover:border-accent/40 transition-all duration-300 flex flex-col justify-between overflow-hidden p-3.5 sm:p-4 w-full h-full">
      <div className="space-y-2.5">
        {/* Top Badges: Event Type & Status */}
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-1.5 flex-wrap">
            {event.meetupNumber ? (
              <Badge
                variant="default"
                className="bg-primary/95 text-primary-foreground text-[10px] font-semibold px-2 py-0.5 shadow-sm"
              >
                Meetup #{event.meetupNumber}
              </Badge>
            ) : (
              <Badge
                variant="secondary"
                className="bg-secondary text-secondary-foreground text-[10px] font-medium px-2 py-0.5 border border-border/50"
              >
                {event.typeLabel}
              </Badge>
            )}
          </div>

          <Badge
            variant="outline"
            className="text-[10px] font-medium px-2 py-0.5 border-border/60 text-muted-foreground"
          >
            {upcoming ? 'Upcoming' : 'Past Event'}
          </Badge>
        </div>

        {/* 1. Title */}
        <div>
          <h3 className="text-sm sm:text-[15px] font-bold text-foreground leading-snug group-hover:text-accent transition-colors duration-200">
            {event.title}
          </h3>
          {event.schedule && (
            <p className="text-[11px] font-medium text-accent mt-0.5">
              {event.schedule}
            </p>
          )}
        </div>

        {/* 2, 3, 4. Date, Time, Location/Mode Meta */}
        <div className="space-y-1 text-xs text-muted-foreground border-y border-border/40 py-2">
          <div className="flex items-center gap-1.5">
            <Calendar size={12} className="text-accent shrink-0" />
            <span className="text-foreground font-medium text-[11px] sm:text-xs">{event.date}</span>
          </div>

          <div className="flex items-center gap-1.5">
            <Clock size={12} className="text-accent shrink-0" />
            <span className="text-[11px] sm:text-xs">{event.time}</span>
          </div>

          <div className="flex items-start gap-1.5">
            {event.mode === 'online' ? (
              <Globe size={12} className="text-accent shrink-0 mt-0.5" />
            ) : (
              <MapPin size={12} className="text-accent shrink-0 mt-0.5" />
            )}
            <span className="leading-tight text-[11px] sm:text-xs">
              {event.organizationLink ? (
                <a
                  href={event.organizationLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-accent underline underline-offset-2 inline-flex items-center gap-1 font-medium text-foreground"
                >
                  <span>{event.venue || event.organization}</span>
                  <ExternalLink size={9} className="shrink-0" />
                </a>
              ) : (
                <span>{event.venue || (event.mode === 'online' ? 'Online' : 'Venue TBA')}</span>
              )}
            </span>
          </div>
        </div>

        {/* 5, 6. Speaker name(s) and corresponding talk/topic */}
        {isBuildDay ? (
          <div className="p-2.5 rounded-lg bg-sandLight/50 dark:bg-muted/40 border border-border/60 space-y-0.5">
            <div className="flex items-center gap-1.5 text-xs font-semibold text-foreground">
              <Hammer size={12} className="text-accent" />
              <span>Project-Building Day</span>
            </div>
            <p className="text-[11px] text-muted-foreground leading-relaxed">
              Execution-focused build session where teams ideate, collaborate, and build solutions together.
            </p>
          </div>
        ) : isSpecialEvent && event.sessions && event.sessions.length > 0 ? (
          <div className="space-y-1.5">
            <span className="text-[10px] font-semibold uppercase tracking-wider text-muted-foreground block">
              Featured Sessions ({event.sessions.length})
            </span>
            <div className="space-y-1">
              {event.sessions.map((session, idx) => (
                <SessionItem key={idx} session={session} />
              ))}
            </div>
          </div>
        ) : event.speakers && event.speakers.length > 0 ? (
          <div className="space-y-1.5">
            <span className="text-[10px] font-semibold uppercase tracking-wider text-muted-foreground flex items-center gap-1.5">
              <Users size={11} className="text-accent" />
              {event.speakers.length === 1 ? 'Speaker' : `Speakers (${event.speakers.length})`}
            </span>
            <div className="space-y-1">
              {event.speakers.map((speaker, idx) => (
                <SpeakerItem key={idx} speaker={speaker} />
              ))}
            </div>
          </div>
        ) : null}
      </div>

      {/* Card Footer / Action Links */}
      <div className="pt-2.5 mt-2.5 border-t border-border/40 flex items-center justify-between gap-2 flex-wrap">
        <div className="flex gap-1.5 flex-wrap">
          {event.blogSlug && (
            <Button asChild size="sm" variant="hero" className="text-xs h-7 sm:h-7.5 px-3">
              <Link href={`/blog/${event.blogSlug}`}>
                Read Blog
              </Link>
            </Button>
          )}
          {event.registrationLink ? (
            <Button asChild size="sm" variant={event.blogSlug ? "outline" : "hero"} className="text-xs h-7 sm:h-7.5 px-3">
              <a href={event.registrationLink} target="_blank" rel="noopener noreferrer">
                Register
              </a>
            </Button>
          ) : event.galleryLink ? (
            <Button asChild size="sm" variant="outline" className="text-xs h-7 sm:h-7.5 px-3">
              <a href={event.galleryLink} target="_blank" rel="noopener noreferrer">
                View Gallery
              </a>
            </Button>
          ) : !event.blogSlug && (
            <div className="flex items-center gap-1 text-[10px] sm:text-[11px] text-muted-foreground font-medium">
              <CheckCircle2 size={11} className="text-muted-foreground/70" />
              <span>Event Concluded</span>
            </div>
          )}
        </div>

        <span className="text-[10px] text-muted-foreground ml-auto">
          {event.mode === 'online' ? 'Online' : 'In-Person'}
        </span>
      </div>
    </article>
  );
}
