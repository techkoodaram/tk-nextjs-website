"use client";

import * as React from 'react';
import { ChevronLeft, ChevronRight, History } from 'lucide-react';
import type { TechKoodaramEvent } from '@/data/events';
import { EventCard } from '@/components/events/EventCard';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  type CarouselApi,
} from '@/components/ui/carousel';
import { Button } from '@/components/ui/button';

interface PastEventsCarouselProps {
  events: TechKoodaramEvent[];
}

export function PastEventsCarousel({ events }: PastEventsCarouselProps) {
  const [api, setApi] = React.useState<CarouselApi>();
  const [canScrollPrev, setCanScrollPrev] = React.useState(false);
  const [canScrollNext, setCanScrollNext] = React.useState(false);
  const [currentIndex, setCurrentIndex] = React.useState(0);
  const [snapCount, setSnapCount] = React.useState(0);

  React.useEffect(() => {
    if (!api) return;

    const onSelect = () => {
      setCurrentIndex(api.selectedScrollSnap());
      setCanScrollPrev(api.canScrollPrev());
      setCanScrollNext(api.canScrollNext());
    };

    const onReInit = () => {
      setSnapCount(api.scrollSnapList().length);
      setCurrentIndex(api.selectedScrollSnap());
      setCanScrollPrev(api.canScrollPrev());
      setCanScrollNext(api.canScrollNext());
    };

    onReInit();
    api.on('select', onSelect);
    api.on('reInit', onReInit);

    return () => {
      api.off('select', onSelect);
      api.off('reInit', onReInit);
    };
  }, [api]);

  return (
    <section aria-labelledby="past-events-heading" className="w-full">
      {/* Section Header: Title, Description, and Concluded Count Badge (Arrows removed from header) */}
      <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-3 mb-5 sm:mb-6">
        <div>
          <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-secondary text-secondary-foreground mb-2">
            <History size={12} />
            <span>Archive</span>
          </div>
          <h2 id="past-events-heading" className="text-xl sm:text-2xl font-bold text-foreground">
            Past Events
          </h2>
          <p className="text-xs sm:text-sm text-muted-foreground mt-1 max-w-xl">
            Explore our completed meetups, hands-on build days, and special community sessions in reverse chronological order.
          </p>
        </div>

        {/* Header Right: Concluded count badge only */}
        <div className="flex items-center gap-3 self-start sm:self-auto">
          <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-secondary text-secondary-foreground border border-border/50">
            {events.length} Gatherings Concluded
          </span>
        </div>
      </div>

      {/* Carousel Container with Navigation Arrows positioned beside the event cards */}
      <div className="w-full relative">
        <div className="flex items-center gap-2 sm:gap-3 md:gap-4">
          {/* Left Navigation Arrow - Immediately left of the visible horizontal cards, vertically centered */}
          <Button
            type="button"
            variant="outline"
            size="icon"
            onClick={() => api?.scrollPrev()}
            disabled={!canScrollPrev}
            className="shrink-0 h-9 w-9 sm:h-10 sm:w-10 rounded-full border-border/80 hover:border-accent hover:text-accent hover:bg-accent/10 disabled:opacity-25 disabled:pointer-events-none transition-all shadow-sm bg-background/90 backdrop-blur-sm z-10"
            aria-label="Previous events"
          >
            <ChevronLeft className="h-4 w-4 sm:h-5 sm:w-5" />
          </Button>

          {/* Horizontal Event Cards Carousel */}
          <div className="flex-1 min-w-0">
            <Carousel
              opts={{
                align: 'start',
                loop: false,
              }}
              setApi={setApi}
              className="w-full"
            >
              <CarouselContent className="-ml-3 sm:-ml-4 py-1">
                {events.map((event) => (
                  <CarouselItem
                    key={event.id}
                    className="pl-3 sm:pl-4 basis-full sm:basis-1/2 lg:basis-1/3 flex"
                  >
                    <div className="w-full h-full">
                      <EventCard event={event} upcoming={false} />
                    </div>
                  </CarouselItem>
                ))}
              </CarouselContent>
            </Carousel>
          </div>

          {/* Right Navigation Arrow - Immediately right of the visible horizontal cards, vertically centered */}
          <Button
            type="button"
            variant="outline"
            size="icon"
            onClick={() => api?.scrollNext()}
            disabled={!canScrollNext}
            className="shrink-0 h-9 w-9 sm:h-10 sm:w-10 rounded-full border-border/80 hover:border-accent hover:text-accent hover:bg-accent/10 disabled:opacity-25 disabled:pointer-events-none transition-all shadow-sm bg-background/90 backdrop-blur-sm z-10"
            aria-label="Next events"
          >
            <ChevronRight className="h-4 w-4 sm:h-5 sm:w-5" />
          </Button>
        </div>

        {/* Mobile Swipe & Indicator helper */}
        <div className="flex sm:hidden items-center justify-between text-[11px] text-muted-foreground/70 mt-3 px-1">
          <span>Swipe horizontally to browse</span>
          <span>{currentIndex + 1} of {events.length}</span>
        </div>
      </div>
    </section>
  );
}
