import { useState, FormEvent } from 'react';
import {
  BagItem,
  ConfirmedBooking,
  GEAR_PRODUCTS,
  SESSIONS,
} from '../data/academyData';
import { ResilientImage } from './ResilientImage';

interface CheckoutViewProps {
  selectedSessionId: string;
  onSelectSession: (id: string) => void;
  gearItems: BagItem[];
  onToggleStarterPack: () => void;
  onRemoveGearItem: (index: number) => void;
  onUpdateGearQty: (index: number, delta: number) => void;
  onCompleteOrder: (booking: ConfirmedBooking) => void;
  onReturnToAcademy: () => void;
}

const CHECKOUT_SESSIONS = SESSIONS.slice(0, 3);

export function CheckoutView({
  selectedSessionId,
  onSelectSession,
  gearItems,
  onToggleStarterPack,
  onRemoveGearItem,
  onUpdateGearQty,
  onCompleteOrder,
  onReturnToAcademy,
}: CheckoutViewProps) {
  const [currentStep, setCurrentStep] = useState<1 | 2 | 3>(1);
  const [fulfillment, setFulfillment] = useState<'pickup' | 'shipping'>('pickup');
  const [promoInput, setPromoInput] = useState('');
  const [promoActive, setPromoActive] = useState(false);
  const [promoMsg, setPromoMsg] = useState<string | null>(null);

  // Step 2 Athlete & Guardian fields (matching defaults in Stitch HTML)
  const [playerName, setPlayerName] = useState('Lucas Alvarez');
  const [ageGroup, setAgeGroup] = useState('School Kids U10–U14');
  const [email, setEmail] = useState('elena.alvarez@example.org');
  const [phone, setPhone] = useState('(555) 284-9102');
  const [skillLevel, setSkillLevel] = useState('Club / Travel Academy');
  const [position, setPosition] = useState('Central Midfielder');
  const [notes, setNotes] = useState('');
  const [step2Error, setStep2Error] = useState<string | null>(null);

  // Step 3 Card fields (matching defaults in Stitch HTML)
  const [cardNumber, setCardNumber] = useState('4242 4242 4242 4242');
  const [expiry, setExpiry] = useState('09 / 28');
  const [cvc, setCvc] = useState('842');
  const [zip, setZip] = useState('94107');
  const [step3Error, setStep3Error] = useState<string | null>(null);

  const [confirmation, setConfirmation] = useState<ConfirmedBooking | null>(null);

  // Make sure selected session is always available in checkout session list
  const activeSession =
    SESSIONS.find((s) => s.id === selectedSessionId) || CHECKOUT_SESSIONS[0];
  const displayedSessions = CHECKOUT_SESSIONS.some((s) => s.id === activeSession.id)
    ? CHECKOUT_SESSIONS
    : [activeSession, ...CHECKOUT_SESSIONS.slice(0, 2)];

  const hasStarterPack = gearItems.some((item) => item.id === 'prod-6');
  const starterPackProduct = GEAR_PRODUCTS.find((p) => p.id === 'prod-6')!;

  const gearSubtotal = gearItems.reduce((sum, i) => sum + i.price * i.qty, 0);
  const discount = promoActive ? gearSubtotal * 0.15 : 0;
  const shipping = fulfillment === 'shipping' && gearItems.length > 0 ? 6.99 : 0;
  const total = activeSession.price + (gearSubtotal - discount) + shipping;

  const validateStep2 = (): boolean => {
    if (!playerName.trim()) {
      setStep2Error('Please enter the player full name.');
      return false;
    }
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email.trim())) {
      setStep2Error('Please enter a valid parent or athlete email.');
      return false;
    }
    if (phone.replace(/\D/g, '').length < 7) {
      setStep2Error('Please enter a valid mobile phone number for pitch SMS updates.');
      return false;
    }
    setStep2Error(null);
    return true;
  };

  const handleStepNavigation = (target: 1 | 2 | 3) => {
    if (target === 3 && currentStep < 3 && !validateStep2()) {
      setCurrentStep(2);
      return;
    }
    setCurrentStep(target);
  };

  const applyPromoCode = (code: string) => {
    if (code.trim().toUpperCase() === 'TRAINEE15') {
      setPromoActive(true);
      setPromoMsg('TRAINEE15 applied: 15% off custom gear.');
    } else {
      setPromoActive(false);
      setPromoMsg('Invalid code. Use TRAINEE15 for 15% off.');
    }
  };

  const finalizeBooking = () => {
    const cleanPlayer = playerName.trim() || 'Athlete';
    const sessionCode = 'APX-' + Math.floor(1000 + Math.random() * 9000);
    const orderCode = 'GEAR-' + Math.floor(10000 + Math.random() * 90000);
    const confirmed: ConfirmedBooking = {
      sessionCode,
      orderCode,
      playerName: cleanPlayer,
      sessionTitle: activeSession.title,
      sessionDay: activeSession.day,
      sessionTime: activeSession.time,
      sessionPitch: activeSession.pitch,
      fulfillment,
      totalFormatted: `$${total.toFixed(2)}`,
      timestamp: new Date().toISOString(),
    };
    setConfirmation(confirmed);
    onCompleteOrder(confirmed);
  };

  const handlePaymentSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!validateStep2()) {
      setCurrentStep(2);
      return;
    }
    if (cardNumber.replace(/\s+/g, '').length < 12 || !expiry.trim() || !cvc.trim() || !zip.trim()) {
      setStep3Error('Please complete all payment card fields before confirming.');
      return;
    }
    setStep3Error(null);
    finalizeBooking();
  };

  const handleStartAnother = () => {
    setConfirmation(null);
    setCurrentStep(1);
  };

  const stepsMeta = [
    { num: 1 as const, title: 'Session & Gear', subtitle: 'Verify slot & kit' },
    { num: 2 as const, title: 'Athlete & Guardian', subtitle: 'Player & safety info' },
    { num: 3 as const, title: 'Payment & Confirm', subtitle: 'Instant confirmation' },
  ];

  return (
    <main className="flex-1 py-gutter-xl md:py-12">
      <div className="max-w-[1280px] mx-auto px-gutter-md md:px-page-margin flex flex-col gap-gutter-xl">
        {/* Interactive Stepper */}
        <nav
          aria-label="Checkout progress"
          className="p-gutter-md rounded-md bg-light-surface-container-lowest border border-light-outline-variant"
        >
          <ol className="grid grid-cols-1 sm:grid-cols-3 gap-gutter-sm">
            {stepsMeta.map((step) => {
              const active = !confirmation && currentStep === step.num;
              const completed = Boolean(confirmation) || currentStep > step.num;
              return (
                <li key={step.num}>
                  <button
                    type="button"
                    disabled={Boolean(confirmation)}
                    onClick={() => handleStepNavigation(step.num)}
                    className={`w-full flex items-center gap-gutter-sm p-gutter-sm rounded text-left transition-colors duration-state-change ${
                      active
                        ? 'bg-light-primary text-light-on-primary'
                        : 'bg-light-surface-container-low text-light-on-surface hover:bg-light-surface-container'
                    }`}
                  >
                    <span
                      className={`inline-flex items-center justify-center w-7 h-7 rounded-full font-mono text-label-sm shrink-0 ${
                        active
                          ? 'bg-accent text-on-accent'
                          : completed
                          ? 'bg-light-primary text-light-on-primary'
                          : 'bg-light-surface-container-highest text-light-on-surface'
                      }`}
                    >
                      {completed && !active ? '✓' : step.num}
                    </span>
                    <div className="flex flex-col leading-tight">
                      <span className="font-label text-label-lg whitespace-nowrap">
                        {step.title}
                      </span>
                      <span
                        className={`font-body text-body-sm ${
                          active ? 'opacity-85' : 'text-light-on-surface-variant'
                        }`}
                      >
                        {step.subtitle}
                      </span>
                    </div>
                  </button>
                </li>
              );
            })}
          </ol>
        </nav>

        {confirmation ? (
          /* Final Confirmation View */
          <section className="max-w-2xl w-full mx-auto p-gutter-xl rounded-lg bg-light-surface-container-lowest border border-light-outline-variant flex flex-col gap-gutter-lg">
            <div className="flex items-start gap-gutter-md">
              <span className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-light-secondary-container text-light-on-secondary-container shrink-0">
                <span className="material-symbols-outlined text-headline-md" aria-hidden="true">
                  check_circle
                </span>
              </span>
              <div className="flex flex-col gap-gutter-xs">
                <span className="font-label text-label-sm uppercase tracking-wider text-light-primary">
                  Booking &amp; Order Confirmed
                </span>
                <h2 className="font-display text-display-md-mobile md:text-display-md text-light-on-surface uppercase">
                  You&apos;re Locked In On The Pitch
                </h2>
                <p className="font-body text-body-md text-light-on-surface-variant">
                  {confirmation.playerName} is confirmed for {confirmation.sessionTitle} (
                  {confirmation.sessionDay}, {confirmation.sessionTime} at{' '}
                  {confirmation.sessionPitch}). Total charged: {confirmation.totalFormatted}.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md p-gutter-md rounded-md bg-light-surface-container-low border border-light-outline-variant">
              <div>
                <span className="font-label text-label-sm text-light-on-surface-variant">
                  Session Confirmation
                </span>
                <p className="font-mono text-title-lg text-light-primary tabular-nums">
                  {confirmation.sessionCode}
                </p>
              </div>
              <div>
                <span className="font-label text-label-sm text-light-on-surface-variant">
                  Gear Order Reference
                </span>
                <p className="font-mono text-title-lg text-light-on-surface tabular-nums">
                  {confirmation.orderCode}
                </p>
              </div>
            </div>

            <div className="p-gutter-md rounded bg-light-surface-variant/45 font-body text-body-sm text-light-on-surface-variant flex items-center gap-gutter-xs">
              <span className="material-symbols-outlined text-title-md text-light-primary shrink-0" aria-hidden="true">
                {confirmation.fulfillment === 'pickup' ? 'sports_soccer' : 'local_shipping'}
              </span>
              <span>
                {confirmation.fulfillment === 'pickup'
                  ? 'Gear Fulfillment: Pitchside Pickup — handed to you by Coach Mateo at warm-up check-in.'
                  : 'Gear Fulfillment: Standard Tracked Shipping (2–4 business days).'}
              </span>
            </div>

            <div className="flex flex-col sm:flex-row gap-gutter-md">
              <button
                type="button"
                onClick={onReturnToAcademy}
                className="flex-1 min-h-12 px-gutter-lg py-gutter-sm rounded bg-light-primary text-light-on-primary font-label text-label-lg flex items-center justify-center hover:bg-light-primary-container transition-colors duration-state-change"
              >
                Return to Academy &amp; Store
              </button>
              <button
                type="button"
                onClick={handleStartAnother}
                className="min-h-12 px-gutter-lg py-gutter-sm rounded border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface font-label text-label-lg hover:border-light-primary transition-colors duration-state-change"
              >
                Start Another Booking
              </button>
            </div>
          </section>
        ) : (
          /* Main Two-Column Checkout Grid */
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
            {/* Left Column: Active Step Panels */}
            <div className="lg:col-span-7 flex flex-col gap-gutter-lg">
              {currentStep === 1 && (
                <section className="p-gutter-lg md:p-gutter-xl rounded-md bg-light-surface-container-lowest border border-light-outline-variant flex flex-col gap-gutter-lg">
                  <div className="flex flex-col gap-gutter-xs">
                    <span className="font-label text-label-sm uppercase tracking-wider text-light-primary">
                      Step 1 of 3
                    </span>
                    <h1 className="font-headline text-headline-lg text-light-on-surface">
                      Select Training Session &amp; Optional Gear
                    </h1>
                    <p className="font-body text-body-md text-light-on-surface-variant">
                      Choose your upcoming pitch slot and customize any equipment to bring to your first session.
                    </p>
                  </div>

                  {/* Session Picker */}
                  <div className="flex flex-col gap-gutter-sm">
                    <span className="font-label text-label-lg text-light-on-surface">
                      Training Session Slot
                    </span>
                    <div className="flex flex-col gap-gutter-sm">
                      {displayedSessions.map((s) => {
                        const active = s.id === activeSession.id;
                        return (
                          <button
                            key={s.id}
                            type="button"
                            onClick={() => onSelectSession(s.id)}
                            className={`w-full p-gutter-md rounded-md text-left transition-colors duration-state-change flex items-center justify-between gap-gutter-md ${
                              active
                                ? 'border-2 border-light-primary bg-light-surface-container-low'
                                : 'border border-light-outline-variant bg-light-surface-container-lowest hover:border-light-primary'
                            }`}
                          >
                            <div className="flex flex-col gap-gutter-xs">
                              <span className="font-title text-title-md text-light-on-surface">
                                {s.title}
                              </span>
                              <span className="font-body text-body-sm text-light-on-surface-variant">
                                {s.day} • <span className="font-mono tabular-nums">{s.time}</span> •{' '}
                                {s.pitch}
                              </span>
                            </div>
                            <span className="font-mono text-title-md text-light-primary tabular-nums shrink-0">
                              ${s.price.toFixed(2)}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Optional Gear Add-On Upsell */}
                  <div className="p-gutter-md rounded-md bg-light-surface-container-low border border-light-outline-variant flex flex-col sm:flex-row items-start sm:items-center justify-between gap-gutter-md">
                    <div className="flex items-center gap-gutter-md">
                      <ResilientImage
                        src={starterPackProduct.image}
                        alt="Trainee Starter Pack"
                        className="w-16 h-16 rounded object-cover shrink-0 border border-light-outline-variant"
                        fallbackIcon="backpack"
                        fallbackLabel="Starter Pack"
                      />
                      <div className="flex flex-col gap-gutter-xs">
                        <span className="inline-flex self-start px-gutter-sm py-0.5 rounded-sm bg-accent text-on-accent font-label text-label-sm uppercase">
                          Trainee Bundle • Save $24
                        </span>
                        <p className="font-title text-title-md text-light-on-surface">
                          Add Trainee Starter Pack ($118.00)
                        </p>
                        <p className="font-body text-body-sm text-light-on-surface-variant">
                          Jersey, Pro Grip Socks, Carbon Shin Guards &amp; 1L Bottle
                        </p>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={onToggleStarterPack}
                      className={`shrink-0 min-h-11 px-gutter-md py-gutter-xs rounded font-label text-label-sm transition-colors duration-state-change whitespace-nowrap ${
                        hasStarterPack
                          ? 'bg-accent text-on-accent'
                          : 'bg-light-primary text-light-on-primary hover:bg-light-primary-container'
                      }`}
                    >
                      {hasStarterPack ? 'Added ✓' : 'Add Bundle'}
                    </button>
                  </div>

                  <div className="flex justify-end pt-gutter-sm border-t border-light-outline-variant">
                    <button
                      type="button"
                      onClick={() => setCurrentStep(2)}
                      className="min-h-12 px-gutter-xl py-gutter-sm rounded bg-light-primary text-light-on-primary font-label text-label-lg hover:bg-light-primary-container transition-colors duration-state-change inline-flex items-center gap-gutter-sm"
                    >
                      <span>Continue to Athlete Details</span>
                      <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                        arrow_forward
                      </span>
                    </button>
                  </div>
                </section>
              )}

              {currentStep === 2 && (
                <section className="p-gutter-lg md:p-gutter-xl rounded-md bg-light-surface-container-lowest border border-light-outline-variant flex flex-col gap-gutter-lg">
                  <div className="flex flex-col gap-gutter-xs">
                    <span className="font-label text-label-sm uppercase tracking-wider text-light-primary">
                      Step 2 of 3
                    </span>
                    <h2 className="font-headline text-headline-lg text-light-on-surface">
                      Athlete &amp; Parent / Student Details
                    </h2>
                    <p className="font-body text-body-md text-light-on-surface-variant">
                      Used for pitchside check-in, age-group grouping, and SafeSport emergency contact.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
                    <label className="flex flex-col gap-gutter-xs">
                      <span className="font-label text-label-lg text-light-on-surface">
                        Player Full Name
                      </span>
                      <input
                        type="text"
                        value={playerName}
                        onChange={(e) => setPlayerName(e.target.value)}
                        required
                        className="w-full min-h-11 px-gutter-md py-gutter-sm rounded bg-light-surface-container-lowest border border-light-outline-variant text-light-on-surface font-body text-body-md focus:border-light-primary focus:ring-1 focus:ring-light-primary"
                      />
                    </label>

                    <label className="flex flex-col gap-gutter-xs">
                      <span className="font-label text-label-lg text-light-on-surface">
                        Age Group
                      </span>
                      <select
                        value={ageGroup}
                        onChange={(e) => setAgeGroup(e.target.value)}
                        className="w-full min-h-11 px-gutter-md py-gutter-sm rounded bg-light-surface-container-lowest border border-light-outline-variant text-light-on-surface font-body text-body-md focus:border-light-primary focus:ring-1 focus:ring-light-primary"
                      >
                        <option value="School Kids U10–U14">School Kids U10–U14</option>
                        <option value="High School U15–U18">High School U15–U18</option>
                        <option value="College / Elite (18–23)">College / Elite (18–23)</option>
                      </select>
                    </label>

                    <label className="flex flex-col gap-gutter-xs">
                      <span className="font-label text-label-lg text-light-on-surface">
                        Parent or Athlete Email
                      </span>
                      <input
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                        className="w-full min-h-11 px-gutter-md py-gutter-sm rounded bg-light-surface-container-lowest border border-light-outline-variant text-light-on-surface font-body text-body-md focus:border-light-primary focus:ring-1 focus:ring-light-primary"
                      />
                    </label>

                    <label className="flex flex-col gap-gutter-xs">
                      <span className="font-label text-label-lg text-light-on-surface">
                        Mobile Phone (SMS Pitch Updates)
                      </span>
                      <input
                        type="tel"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        required
                        className="w-full min-h-11 px-gutter-md py-gutter-sm rounded bg-light-surface-container-lowest border border-light-outline-variant text-light-on-surface font-body text-body-md focus:border-light-primary focus:ring-1 focus:ring-light-primary"
                      />
                    </label>

                    <label className="flex flex-col gap-gutter-xs">
                      <span className="font-label text-label-lg text-light-on-surface">
                        Current Skill Level
                      </span>
                      <select
                        value={skillLevel}
                        onChange={(e) => setSkillLevel(e.target.value)}
                        className="w-full min-h-11 px-gutter-md py-gutter-sm rounded bg-light-surface-container-lowest border border-light-outline-variant text-light-on-surface font-body text-body-md focus:border-light-primary focus:ring-1 focus:ring-light-primary"
                      >
                        <option value="Club / Travel Academy">Club / Travel Academy</option>
                        <option value="Recreational / Developing">Recreational / Developing</option>
                        <option value="Varsity / Collegiate">Varsity / Collegiate</option>
                      </select>
                    </label>

                    <label className="flex flex-col gap-gutter-xs">
                      <span className="font-label text-label-lg text-light-on-surface">
                        Primary Position
                      </span>
                      <select
                        value={position}
                        onChange={(e) => setPosition(e.target.value)}
                        className="w-full min-h-11 px-gutter-md py-gutter-sm rounded bg-light-surface-container-lowest border border-light-outline-variant text-light-on-surface font-body text-body-md focus:border-light-primary focus:ring-1 focus:ring-light-primary"
                      >
                        <option value="Central Midfielder">Central Midfielder</option>
                        <option value="Winger / Striker">Winger / Striker</option>
                        <option value="Defender / Fullback">Defender / Fullback</option>
                        <option value="Goalkeeper">Goalkeeper</option>
                      </select>
                    </label>
                  </div>

                  <label className="flex flex-col gap-gutter-xs">
                    <span className="font-label text-label-lg text-light-on-surface">
                      Medical / Coaching Notes (Optional)
                    </span>
                    <textarea
                      rows={2}
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      placeholder="Allergies, recent ankle recovery, or specific technical goals..."
                      className="w-full px-gutter-md py-gutter-sm rounded bg-light-surface-container-lowest border border-light-outline-variant text-light-on-surface font-body text-body-md focus:border-light-primary focus:ring-1 focus:ring-light-primary"
                    />
                  </label>

                  {step2Error && (
                    <p role="alert" className="font-body text-body-sm text-light-error">
                      {step2Error}
                    </p>
                  )}

                  <div className="flex items-center justify-between pt-gutter-sm border-t border-light-outline-variant">
                    <button
                      type="button"
                      onClick={() => setCurrentStep(1)}
                      className="min-h-11 px-gutter-md py-gutter-sm rounded border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface font-label text-label-lg hover:border-light-primary transition-colors duration-state-change"
                    >
                      Back
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        if (validateStep2()) {
                          setCurrentStep(3);
                        }
                      }}
                      className="min-h-12 px-gutter-xl py-gutter-sm rounded bg-light-primary text-light-on-primary font-label text-label-lg hover:bg-light-primary-container transition-colors duration-state-change inline-flex items-center gap-gutter-sm"
                    >
                      <span>Continue to Payment</span>
                      <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                        arrow_forward
                      </span>
                    </button>
                  </div>
                </section>
              )}

              {currentStep === 3 && (
                <section className="p-gutter-lg md:p-gutter-xl rounded-md bg-light-surface-container-lowest border border-light-outline-variant flex flex-col gap-gutter-lg">
                  <div className="flex flex-col gap-gutter-xs">
                    <span className="font-label text-label-sm uppercase tracking-wider text-light-primary">
                      Step 3 of 3
                    </span>
                    <h2 className="font-headline text-headline-lg text-light-on-surface">
                      Gear Fulfillment &amp; Payment
                    </h2>
                    <p className="font-body text-body-md text-light-on-surface-variant">
                      Pick up custom gear pitchside before warm-up or ship directly to your door.
                    </p>
                  </div>

                  {/* Fulfillment Selector */}
                  <div className="flex flex-col gap-gutter-xs">
                    <span className="font-label text-label-lg text-light-on-surface">
                      Gear Fulfillment Method
                    </span>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-sm">
                      <button
                        type="button"
                        onClick={() => setFulfillment('pickup')}
                        className={`p-gutter-md rounded-md text-left flex flex-col gap-gutter-xs transition-colors duration-state-change ${
                          fulfillment === 'pickup'
                            ? 'border-2 border-light-primary bg-light-surface-container-low'
                            : 'border border-light-outline-variant bg-light-surface-container-lowest hover:border-light-primary'
                        }`}
                      >
                        <div className="flex items-center justify-between">
                          <span className="font-title text-title-md text-light-on-surface">
                            Pitchside Pickup
                          </span>
                          <span className="font-mono text-label-sm text-light-primary">FREE</span>
                        </div>
                        <span className="font-body text-body-sm text-light-on-surface-variant">
                          Handed to you by Coach Mateo at check-in
                        </span>
                      </button>

                      <button
                        type="button"
                        onClick={() => setFulfillment('shipping')}
                        className={`p-gutter-md rounded-md text-left flex flex-col gap-gutter-xs transition-colors duration-state-change ${
                          fulfillment === 'shipping'
                            ? 'border-2 border-light-primary bg-light-surface-container-low'
                            : 'border border-light-outline-variant bg-light-surface-container-lowest hover:border-light-primary'
                        }`}
                      >
                        <div className="flex items-center justify-between">
                          <span className="font-title text-title-md text-light-on-surface">
                            Standard Shipping
                          </span>
                          <span className="font-mono text-label-sm text-light-on-surface tabular-nums">
                            $6.99
                          </span>
                        </div>
                        <span className="font-body text-body-sm text-light-on-surface-variant">
                          2–4 business days tracked delivery
                        </span>
                      </button>
                    </div>
                  </div>

                  {/* Express Pay */}
                  <div className="grid grid-cols-2 gap-gutter-sm">
                    <button
                      type="button"
                      onClick={() => {
                        if (validateStep2()) finalizeBooking();
                      }}
                      className="min-h-11 px-gutter-md py-gutter-sm rounded bg-charcoal text-on-charcoal font-label text-label-lg flex items-center justify-center gap-gutter-xs hover:bg-light-inverse-surface transition-colors duration-state-change"
                    >
                      <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                        bolt
                      </span>
                      <span>Apple Pay</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        if (validateStep2()) finalizeBooking();
                      }}
                      className="min-h-11 px-gutter-md py-gutter-sm rounded border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface font-label text-label-lg flex items-center justify-center gap-gutter-xs hover:bg-light-surface-container-low transition-colors duration-state-change"
                    >
                      <span
                        className="material-symbols-outlined text-title-md text-light-primary"
                        aria-hidden="true"
                      >
                        payments
                      </span>
                      <span>Google Pay</span>
                    </button>
                  </div>

                  {/* Segmented Card Inputs */}
                  <form
                    onSubmit={handlePaymentSubmit}
                    className="flex flex-col gap-gutter-md pt-gutter-sm border-t border-light-outline-variant"
                    noValidate
                  >
                    <label className="flex flex-col gap-gutter-xs">
                      <span className="font-label text-label-lg text-light-on-surface">
                        Card Number
                      </span>
                      <div className="relative flex items-center">
                        <span
                          className="material-symbols-outlined absolute left-3 text-light-outline text-title-md"
                          aria-hidden="true"
                        >
                          credit_card
                        </span>
                        <input
                          type="text"
                          value={cardNumber}
                          onChange={(e) => setCardNumber(e.target.value)}
                          required
                          className="w-full min-h-11 pl-10 pr-gutter-md py-gutter-sm rounded bg-light-surface-container-lowest border border-light-outline-variant font-mono text-mono-md text-light-on-surface tabular-nums focus:border-light-primary focus:ring-1 focus:ring-light-primary"
                        />
                      </div>
                    </label>

                    <div className="grid grid-cols-3 gap-gutter-sm">
                      <label className="flex flex-col gap-gutter-xs">
                        <span className="font-label text-label-sm text-light-on-surface">
                          Expiry
                        </span>
                        <input
                          type="text"
                          value={expiry}
                          onChange={(e) => setExpiry(e.target.value)}
                          required
                          className="w-full min-h-11 px-gutter-md py-gutter-sm rounded bg-light-surface-container-lowest border border-light-outline-variant font-mono text-mono-md text-light-on-surface tabular-nums"
                        />
                      </label>
                      <label className="flex flex-col gap-gutter-xs">
                        <span className="font-label text-label-sm text-light-on-surface">CVC</span>
                        <input
                          type="text"
                          value={cvc}
                          onChange={(e) => setCvc(e.target.value)}
                          required
                          className="w-full min-h-11 px-gutter-md py-gutter-sm rounded bg-light-surface-container-lowest border border-light-outline-variant font-mono text-mono-md text-light-on-surface tabular-nums"
                        />
                      </label>
                      <label className="flex flex-col gap-gutter-xs">
                        <span className="font-label text-label-sm text-light-on-surface">ZIP</span>
                        <input
                          type="text"
                          value={zip}
                          onChange={(e) => setZip(e.target.value)}
                          required
                          className="w-full min-h-11 px-gutter-md py-gutter-sm rounded bg-light-surface-container-lowest border border-light-outline-variant font-mono text-mono-md text-light-on-surface tabular-nums"
                        />
                      </label>
                    </div>

                    {step3Error && (
                      <p role="alert" className="font-body text-body-sm text-light-error">
                        {step3Error}
                      </p>
                    )}

                    <div className="flex items-center justify-between pt-gutter-sm">
                      <button
                        type="button"
                        onClick={() => setCurrentStep(2)}
                        className="min-h-11 px-gutter-md py-gutter-sm rounded border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface font-label text-label-lg hover:border-light-primary transition-colors duration-state-change"
                      >
                        Back
                      </button>
                      <button
                        type="submit"
                        className="min-h-12 px-gutter-xl py-gutter-sm rounded bg-light-primary text-light-on-primary font-label text-label-lg hover:bg-light-primary-container transition-colors duration-state-change"
                      >
                        Pay ${total.toFixed(2)} &amp; Confirm
                      </button>
                    </div>
                  </form>
                </section>
              )}
            </div>

            {/* Right Column: Sticky Order & Booking Summary */}
            <aside className="lg:col-span-5 lg:sticky lg:top-24 rounded-md bg-light-surface-container-lowest border border-light-outline-variant p-gutter-lg flex flex-col gap-gutter-md">
              <h2 className="font-headline text-headline-md text-light-on-surface">
                Booking &amp; Gear Summary
              </h2>

              {/* Selected Session Summary */}
              <div className="p-gutter-md rounded bg-light-surface-container-low border border-light-outline-variant flex flex-col gap-gutter-xs">
                <div className="flex items-start justify-between gap-gutter-sm">
                  <div>
                    <p className="font-title text-title-md text-light-on-surface">
                      {activeSession.title}
                    </p>
                    <p className="font-body text-body-sm text-light-on-surface-variant">
                      {activeSession.day} • {activeSession.time}
                    </p>
                    <p className="font-body text-body-sm text-light-primary">
                      {activeSession.pitch}
                    </p>
                  </div>
                  <span className="font-mono text-title-md text-light-on-surface tabular-nums shrink-0">
                    ${activeSession.price.toFixed(2)}
                  </span>
                </div>
              </div>

              {/* Gear Items */}
              <div className="flex flex-col gap-gutter-xs">
                <span className="font-label text-label-sm uppercase tracking-wider text-light-on-surface-variant">
                  Gear Bag Items
                </span>
                {gearItems.length === 0 ? (
                  <p className="p-gutter-sm rounded bg-light-surface-container-low border border-light-outline-variant font-body text-body-sm text-light-on-surface-variant">
                    No gear selected. You can add the Trainee Starter Pack in Step 1 or browse the Gear Store.
                  </p>
                ) : (
                  <div className="flex flex-col gap-gutter-sm">
                    {gearItems.map((item, idx) => (
                      <div
                        key={`${item.id}-${item.size}`}
                        className="flex items-center justify-between gap-gutter-sm p-gutter-sm rounded bg-light-surface-container-low border border-light-outline-variant"
                      >
                        <div className="flex items-center gap-gutter-sm min-w-0">
                          <ResilientImage
                            src={item.image}
                            alt={item.name}
                            className="w-10 h-10 rounded object-cover shrink-0"
                            fallbackIcon="checkroom"
                          />
                          <div className="min-w-0">
                            <p className="font-title text-body-md text-light-on-surface truncate">
                              {item.name}
                            </p>
                            <div className="flex items-center gap-gutter-xs font-body text-body-sm text-light-on-surface-variant">
                              <span>Size: {item.size}</span>
                              <span>·</span>
                              <button
                                type="button"
                                aria-label={`Decrease ${item.name} quantity`}
                                onClick={() => onUpdateGearQty(idx, -1)}
                                className="px-1 font-mono hover:text-light-primary"
                              >
                                -
                              </button>
                              <span className="font-mono tabular-nums">{item.qty}</span>
                              <button
                                type="button"
                                aria-label={`Increase ${item.name} quantity`}
                                onClick={() => onUpdateGearQty(idx, 1)}
                                className="px-1 font-mono hover:text-light-primary"
                              >
                                +
                              </button>
                            </div>
                          </div>
                        </div>
                        <div className="flex items-center gap-gutter-xs shrink-0">
                          <span className="font-mono text-body-md tabular-nums">
                            ${(item.price * item.qty).toFixed(2)}
                          </span>
                          <button
                            type="button"
                            onClick={() => onRemoveGearItem(idx)}
                            aria-label={`Remove ${item.name}`}
                            className="text-light-error font-label text-label-sm px-1 hover:opacity-75"
                          >
                            ×
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Promo Code */}
              <div className="flex flex-col gap-gutter-xs pt-gutter-sm border-t border-light-outline-variant">
                <div className="flex items-center justify-between">
                  <label
                    htmlFor="flow-promo-input"
                    className="font-label text-label-sm text-light-on-surface-variant"
                  >
                    Trainee Promo Code
                  </label>
                  <button
                    type="button"
                    onClick={() => {
                      setPromoInput('TRAINEE15');
                      applyPromoCode('TRAINEE15');
                    }}
                    className="font-mono text-label-sm text-light-primary hover:underline"
                  >
                    Apply TRAINEE15
                  </button>
                </div>
                <div className="flex gap-gutter-xs">
                  <input
                    id="flow-promo-input"
                    type="text"
                    value={promoInput}
                    onChange={(e) => setPromoInput(e.target.value)}
                    placeholder="TRAINEE15"
                    className="flex-1 min-h-10 px-gutter-md py-1 rounded bg-light-surface-container-lowest border border-light-outline-variant font-mono text-mono-md uppercase"
                  />
                  <button
                    type="button"
                    onClick={() => applyPromoCode(promoInput)}
                    className="min-h-10 px-gutter-md py-1 rounded bg-charcoal text-on-charcoal font-label text-label-sm hover:bg-light-inverse-surface transition-colors duration-state-change"
                  >
                    Apply
                  </button>
                </div>
                {promoMsg && (
                  <p
                    className={`font-body text-body-sm ${
                      promoActive ? 'text-light-primary' : 'text-light-error'
                    }`}
                  >
                    {promoMsg}
                  </p>
                )}
              </div>

              {/* Totals */}
              <div className="flex flex-col gap-gutter-xs pt-gutter-sm border-t border-light-outline-variant">
                <div className="flex items-center justify-between font-body text-body-md text-light-on-surface-variant">
                  <span>Training Session</span>
                  <span className="font-mono tabular-nums">${activeSession.price.toFixed(2)}</span>
                </div>
                <div className="flex items-center justify-between font-body text-body-md text-light-on-surface-variant">
                  <span>Custom Gear Subtotal</span>
                  <span className="font-mono tabular-nums">${gearSubtotal.toFixed(2)}</span>
                </div>
                {promoActive && gearSubtotal > 0 && (
                  <div className="flex items-center justify-between font-body text-body-md text-light-primary">
                    <span>Trainee Discount (15% off gear)</span>
                    <span className="font-mono tabular-nums">-${discount.toFixed(2)}</span>
                  </div>
                )}
                <div className="flex items-center justify-between font-body text-body-md text-light-on-surface-variant">
                  <span>Fulfillment</span>
                  <span className="font-mono tabular-nums">
                    {shipping === 0 ? 'FREE' : `$${shipping.toFixed(2)}`}
                  </span>
                </div>
                <div className="flex items-center justify-between font-title text-title-lg text-light-on-surface pt-gutter-sm border-t border-light-outline-variant">
                  <span>Total Due</span>
                  <span className="font-mono tabular-nums">${total.toFixed(2)}</span>
                </div>
              </div>

              {/* Trust Signal */}
              <div className="p-gutter-sm rounded bg-light-surface-variant/60 flex items-center gap-gutter-xs font-body text-body-sm text-light-on-surface-variant">
                <span
                  className="material-symbols-outlined text-title-md text-light-primary shrink-0"
                  aria-hidden="true"
                >
                  verified_user
                </span>
                <span>UEFA A-Licensed Coach • Free 24h session reschedule</span>
              </div>
            </aside>
          </div>
        )}
      </div>
    </main>
  );
}
