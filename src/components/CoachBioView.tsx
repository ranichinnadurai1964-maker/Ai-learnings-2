import {
  CAREER_TIMELINE,
  COACH_FAQS,
  CREDENTIALS,
  IMAGES,
  TRAINING_PILLARS,
} from '../data/academyData';
import { ResilientImage } from './ResilientImage';

interface CoachBioViewProps {
  onBookSession: () => void;
  onViewSchedule: () => void;
}

export function CoachBioView({ onBookSession, onViewSchedule }: CoachBioViewProps) {
  return (
    <main className="flex-1">
      {/* 1. Coach Authority Hero */}
      <section id="bio-hero" className="bg-charcoal text-on-charcoal py-section">
        <div className="max-w-[1280px] mx-auto px-gutter-md md:px-page-margin grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
          <div className="lg:col-span-5">
            <div className="relative rounded-lg overflow-hidden border border-on-charcoal/20 max-w-md mx-auto">
              <ResilientImage
                src={IMAGES.coachPortrait}
                alt="Coach Mateo Vance holding a match ball on the pitch sideline"
                className="w-full h-96 object-cover object-top"
                fallbackIcon="person"
                fallbackLabel="Coach Mateo Vance"
              />
              <div className="absolute bottom-3 left-3 right-3 p-gutter-md rounded bg-charcoal/90 text-on-charcoal flex items-center justify-between gap-gutter-sm">
                <div>
                  <p className="font-label text-label-sm text-accent uppercase">
                    Head Technical Director
                  </p>
                  <p className="font-title text-title-md text-on-charcoal">Mateo Vance</p>
                </div>
                <span className="px-gutter-sm py-1 rounded-sm bg-light-primary text-light-on-primary font-mono text-label-sm shrink-0">
                  UEFA A
                </span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 flex flex-col gap-gutter-lg">
            <div className="inline-flex items-center gap-gutter-xs self-start px-gutter-md py-gutter-xs rounded-full bg-light-primary text-light-on-primary">
              <span
                className="material-symbols-outlined text-label-lg text-accent"
                aria-hidden="true"
              >
                verified
              </span>
              <span className="font-label text-label-sm uppercase tracking-wider">
                UEFA A-License • SafeSport &amp; CPR Certified
              </span>
            </div>

            <h1 className="font-display text-display-lg-mobile md:text-display-lg uppercase tracking-tight text-balance text-on-charcoal">
              Pro-Level Standards. Youth-First Mentorship.
            </h1>

            <p className="font-body text-body-lg text-on-charcoal/85 max-w-prose text-pretty">
              With nine years competing in NCAA Division I and the USL Championship, Coach Mateo Vance founded Apex Pitch to bring structured, European-style technical coaching to youth players (U10–U18) and collegiate athletes without club-politics fluff.
            </p>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-gutter-md">
              <button
                type="button"
                onClick={onBookSession}
                className="inline-flex items-center justify-center gap-gutter-sm min-h-12 px-gutter-lg py-gutter-sm rounded bg-accent text-on-accent font-label text-label-lg hover:bg-light-secondary-container transition-colors duration-state-change whitespace-nowrap"
              >
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  calendar_month
                </span>
                <span>Book a Session With Mateo</span>
              </button>
              <a
                href="#credentials"
                className="inline-flex items-center justify-center gap-gutter-sm min-h-12 px-gutter-lg py-gutter-sm rounded border border-on-charcoal/35 text-on-charcoal font-label text-label-lg hover:border-accent hover:text-accent transition-colors duration-state-change whitespace-nowrap"
              >
                <span>Inspect Verified Licenses</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Verified Licenses & Safety Standards */}
      <section id="credentials" className="py-section bg-light-surface">
        <div className="max-w-[1280px] mx-auto px-gutter-md md:px-page-margin flex flex-col gap-gutter-xl">
          <div className="flex flex-col gap-gutter-xs">
            <span className="font-label text-label-sm uppercase tracking-wider text-light-primary">
              Parent &amp; Club Trust Signals
            </span>
            <h2 className="font-display text-display-md-mobile md:text-display-md text-light-on-surface uppercase">
              Verified Licenses &amp; Safety Standards
            </h2>
            <p className="font-body text-body-md text-light-on-surface-variant max-w-prose">
              Every coaching block adheres to strict youth-safety ratios, concussion protocols, and annual background screening.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-lg items-stretch">
            {CREDENTIALS.map((cred) => (
              <article
                key={cred.code}
                className="h-full p-gutter-lg rounded-md bg-light-surface-container-lowest border border-light-outline-variant flex flex-col justify-between gap-gutter-md"
              >
                <div className="flex flex-col gap-gutter-sm">
                  <span className="inline-flex items-center justify-center w-10 h-10 rounded bg-light-secondary-container text-light-on-secondary-container">
                    <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                      {cred.icon}
                    </span>
                  </span>
                  <h3 className="font-title text-title-lg text-light-on-surface">{cred.title}</h3>
                  <p className="font-body text-body-sm text-light-on-surface-variant">
                    {cred.description}
                  </p>
                </div>
                <div className="pt-gutter-sm border-t border-light-outline-variant flex items-center justify-between font-mono text-label-sm text-light-primary tabular-nums">
                  <span>{cred.code}</span>
                  <span>{cred.status}</span>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Playing & Coaching Career Timeline + Training Philosophy */}
      <section className="py-section bg-light-surface-container-low border-y border-light-outline-variant">
        <div className="max-w-[1280px] mx-auto px-gutter-md md:px-page-margin grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl">
          {/* Career Timeline */}
          <div className="lg:col-span-6 flex flex-col gap-gutter-lg">
            <div className="flex flex-col gap-gutter-xs">
              <span className="font-label text-label-sm uppercase tracking-wider text-light-primary">
                Track Record
              </span>
              <h2 className="font-display text-display-md-mobile md:text-display-md text-light-on-surface uppercase">
                Playing &amp; Coaching Timeline
              </h2>
            </div>

            <div className="flex flex-col gap-gutter-md">
              {CAREER_TIMELINE.map((item) => (
                <div
                  key={item.period}
                  className="p-gutter-lg rounded-md bg-light-surface-container-lowest border border-light-outline-variant flex flex-col gap-gutter-xs"
                >
                  <span className="font-mono text-label-sm text-light-primary tabular-nums">
                    {item.period}
                  </span>
                  <h3 className="font-title text-title-lg text-light-on-surface">{item.role}</h3>
                  <p className="font-body text-body-md text-light-on-surface-variant text-balance">
                    {item.summary}
                  </p>
                </div>
              ))}
            </div>

            {/* Pitchside Mentorship Visual Showcase */}
            <div className="relative rounded-md overflow-hidden border border-light-outline-variant bg-charcoal">
              <ResilientImage
                src={IMAGES.coachMentorshipPitch}
                alt="Coach Mateo Vance instructing youth academy players under evening stadium floodlights"
                className="w-full aspect-[4/3] object-cover object-center"
                fallbackIcon="groups"
                fallbackLabel="Pitchside Mentorship Session"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-charcoal/95 via-charcoal/35 to-transparent pointer-events-none" />
              <div className="absolute bottom-0 left-0 right-0 p-gutter-lg flex flex-col sm:flex-row sm:items-end justify-between gap-gutter-md">
                <div className="flex flex-col gap-gutter-xs">
                  <span className="font-label text-label-sm uppercase tracking-wider text-accent">
                    Westfield Stadium · Evening Cohort
                  </span>
                  <p className="font-title text-title-lg text-on-charcoal">
                    Live Tactical Feedback Under Floodlights
                  </p>
                </div>
                <button
                  type="button"
                  onClick={onViewSchedule}
                  className="shrink-0 inline-flex items-center justify-center gap-gutter-xs min-h-10 px-gutter-md py-gutter-xs rounded bg-accent text-on-accent font-label text-label-sm hover:bg-light-secondary-container transition-colors duration-state-change whitespace-nowrap"
                >
                  <span>View Schedule</span>
                  <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                    arrow_forward
                  </span>
                </button>
              </div>
            </div>
          </div>

          {/* Philosophy & FAQ */}
          <div className="lg:col-span-6 flex flex-col gap-gutter-lg">
            <div className="flex flex-col gap-gutter-xs">
              <span className="font-label text-label-sm uppercase tracking-wider text-light-primary">
                Methodology
              </span>
              <h2 className="font-display text-display-md-mobile md:text-display-md text-light-on-surface uppercase">
                Three-Pillar Training Philosophy
              </h2>
            </div>

            <div className="rounded-md overflow-hidden border border-light-outline-variant bg-light-surface-container-lowest">
              <ResilientImage
                src={IMAGES.drillAction}
                alt="Academy players performing structured technical drills"
                className="w-full h-56 object-cover"
                fallbackIcon="sports_soccer"
                fallbackLabel="Three-Pillar Technical Drills"
              />
              <div className="p-gutter-lg flex flex-col gap-gutter-md">
                {TRAINING_PILLARS.map((pillar) => (
                  <div key={pillar.title}>
                    <h3 className="font-title text-title-md text-light-on-surface">
                      {pillar.title}
                    </h3>
                    <p className="font-body text-body-sm text-light-on-surface-variant">
                      {pillar.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Parent & Athlete FAQ */}
            <div className="flex flex-col gap-gutter-sm">
              <h3 className="font-headline text-headline-md text-light-on-surface">
                Common Parent &amp; Athlete Questions
              </h3>
              {COACH_FAQS.map((faq) => (
                <details
                  key={faq.question}
                  open={faq.defaultOpen}
                  className="p-gutter-md rounded-md bg-light-surface-container-lowest border border-light-outline-variant"
                >
                  <summary className="font-title text-title-md text-light-on-surface cursor-pointer">
                    {faq.question}
                  </summary>
                  <p className="font-body text-body-sm text-light-on-surface-variant pt-gutter-xs">
                    {faq.answer}
                  </p>
                </details>
              ))}
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
