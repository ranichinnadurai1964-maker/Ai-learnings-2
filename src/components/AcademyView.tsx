import { useState, FormEvent } from 'react';
import {
  AgeGroupFilter,
  ConfirmedBooking,
  GEAR_PRODUCTS,
  GearCategory,
  GearProduct,
  IMAGES,
  PLAYER_RESULTS,
  SESSIONS,
  SessionFormatFilter,
} from '../data/academyData';
import { ResilientImage } from './ResilientImage';

interface AcademyViewProps {
  selectedSessionId: string;
  confirmedBookings: ConfirmedBooking[];
  onSelectSessionAndBook: (sessionId: string) => void;
  onAddToBag: (product: GearProduct, size: string) => void;
  onViewCoach: () => void;
}

const AGE_FILTERS: AgeGroupFilter[] = ['All', 'U10–U14', 'U15–U18', 'College / Elite'];
const FORMAT_FILTERS: SessionFormatFilter[] = ['All', 'Small Group', '1-on-1 Lab'];
const GEAR_CATEGORIES: GearCategory[] = ['All', 'Apparel', 'Protection', 'Equipment', 'Bundles'];

export function AcademyView({
  selectedSessionId,
  confirmedBookings,
  onSelectSessionAndBook,
  onAddToBag,
  onViewCoach,
}: AcademyViewProps) {
  const [ageFilter, setAgeFilter] = useState<AgeGroupFilter>('All');
  const [formatFilter, setFormatFilter] = useState<SessionFormatFilter>('All');
  const [gearCategory, setGearCategory] = useState<GearCategory>('All');
  const [selectedSizes, setSelectedSizes] = useState<Record<string, string>>(() =>
    Object.fromEntries(GEAR_PRODUCTS.map((p) => [p.id, p.defaultSize]))
  );
  const [recentlyAddedId, setRecentlyAddedId] = useState<string | null>(null);

  // Assessment inquiry form state
  const [inquiryName, setInquiryName] = useState('');
  const [inquiryEmail, setInquiryEmail] = useState('');
  const [inquiryAge, setInquiryAge] = useState('U10–U14');
  const [inquiryNotes, setInquiryNotes] = useState('');
  const [inquiryError, setInquiryError] = useState<string | null>(null);
  const [inquirySubmitted, setInquirySubmitted] = useState(false);

  const filteredSessions = SESSIONS.filter((sess) => {
    const matchAge = ageFilter === 'All' || sess.ageGroup === ageFilter;
    const matchFormat = formatFilter === 'All' || sess.format === formatFilter;
    return matchAge && matchFormat;
  });

  const filteredGear = GEAR_PRODUCTS.filter(
    (prod) => gearCategory === 'All' || prod.category === gearCategory
  );

  const handleAddProduct = (product: GearProduct) => {
    const size = selectedSizes[product.id] || product.defaultSize;
    onAddToBag(product, size);
    setRecentlyAddedId(product.id);
    window.setTimeout(() => {
      setRecentlyAddedId((curr) => (curr === product.id ? null : curr));
    }, 1500);
  };

  const handleInquirySubmit = (e: FormEvent) => {
    e.preventDefault();
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!inquiryName.trim()) {
      setInquiryError('Please enter the player or parent name.');
      return;
    }
    if (!emailPattern.test(inquiryEmail.trim())) {
      setInquiryError('Please enter a valid email address.');
      return;
    }
    setInquiryError(null);
    setInquirySubmitted(true);
  };

  return (
    <main className="flex-1">
      {/* Academy Hero */}
      <section id="academy-hero" className="bg-charcoal text-on-charcoal py-section">
        <div className="max-w-[1280px] mx-auto px-gutter-md md:px-page-margin flex flex-col gap-gutter-xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-stretch">
            <div className="lg:col-span-6 flex flex-col justify-center gap-gutter-lg">
              <span className="font-label text-label-sm uppercase tracking-wider text-accent">
                North Turf · Westfield Stadium · Eastside Dome
              </span>

              <h1 className="font-display text-display-lg-mobile md:text-display-lg uppercase tracking-tight text-balance text-on-charcoal">
                Structured Technical Mastery For Youth &amp; Collegiate Players.
              </h1>

              <p className="font-body text-body-lg text-on-charcoal/85 max-w-prose">
                Small-group sessions capped at six athletes and precision 1-on-1 biomechanical labs led directly by UEFA A-Licensed Coach Mateo Vance.
              </p>

              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-gutter-md">
                <a
                  href="#schedule"
                  className="inline-flex items-center justify-center gap-gutter-sm min-h-12 px-gutter-lg py-gutter-sm rounded bg-accent text-on-accent font-label text-label-lg hover:bg-light-secondary-container transition-colors duration-state-change whitespace-nowrap"
                >
                  <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                    calendar_month
                  </span>
                  <span>View Training Schedule</span>
                </a>
                <button
                  type="button"
                  onClick={onViewCoach}
                  className="inline-flex items-center justify-center gap-gutter-sm min-h-12 px-gutter-lg py-gutter-sm rounded border border-on-charcoal/35 text-on-charcoal font-label text-label-lg hover:border-accent hover:text-accent transition-colors duration-state-change whitespace-nowrap"
                >
                  <span>Inspect Coach Credentials</span>
                </button>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="h-full min-h-[280px] rounded-lg overflow-hidden border border-on-charcoal/20">
                <ResilientImage
                  src={IMAGES.academyHeroPitch}
                  alt="Floodlit turf pitch prepared with cones, hurdles, and match balls for technical training"
                  className="w-full h-full lg:h-full object-cover"
                  fallbackIcon="stadium"
                  fallbackLabel="Apex Pitch Training Ground"
                />
              </div>
            </div>
          </div>

          {/* 4-Column KPI Strip */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-gutter-md pt-gutter-lg border-t border-on-charcoal/15">
            <div className="p-gutter-md rounded-md bg-light-inverse-surface/60 border border-on-charcoal/10">
              <p className="font-mono text-headline-md text-accent tabular-nums">420+</p>
              <p className="font-body text-body-sm text-on-charcoal/80">
                Active youth &amp; collegiate trainees
              </p>
            </div>
            <div className="p-gutter-md rounded-md bg-light-inverse-surface/60 border border-on-charcoal/10">
              <p className="font-mono text-headline-md text-accent tabular-nums">38</p>
              <p className="font-body text-body-sm text-on-charcoal/80">
                NCAA D1, D2 &amp; D3 commitments
              </p>
            </div>
            <div className="p-gutter-md rounded-md bg-light-inverse-surface/60 border border-on-charcoal/10">
              <p className="font-mono text-headline-md text-accent tabular-nums">6 : 1</p>
              <p className="font-body text-body-sm text-on-charcoal/80">
                Strict max player-to-coach ratio
              </p>
            </div>
            <div className="p-gutter-md rounded-md bg-light-inverse-surface/60 border border-on-charcoal/10">
              <p className="font-mono text-headline-md text-accent tabular-nums">24 hr</p>
              <p className="font-body text-body-sm text-on-charcoal/80">
                Free rain or schedule credit
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Confirmed Bookings Banner (if user completed a booking in this session) */}
      {confirmedBookings.length > 0 && (
        <section className="bg-light-secondary-container/35 border-b border-light-outline-variant py-gutter-md">
          <div className="max-w-[1280px] mx-auto px-gutter-md md:px-page-margin flex flex-col sm:flex-row sm:items-center justify-between gap-gutter-sm">
            <div className="flex items-center gap-gutter-sm">
              <span className="material-symbols-outlined text-title-lg text-light-primary" aria-hidden="true">
                check_circle
              </span>
              <p className="font-body text-body-md text-light-on-surface">
                Latest Reservation: <strong>{confirmedBookings[0].playerName}</strong> —{' '}
                {confirmedBookings[0].sessionTitle} ({confirmedBookings[0].sessionDay},{' '}
                <span className="font-mono tabular-nums">{confirmedBookings[0].sessionCode}</span>)
              </p>
            </div>
            <span className="font-mono text-label-sm text-light-primary uppercase">
              {confirmedBookings.length}{' '}
              {confirmedBookings.length === 1 ? 'Confirmed Booking' : 'Confirmed Bookings'}
            </span>
          </div>
        </section>
      )}

      {/* 1. Training Schedule */}
      <section id="schedule" className="py-section bg-light-surface">
        <div className="max-w-[1280px] mx-auto px-gutter-md md:px-page-margin flex flex-col gap-gutter-xl">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-lg">
            <div className="flex flex-col gap-gutter-xs">
              <span className="font-label text-label-sm uppercase tracking-wider text-light-primary">
                Upcoming Weekly Blocks
              </span>
              <h2 className="font-display text-display-md-mobile md:text-display-md text-light-on-surface uppercase">
                Live Pitch Training Schedule
              </h2>
              <p className="font-body text-body-md text-light-on-surface-variant max-w-prose">
                Filter by age bracket or format, then lock in your slot directly into encrypted checkout.
              </p>
            </div>

            {/* Interactive Filters */}
            <div className="flex flex-col sm:flex-row gap-gutter-sm">
              <div
                role="group"
                aria-label="Filter by age group"
                className="flex flex-wrap items-center gap-1 p-1 rounded-md bg-light-surface-container-low border border-light-outline-variant"
              >
                {AGE_FILTERS.map((age) => (
                  <button
                    key={age}
                    type="button"
                    onClick={() => setAgeFilter(age)}
                    className={`px-3 py-1.5 rounded text-label-sm font-label transition-colors duration-state-change whitespace-nowrap ${
                      ageFilter === age
                        ? 'bg-light-primary text-light-on-primary'
                        : 'text-light-on-surface-variant hover:text-light-on-surface'
                    }`}
                  >
                    {age}
                  </button>
                ))}
              </div>

              <div
                role="group"
                aria-label="Filter by session format"
                className="flex items-center gap-1 p-1 rounded-md bg-light-surface-container-low border border-light-outline-variant"
              >
                {FORMAT_FILTERS.map((fmt) => (
                  <button
                    key={fmt}
                    type="button"
                    onClick={() => setFormatFilter(fmt)}
                    className={`px-3 py-1.5 rounded text-label-sm font-label transition-colors duration-state-change whitespace-nowrap ${
                      formatFilter === fmt
                        ? 'bg-charcoal text-on-charcoal'
                        : 'text-light-on-surface-variant hover:text-light-on-surface'
                    }`}
                  >
                    {fmt}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {filteredSessions.length === 0 ? (
            <div className="p-gutter-xl rounded-md bg-light-surface-container-lowest border border-light-outline-variant text-center flex flex-col items-center gap-gutter-sm">
              <p className="font-title text-title-lg text-light-on-surface">
                No sessions match that filter combination
              </p>
              <button
                type="button"
                onClick={() => {
                  setAgeFilter('All');
                  setFormatFilter('All');
                }}
                className="min-h-10 px-gutter-md py-1 rounded bg-light-primary text-light-on-primary font-label text-label-sm"
              >
                Reset Schedule Filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter-lg items-stretch">
              {filteredSessions.map((session) => {
                const isSelected = session.id === selectedSessionId;
                return (
                  <article
                    key={session.id}
                    className={`h-full p-gutter-lg rounded-md bg-light-surface-container-lowest flex flex-col justify-between gap-gutter-md transition-colors duration-state-change ${
                      isSelected
                        ? 'border-2 border-light-primary'
                        : 'border border-light-outline-variant'
                    }`}
                  >
                    <div className="flex flex-col gap-gutter-sm">
                      <div className="flex items-center justify-between gap-gutter-sm font-label text-label-sm text-light-primary">
                        <span>
                          {session.ageGroup} · {session.format}
                        </span>
                        <span className="font-mono tabular-nums text-light-on-surface-variant">
                          {session.spotsLeft} {session.spotsLeft === 1 ? 'spot' : 'spots'} left
                        </span>
                      </div>

                      <h3 className="font-title text-title-lg text-light-on-surface">
                        {session.title}
                      </h3>

                      <p className="font-body text-body-sm text-light-on-surface-variant">
                        {session.focus}
                      </p>

                      <div className="pt-gutter-xs flex flex-col gap-1 font-body text-body-sm text-light-on-surface">
                        <span className="font-mono tabular-nums">
                          {session.day} · {session.time}
                        </span>
                        <span className="text-light-primary font-label">{session.pitch}</span>
                      </div>
                    </div>

                    <div className="pt-gutter-md border-t border-light-outline-variant flex items-center justify-between gap-gutter-sm">
                      <span className="font-mono text-title-lg text-light-on-surface tabular-nums">
                        ${session.price.toFixed(2)}
                      </span>
                      <button
                        type="button"
                        onClick={() => onSelectSessionAndBook(session.id)}
                        className="min-h-10 px-gutter-md py-gutter-xs rounded bg-light-primary text-light-on-primary font-label text-label-sm hover:bg-light-primary-container transition-colors duration-state-change whitespace-nowrap"
                      >
                        Select &amp; Book
                      </button>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </div>
      </section>

      {/* 2. Custom Gear Store */}
      <section
        id="store"
        className="py-section bg-light-surface-container-low border-y border-light-outline-variant"
      >
        <div className="max-w-[1280px] mx-auto px-gutter-md md:px-page-margin flex flex-col gap-gutter-xl">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-lg">
            <div className="flex flex-col gap-gutter-xs">
              <span className="font-label text-label-sm uppercase tracking-wider text-light-primary">
                Pitchside Pickup or Home Delivery
              </span>
              <h2 className="font-display text-display-md-mobile md:text-display-md text-light-on-surface uppercase">
                Custom Academy Gear Store
              </h2>
              <p className="font-body text-body-md text-light-on-surface-variant max-w-prose">
                Use promo code <span className="font-mono text-light-primary">TRAINEE15</span> at checkout for 15% off all academy gear.
              </p>
            </div>

            <div
              role="group"
              aria-label="Filter gear by category"
              className="flex flex-wrap items-center gap-1 p-1 rounded-md bg-light-surface-container-lowest border border-light-outline-variant"
            >
              {GEAR_CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setGearCategory(cat)}
                  className={`px-3 py-1.5 rounded text-label-sm font-label transition-colors duration-state-change whitespace-nowrap ${
                    gearCategory === cat
                      ? 'bg-light-primary text-light-on-primary'
                      : 'text-light-on-surface-variant hover:text-light-on-surface'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter-lg items-stretch">
            {filteredGear.map((product) => {
              const currentSize = selectedSizes[product.id] || product.defaultSize;
              const isJustAdded = recentlyAddedId === product.id;

              return (
                <article
                  key={product.id}
                  className="h-full rounded-md bg-light-surface-container-lowest border border-light-outline-variant overflow-hidden flex flex-col justify-between"
                >
                  <div>
                    <div className="aspect-[4/3] bg-light-surface-container-low border-b border-light-outline-variant overflow-hidden">
                      <ResilientImage
                        src={product.image}
                        alt={product.name}
                        className="w-full h-full object-cover"
                        fallbackIcon="checkroom"
                        fallbackLabel={product.name}
                      />
                    </div>
                    <div className="p-gutter-lg flex flex-col gap-gutter-xs">
                      <div className="flex items-center justify-between gap-gutter-sm text-label-sm font-label text-light-on-surface-variant uppercase">
                        <span>{product.category}</span>
                        {product.highlight && (
                          <span className="text-light-primary">{product.highlight}</span>
                        )}
                      </div>
                      <h3 className="font-title text-title-lg text-light-on-surface">
                        {product.name}
                      </h3>
                      <p className="font-body text-body-sm text-light-on-surface-variant">
                        {product.description}
                      </p>
                    </div>
                  </div>

                  <div className="px-gutter-lg pb-gutter-lg pt-gutter-sm flex flex-col gap-gutter-md">
                    <div className="flex flex-wrap items-center gap-1.5">
                      {product.sizes.map((size) => (
                        <button
                          key={size}
                          type="button"
                          onClick={() =>
                            setSelectedSizes((prev) => ({ ...prev, [product.id]: size }))
                          }
                          className={`px-2.5 py-1 rounded-sm font-mono text-label-sm border transition-colors duration-state-change ${
                            currentSize === size
                              ? 'border-light-primary bg-light-surface-container-low text-light-primary'
                              : 'border-light-outline-variant text-light-on-surface-variant hover:border-light-primary'
                          }`}
                        >
                          {size}
                        </button>
                      ))}
                    </div>

                    <div className="pt-gutter-sm border-t border-light-outline-variant flex items-center justify-between gap-gutter-sm">
                      <span className="font-mono text-title-lg text-light-on-surface tabular-nums">
                        ${product.price.toFixed(2)}
                      </span>
                      <button
                        type="button"
                        onClick={() => handleAddProduct(product)}
                        className={`min-h-10 px-gutter-md py-gutter-xs rounded font-label text-label-sm transition-colors duration-state-change whitespace-nowrap ${
                          isJustAdded
                            ? 'bg-accent text-on-accent'
                            : 'bg-charcoal text-on-charcoal hover:bg-light-primary'
                        }`}
                      >
                        {isJustAdded ? 'Added to Bag' : 'Add to Bag'}
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. Player Results & Free Technical Assessment */}
      <section id="results" className="py-section bg-light-surface">
        <div className="max-w-[1280px] mx-auto px-gutter-md md:px-page-margin grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
          <div className="lg:col-span-7 flex flex-col gap-gutter-lg">
            <div className="flex flex-col gap-gutter-xs">
              <span className="font-label text-label-sm uppercase tracking-wider text-light-primary">
                Verified Development Outcomes
              </span>
              <h2 className="font-display text-display-md-mobile md:text-display-md text-light-on-surface uppercase">
                Player &amp; Parent Results
              </h2>
            </div>

            <div className="flex flex-col gap-gutter-md">
              {PLAYER_RESULTS.map((item) => (
                <article
                  key={item.name}
                  className="p-gutter-lg rounded-md bg-light-surface-container-lowest border border-light-outline-variant flex flex-col gap-gutter-xs"
                >
                  <div className="flex flex-wrap items-center justify-between gap-gutter-sm">
                    <h3 className="font-title text-title-lg text-light-on-surface">{item.name}</h3>
                    <span className="font-mono text-label-sm text-light-primary tabular-nums">
                      {item.metric}
                    </span>
                  </div>
                  <p className="font-label text-label-sm text-light-on-surface-variant">
                    {item.program}
                  </p>
                  <p className="font-body text-body-md text-light-on-surface pt-gutter-xs">
                    “{item.quote}”
                  </p>
                </article>
              ))}
            </div>
          </div>

          {/* Direct Assessment Request Form */}
          <div className="lg:col-span-5 p-gutter-lg md:p-gutter-xl rounded-md bg-light-surface-container-lowest border border-light-outline-variant flex flex-col gap-gutter-md">
            <div className="flex flex-col gap-gutter-xs">
              <span className="font-label text-label-sm uppercase tracking-wider text-light-primary">
                Not Sure Which Track Fits?
              </span>
              <h3 className="font-headline text-headline-lg text-light-on-surface">
                Request a 15-Minute Player Assessment
              </h3>
              <p className="font-body text-body-sm text-light-on-surface-variant">
                Coach Mateo reviews your age group, club schedule, and film to recommend the right group or 1-on-1 block.
              </p>
            </div>

            {inquirySubmitted ? (
              <div className="p-gutter-md rounded-md bg-light-surface-container-low border border-light-primary flex flex-col gap-gutter-sm">
                <div className="flex items-center gap-gutter-xs text-light-primary font-title text-title-md">
                  <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                    check_circle
                  </span>
                  <span>Assessment Request Received</span>
                </div>
                <p className="font-body text-body-sm text-light-on-surface-variant">
                  Thanks, {inquiryName}. Coach Mateo will reply to{' '}
                  <span className="font-mono text-light-on-surface">{inquiryEmail}</span> within 24 hours with recommended {inquiryAge} pitch times.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setInquirySubmitted(false);
                    setInquiryName('');
                    setInquiryEmail('');
                    setInquiryNotes('');
                  }}
                  className="self-start font-label text-label-sm text-light-primary hover:underline"
                >
                  Send Another Request
                </button>
              </div>
            ) : (
              <form onSubmit={handleInquirySubmit} className="flex flex-col gap-gutter-md" noValidate>
                <label className="flex flex-col gap-gutter-xs">
                  <span className="font-label text-label-lg text-light-on-surface">
                    Player or Parent Name
                  </span>
                  <input
                    type="text"
                    value={inquiryName}
                    onChange={(e) => setInquiryName(e.target.value)}
                    placeholder="e.g. Jordan Rivera"
                    required
                    className="w-full min-h-11 px-gutter-md py-gutter-sm rounded bg-light-surface-container-lowest border border-light-outline-variant text-light-on-surface font-body text-body-md focus:border-light-primary focus:ring-1 focus:ring-light-primary"
                  />
                </label>

                <label className="flex flex-col gap-gutter-xs">
                  <span className="font-label text-label-lg text-light-on-surface">
                    Contact Email
                  </span>
                  <input
                    type="email"
                    value={inquiryEmail}
                    onChange={(e) => setInquiryEmail(e.target.value)}
                    placeholder="parent@example.org"
                    required
                    className="w-full min-h-11 px-gutter-md py-gutter-sm rounded bg-light-surface-container-lowest border border-light-outline-variant text-light-on-surface font-body text-body-md focus:border-light-primary focus:ring-1 focus:ring-light-primary"
                  />
                </label>

                <label className="flex flex-col gap-gutter-xs">
                  <span className="font-label text-label-lg text-light-on-surface">
                    Age Bracket
                  </span>
                  <select
                    value={inquiryAge}
                    onChange={(e) => setInquiryAge(e.target.value)}
                    className="w-full min-h-11 px-gutter-md py-gutter-sm rounded bg-light-surface-container-lowest border border-light-outline-variant text-light-on-surface font-body text-body-md focus:border-light-primary focus:ring-1 focus:ring-light-primary"
                  >
                    <option value="U10–U14">School Kids U10–U14</option>
                    <option value="U15–U18">High School U15–U18</option>
                    <option value="College / Elite">College / Elite (18–23)</option>
                  </select>
                </label>

                <label className="flex flex-col gap-gutter-xs">
                  <span className="font-label text-label-lg text-light-on-surface">
                    Training Goals
                  </span>
                  <textarea
                    rows={2}
                    value={inquiryNotes}
                    onChange={(e) => setInquiryNotes(e.target.value)}
                    placeholder="Weak foot, scanning speed, tryout prep..."
                    className="w-full px-gutter-md py-gutter-sm rounded bg-light-surface-container-lowest border border-light-outline-variant text-light-on-surface font-body text-body-md focus:border-light-primary focus:ring-1 focus:ring-light-primary"
                  />
                </label>

                {inquiryError && (
                  <p role="alert" className="font-body text-body-sm text-light-error">
                    {inquiryError}
                  </p>
                )}

                <button
                  type="submit"
                  className="min-h-12 px-gutter-lg py-gutter-sm rounded bg-light-primary text-light-on-primary font-label text-label-lg hover:bg-light-primary-container transition-colors duration-state-change"
                >
                  Request Free Assessment
                </button>
              </form>
            )}
          </div>
        </div>
      </section>
    </main>
  );
}
