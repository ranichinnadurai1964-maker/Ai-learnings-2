import { useEffect, useState } from 'react';
import { AcademyView } from './components/AcademyView';
import { BagDrawer } from './components/BagDrawer';
import { CheckoutView } from './components/CheckoutView';
import { CoachBioView } from './components/CoachBioView';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import {
  AppView,
  BagItem,
  ConfirmedBooking,
  GEAR_PRODUCTS,
  GearProduct,
  IMAGES,
} from './data/academyData';

const STORAGE_KEY_BAG = 'apex_pitch_gear_bag_v1';
const STORAGE_KEY_BOOKINGS = 'apex_pitch_bookings_v1';

const DEFAULT_BAG: BagItem[] = [
  {
    id: 'prod-1',
    name: 'Apex Pro Grip Socks',
    size: 'M',
    price: 24,
    qty: 1,
    image: IMAGES.gearGripSocks,
  },
];

function loadInitialBag(): BagItem[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY_BAG);
    if (!raw) return DEFAULT_BAG;
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : DEFAULT_BAG;
  } catch {
    return DEFAULT_BAG;
  }
}

function loadInitialBookings(): ConfirmedBooking[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY_BOOKINGS);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export default function App() {
  const [activeView, setActiveView] = useState<AppView>('coach');
  const [activeSection, setActiveSection] = useState<string>('bio-hero');
  const [selectedSessionId, setSelectedSessionId] = useState<string>('sess-1');
  const [gearBag, setGearBag] = useState<BagItem[]>(loadInitialBag);
  const [confirmedBookings, setConfirmedBookings] = useState<ConfirmedBooking[]>(
    loadInitialBookings
  );
  const [bagDrawerOpen, setBagDrawerOpen] = useState(false);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY_BAG, JSON.stringify(gearBag));
    } catch {
      // Ignore storage quota errors
    }
  }, [gearBag]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY_BOOKINGS, JSON.stringify(confirmedBookings));
    } catch {
      // Ignore storage quota errors
    }
  }, [confirmedBookings]);

  const navigateTo = (view: AppView, sectionId?: string) => {
    setActiveView(view);
    if (sectionId) {
      setActiveSection(sectionId);
      window.setTimeout(() => {
        const el = document.getElementById(sectionId);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        } else {
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }
      }, 40);
    } else {
      setActiveSection(view === 'coach' ? 'bio-hero' : view === 'academy' ? 'academy-hero' : '');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleAddToBag = (product: GearProduct, size: string) => {
    setGearBag((prev) => {
      const existingIdx = prev.findIndex(
        (item) => item.id === product.id && item.size === size
      );
      if (existingIdx !== -1) {
        return prev.map((item, idx) =>
          idx === existingIdx ? { ...item, qty: item.qty + 1 } : item
        );
      }
      return [
        ...prev,
        {
          id: product.id,
          name: product.name,
          size,
          price: product.price,
          qty: 1,
          image: product.image,
        },
      ];
    });
  };

  const handleToggleStarterPack = () => {
    const starterPack = GEAR_PRODUCTS.find((p) => p.id === 'prod-6');
    if (!starterPack) return;
    setGearBag((prev) => {
      const hasPack = prev.some((item) => item.id === 'prod-6');
      if (hasPack) {
        return prev.filter((item) => item.id !== 'prod-6');
      }
      return [
        ...prev,
        {
          id: starterPack.id,
          name: starterPack.name,
          size: starterPack.defaultSize,
          price: starterPack.price,
          qty: 1,
          image: starterPack.image,
        },
      ];
    });
  };

  const handleUpdateGearQty = (index: number, delta: number) => {
    setGearBag((prev) =>
      prev
        .map((item, idx) =>
          idx === index ? { ...item, qty: item.qty + delta } : item
        )
        .filter((item) => item.qty > 0)
    );
  };

  const handleRemoveGearItem = (index: number) => {
    setGearBag((prev) => prev.filter((_, idx) => idx !== index));
  };

  const handleCompleteOrder = (booking: ConfirmedBooking) => {
    setConfirmedBookings((prev) => [booking, ...prev]);
  };

  const bagCount = gearBag.reduce((sum, item) => sum + item.qty, 0);

  return (
    <div className="min-h-screen flex flex-col bg-light-surface text-light-on-surface font-body">
      <Header
        activeView={activeView}
        activeSection={activeSection}
        bagCount={bagCount}
        onNavigate={navigateTo}
        onOpenBag={() => setBagDrawerOpen(true)}
      />

      {activeView === 'coach' && (
        <CoachBioView
          onBookSession={() => navigateTo('checkout')}
          onViewSchedule={() => navigateTo('academy', 'schedule')}
        />
      )}

      {activeView === 'academy' && (
        <AcademyView
          selectedSessionId={selectedSessionId}
          confirmedBookings={confirmedBookings}
          onSelectSessionAndBook={(sessionId) => {
            setSelectedSessionId(sessionId);
            navigateTo('checkout');
          }}
          onAddToBag={handleAddToBag}
          onViewCoach={() => navigateTo('coach', 'bio-hero')}
        />
      )}

      {activeView === 'checkout' && (
        <CheckoutView
          selectedSessionId={selectedSessionId}
          onSelectSession={setSelectedSessionId}
          gearItems={gearBag}
          onToggleStarterPack={handleToggleStarterPack}
          onRemoveGearItem={handleRemoveGearItem}
          onUpdateGearQty={handleUpdateGearQty}
          onCompleteOrder={handleCompleteOrder}
          onReturnToAcademy={() => navigateTo('academy', 'academy-hero')}
        />
      )}

      {activeView !== 'checkout' && <Footer />}

      <BagDrawer
        open={bagDrawerOpen}
        items={gearBag}
        onClose={() => setBagDrawerOpen(false)}
        onUpdateQty={handleUpdateGearQty}
        onRemoveItem={handleRemoveGearItem}
        onProceedToCheckout={() => navigateTo('checkout')}
        onBrowseStore={() => navigateTo('academy', 'store')}
      />
    </div>
  );
}
