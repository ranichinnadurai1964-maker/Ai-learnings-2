export function Footer() {
  return (
    <footer className="bg-charcoal text-on-charcoal border-t border-light-outline/30">
      <div className="max-w-[1280px] mx-auto px-gutter-md md:px-page-margin py-section grid grid-cols-1 md:grid-cols-3 gap-gutter-xl">
        <div className="flex flex-col gap-gutter-sm">
          <div className="flex items-center gap-gutter-sm">
            <span className="inline-flex items-center justify-center w-8 h-8 rounded bg-accent text-on-accent shrink-0">
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                sports_soccer
              </span>
            </span>
            <span className="font-display text-headline-md uppercase text-on-charcoal">
              Apex Pitch Academy
            </span>
          </div>
          <p className="font-body text-body-md text-on-charcoal/75 max-w-sm">
            UEFA A-Licensed football development and custom player equipment for youth, high school, and collegiate athletes.
          </p>
        </div>

        <div className="flex flex-col gap-gutter-sm">
          <h3 className="font-headline text-headline-md text-on-charcoal">
            Pitch Locations &amp; Hours
          </h3>
          <ul className="flex flex-col gap-gutter-xs font-body text-body-sm text-on-charcoal/80">
            <li>North Turf Pitch 2 — 1420 Ridgeway Blvd</li>
            <li>Westfield Stadium — 880 Collegiate Way</li>
            <li>Eastside Dome — 310 Harbor Industrial Pkwy</li>
            <li className="pt-gutter-xs font-mono text-accent">
              Mon–Fri 3:30 PM – 8:30 PM • Sat–Sun 8:00 AM – 4:00 PM
            </li>
          </ul>
        </div>

        <div className="flex flex-col gap-gutter-sm">
          <h3 className="font-headline text-headline-md text-on-charcoal">
            Direct Coach Inquiry
          </h3>
          <div className="flex flex-col gap-gutter-sm">
            <a
              href="https://wa.me/15550194820"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-gutter-sm self-start px-gutter-md py-gutter-sm rounded bg-light-primary text-light-on-primary font-label text-label-lg hover:bg-light-primary-container transition-colors duration-state-change"
            >
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                chat
              </span>
              <span>WhatsApp Coach Mateo</span>
            </a>
            <a
              href="tel:+15550194820"
              className="font-mono text-mono-md text-on-charcoal/90 hover:text-accent tabular-nums"
            >
              +1 (555) 019-4820
            </a>
            <div className="flex items-center gap-gutter-md pt-gutter-xs font-label text-label-sm text-on-charcoal/75">
              <span>IG: @apexpitch.fc</span>
              <span>•</span>
              <span>YT: ApexPitchDrills</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
