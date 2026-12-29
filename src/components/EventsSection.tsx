import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Calendar,
  Church,
  Clock,
  Flower2,
  Heart,
  MapPin,
  Music,
  Sparkles,
  UtensilsCrossed,
  Wine,
} from 'lucide-react';
import {
  weddingConfig,
  type EventEmblemKey,
  type EventIconKey,
  type WeddingEvent,
} from '../config/weddingConfig';
import {
  CornerFlourish,
  FloralDivider,
  LoveHeartsEmblem,
  RoyalFloralCrest,
  WeddingRingsEmblem,
} from './Ornaments';

type CeremonySide = 'bride' | 'groom';

function EventIcon({ icon, color }: { icon: EventIconKey; color: string }) {
  const props = { className: 'h-5 w-5', style: { color } };
  switch (icon) {
    case 'church':
      return <Church {...props} />;
    case 'heart':
      return <Heart {...props} />;
    case 'flower':
      return <Flower2 {...props} />;
    case 'wine':
      return <Wine {...props} />;
    case 'music':
      return <Music {...props} />;
    case 'sparkles':
    default:
      return <Sparkles {...props} />;
  }
}

function CardFooterEmblem({ emblem }: { emblem: EventEmblemKey }) {
  return (
    <div
      className="mt-4 flex flex-col items-center justify-center rounded-xl border border-gold/25 bg-parchment/40 px-4 py-5 text-gold-deep/85"
      aria-hidden="true"
    >
      {emblem === 'rings' && <WeddingRingsEmblem className="h-12 w-24" />}
      {emblem === 'hearts' && <LoveHeartsEmblem className="h-12 w-24 text-rose" />}
      {emblem === 'cross' && <RoyalFloralCrest className="h-14 w-32 text-gold-deep/80" />}
    </div>
  );
}

/** Compact clickable map-pin icon shown right beside a venue/address */
function SmallMapLink({
  href,
  label,
}: {
  href: string;
  label: string;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Open ${label} in Google Maps`}
      title={`Open ${label} in Google Maps`}
      className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-gold/65 bg-blush-soft/75 text-maroon transition-all duration-200 hover:scale-110 hover:border-maroon hover:bg-maroon hover:text-ivory focus:outline-none focus-visible:ring-2 focus-visible:ring-gold"
    >
      <MapPin className="h-3.5 w-3.5" />
    </a>
  );
}

function EventCard({ event, index }: { event: WeddingEvent; index: number }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.08, ease: [0.22, 1, 0.36, 1] }}
      className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-gold/45 bg-ivory shadow-[0_14px_45px_rgba(90,26,38,0.07)] transition-all duration-300 hover:-translate-y-1 hover:border-gold/80 hover:shadow-[0_22px_55px_rgba(90,26,38,0.12)]"
    >
      <div className="relative flex flex-1 flex-col p-6 sm:p-7">
        {/* Delicate corner flourish */}
        <CornerFlourish className="pointer-events-none absolute right-1.5 top-1.5 h-12 w-12 rotate-90 text-gold/40 transition-colors duration-300 group-hover:text-gold/75" />

        {/* Accent stripe */}
        <div
          aria-hidden="true"
          className="mb-5 h-1 w-12 rounded-full"
          style={{ backgroundColor: event.accentHex }}
        />

        {/* Icon + Title */}
        <div className="mb-4 flex items-center gap-3.5 pr-8">
          <div
            className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-gold/45 bg-blush-soft/75 transition-transform duration-300 group-hover:scale-105"
            aria-hidden="true"
          >
            <EventIcon icon={event.icon} color={event.accentHex} />
          </div>
          <h4 className="font-serif text-[1.85rem] font-medium leading-tight text-maroon-deep">
            {event.name}
          </h4>
        </div>

        {event.description && (
          <p className="mb-5 text-sm leading-relaxed text-muted">
            {event.description}
          </p>
        )}

        {/* Date, Time & Venue Details */}
        <div className="mt-auto space-y-2.5 border-t border-gold/25 pt-4 text-sm text-ink">
          <div className="flex items-start gap-2.5">
            <Calendar className="mt-0.5 h-4 w-4 shrink-0 text-gold-deep" />
            <span>{event.date}</span>
          </div>

          <div className="flex items-start gap-2.5">
            <Clock className="mt-0.5 h-4 w-4 shrink-0 text-gold-deep" />
            <span>{event.time}</span>
          </div>

          {/* Primary Venue with inline small map icon */}
          <div className="flex items-start justify-between gap-2.5">
            <div className="min-w-0">
              <p className="font-medium text-maroon-deep">{event.venue}</p>
              {event.address && (
                <p className="text-xs leading-relaxed text-muted">{event.address}</p>
              )}
            </div>
            <SmallMapLink
              href={event.googleMapsDirectionsUrl}
              label={event.venue}
            />
          </div>

          {/* Optional Follow-Up Block inside the same card (e.g., Lunch or Reception) */}
          {event.followUp && (
            <div className="mt-3.5 rounded-xl border border-gold/30 bg-parchment/60 p-3.5">
              <div className="mb-1.5 flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.22em] text-gold-deep">
                  {event.followUp.label.toLowerCase().includes('lunch') ? (
                    <UtensilsCrossed className="h-3.5 w-3.5" />
                  ) : (
                    <Wine className="h-3.5 w-3.5" />
                  )}
                  <span>{event.followUp.label}</span>
                </span>
                {event.followUp.time && (
                  <span className="inline-flex items-center gap-1 text-xs font-medium text-maroon">
                    <Clock className="h-3 w-3 text-gold-deep" />
                    {event.followUp.time}
                  </span>
                )}
              </div>
              <div className="flex items-start justify-between gap-2.5">
                <div className="min-w-0">
                  <p className="text-sm font-medium text-maroon-deep">
                    {event.followUp.venue}
                  </p>
                  <p className="text-xs leading-relaxed text-muted">
                    {event.followUp.address}
                  </p>
                </div>
                <SmallMapLink
                  href={event.followUp.googleMapsDirectionsUrl}
                  label={event.followUp.venue}
                />
              </div>
            </div>
          )}

          {/* Aesthetic love/marriage/cross symbol filling balanced card space */}
          {!event.followUp && event.footerEmblem && (
            <CardFooterEmblem emblem={event.footerEmblem} />
          )}
        </div>
      </div>
    </motion.article>
  );
}

export function EventsSection() {
  const hasBrideEvents = weddingConfig.brideEvents.length > 0;
  const hasGroomEvents = weddingConfig.groomEvents.length > 0;
  const [activeSide, setActiveSide] = useState<CeremonySide>(
    hasBrideEvents ? 'bride' : 'groom'
  );

  if (!hasBrideEvents && !hasGroomEvents) return null;

  const isBride = activeSide === 'bride';
  const activeEvents = isBride
    ? weddingConfig.brideEvents
    : weddingConfig.groomEvents;

  const tabs: {
    id: CeremonySide;
    label: string;
    name: string;
    host: string;
    datesSummary: string;
  }[] = [];

  if (hasBrideEvents) {
    tabs.push({
      id: 'bride',
      label: 'Bride’s Side',
      name: weddingConfig.couple.bride.fullName,
      host: 'Hosted by the Soshy Family',
      datesSummary: 'May 9 · 12',
    });
  }
  if (hasGroomEvents) {
    tabs.push({
      id: 'groom',
      label: 'Groom’s Side',
      name: weddingConfig.couple.groom.fullName,
      host: 'Hosted by the Raphy Family',
      datesSummary: 'May 15 · 16',
    });
  }

  const activeTabMeta = tabs.find((tab) => tab.id === activeSide) ?? tabs[0];

  const gridClass =
    activeEvents.length >= 3
      ? 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3'
      : activeEvents.length === 2
      ? 'mx-auto max-w-4xl grid-cols-1 md:grid-cols-2'
      : 'mx-auto max-w-lg grid-cols-1';

  return (
    <section
      id="events"
      className="relative overflow-hidden bg-parchment/65 bg-royal-lattice px-5 py-20 sm:px-8 sm:py-28"
    >
      <div className="relative mx-auto max-w-6xl">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.8 }}
          className="mb-10 text-center sm:mb-12"
        >
          <p className="mb-3 text-[11px] font-medium uppercase tracking-[0.3em] text-gold-deep">
            Order of Celebrations
          </p>
          <h2 className="font-serif text-4xl font-medium text-maroon-deep sm:text-5xl md:text-[3.4rem]">
            Wedding Events
          </h2>
          <p className="mx-auto mt-3 max-w-xl font-serif text-lg italic text-muted sm:text-xl">
            Tap either family to view their ceremonies, or tap the map pin for directions
          </p>
          <FloralDivider className="mt-5 text-gold" />
        </motion.div>

        {/* Elegant Segmented Family Switcher */}
        {tabs.length > 1 && (
          <div className="mx-auto mb-9 max-w-lg sm:mb-12">
            <div
              role="tablist"
              aria-label="Choose Bride’s Side or Groom’s Side ceremonies"
              className="grid grid-cols-2 gap-1.5 rounded-full border border-gold/55 bg-ivory/90 p-1.5 shadow-[0_10px_30px_rgba(90,26,38,0.08)] backdrop-blur-sm"
            >
              {tabs.map((tab) => {
                const selected = tab.id === activeSide;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    id={`tab-${tab.id}`}
                    aria-selected={selected}
                    aria-controls={`panel-${tab.id}`}
                    onClick={() => setActiveSide(tab.id)}
                    className={`relative cursor-pointer rounded-full px-3 py-3 text-center transition-colors duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-gold sm:px-5 sm:py-3.5 ${
                      selected
                        ? 'text-ivory'
                        : 'text-maroon hover:text-maroon-deep'
                    }`}
                  >
                    {selected && (
                      <motion.span
                        layoutId="active-ceremony-tab"
                        transition={{
                          type: 'spring',
                          stiffness: 380,
                          damping: 32,
                        }}
                        className="absolute inset-0 rounded-full border border-gold/60 bg-maroon shadow-[0_6px_18px_rgba(90,26,38,0.28)]"
                      />
                    )}
                    <span className="relative z-10 block text-[11px] font-medium uppercase tracking-[0.2em] sm:text-xs">
                      {tab.label}
                    </span>
                    <span
                      className={`relative z-10 mt-0.5 block font-serif text-sm italic sm:text-[15px] ${
                        selected ? 'text-gold-light' : 'text-muted'
                      }`}
                    >
                      {tab.id === 'bride'
                        ? weddingConfig.couple.bride.firstName
                        : weddingConfig.couple.groom.firstName}{' '}
                      &bull; {tab.datesSummary}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* Active Side Animated Ceremony Panel */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeSide}
            id={`panel-${activeSide}`}
            role="tabpanel"
            aria-labelledby={`tab-${activeSide}`}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
          >
            {/* Subtle Host Subtitle */}
            <div className="mb-7 text-center sm:mb-8">
              <p className="text-[10px] font-medium uppercase tracking-[0.3em] text-gold-deep">
                {activeTabMeta.host}
              </p>
              <h3 className="mt-1 font-serif text-2xl font-medium text-maroon-deep sm:text-3xl">
                {activeTabMeta.label} Ceremonies
              </h3>
              <p className="font-serif text-base italic text-muted">
                {activeTabMeta.name}
              </p>
            </div>

            {/* Cards Grid */}
            <div className={`grid gap-6 sm:gap-7 ${gridClass}`}>
              {activeEvents.map((event, idx) => (
                <EventCard key={event.id} event={event} index={idx} />
              ))}
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
