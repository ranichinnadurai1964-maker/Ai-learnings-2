import { BagItem } from '../data/academyData';
import { ResilientImage } from './ResilientImage';

interface BagDrawerProps {
  open: boolean;
  items: BagItem[];
  onClose: () => void;
  onUpdateQty: (index: number, delta: number) => void;
  onRemoveItem: (index: number) => void;
  onProceedToCheckout: () => void;
  onBrowseStore: () => void;
}

export function BagDrawer({
  open,
  items,
  onClose,
  onUpdateQty,
  onRemoveItem,
  onProceedToCheckout,
  onBrowseStore,
}: BagDrawerProps) {
  if (!open) return null;

  const subtotal = items.reduce((sum, item) => sum + item.price * item.qty, 0);
  const totalCount = items.reduce((sum, item) => sum + item.qty, 0);

  return (
    <div className="fixed inset-0 z-50 flex justify-end" role="dialog" aria-modal="true" aria-label="Gear Bag">
      <div
        className="fixed inset-0 bg-charcoal/60 transition-opacity duration-surface-enter"
        onClick={onClose}
      />

      <aside className="relative z-10 w-full max-w-md bg-light-surface-container-lowest border-l border-light-outline-variant h-full flex flex-col justify-between shadow-2xl">
        <div className="p-gutter-lg border-b border-light-outline-variant flex items-center justify-between gap-gutter-md bg-charcoal text-on-charcoal">
          <div className="flex items-center gap-gutter-sm">
            <span className="material-symbols-outlined text-title-lg text-accent" aria-hidden="true">
              shopping_bag
            </span>
            <div>
              <h2 className="font-headline text-headline-md uppercase">Custom Gear Bag</h2>
              <p className="font-body text-body-sm text-on-charcoal/75 tabular-nums">
                {totalCount} {totalCount === 1 ? 'item' : 'items'} ready for pitchside pickup or delivery
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close gear bag"
            className="inline-flex items-center justify-center w-10 h-10 rounded bg-light-inverse-surface text-on-charcoal hover:text-accent transition-colors duration-state-change"
          >
            <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
              close
            </span>
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-gutter-lg flex flex-col gap-gutter-md">
          {items.length === 0 ? (
            <div className="flex-1 flex flex-col items-center justify-center text-center gap-gutter-md py-section">
              <span className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-light-surface-container-low text-light-primary">
                <span className="material-symbols-outlined text-headline-md" aria-hidden="true">
                  inventory_2
                </span>
              </span>
              <div className="flex flex-col gap-gutter-xs">
                <h3 className="font-title text-title-lg text-light-on-surface">Your gear bag is empty</h3>
                <p className="font-body text-body-md text-light-on-surface-variant max-w-xs">
                  Add grip socks, match jerseys, or the Trainee Starter Pack before booking your pitch slot.
                </p>
              </div>
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onBrowseStore();
                }}
                className="min-h-11 px-gutter-lg py-gutter-sm rounded bg-light-primary text-light-on-primary font-label text-label-lg hover:bg-light-primary-container transition-colors duration-state-change"
              >
                Browse Gear Store
              </button>
            </div>
          ) : (
            items.map((item, idx) => (
              <div
                key={`${item.id}-${item.size}`}
                className="p-gutter-md rounded-md bg-light-surface-container-low border border-light-outline-variant flex items-center justify-between gap-gutter-md"
              >
                <div className="flex items-center gap-gutter-md min-w-0">
                  <ResilientImage
                    src={item.image}
                    alt={item.name}
                    className="w-16 h-16 rounded object-cover shrink-0 border border-light-outline-variant"
                    fallbackIcon="checkroom"
                  />
                  <div className="min-w-0 flex flex-col gap-gutter-xs">
                    <p className="font-title text-title-md text-light-on-surface truncate">
                      {item.name}
                    </p>
                    <p className="font-body text-body-sm text-light-on-surface-variant">
                      Size: {item.size} · <span className="font-mono tabular-nums">${item.price.toFixed(2)}</span>
                    </p>
                    <div className="flex items-center gap-gutter-xs">
                      <button
                        type="button"
                        aria-label={`Decrease quantity of ${item.name}`}
                        onClick={() => onUpdateQty(idx, -1)}
                        className="w-7 h-7 rounded border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface font-mono text-body-md hover:border-light-primary"
                      >
                        -
                      </button>
                      <span className="w-7 text-center font-mono text-body-sm tabular-nums">
                        {item.qty}
                      </span>
                      <button
                        type="button"
                        aria-label={`Increase quantity of ${item.name}`}
                        onClick={() => onUpdateQty(idx, 1)}
                        className="w-7 h-7 rounded border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface font-mono text-body-md hover:border-light-primary"
                      >
                        +
                      </button>
                    </div>
                  </div>
                </div>

                <div className="flex flex-col items-end gap-gutter-sm shrink-0">
                  <span className="font-mono text-title-md text-light-on-surface tabular-nums">
                    ${(item.price * item.qty).toFixed(2)}
                  </span>
                  <button
                    type="button"
                    onClick={() => onRemoveItem(idx)}
                    className="font-label text-label-sm text-light-error hover:underline"
                  >
                    Remove
                  </button>
                </div>
              </div>
            ))
          )}
        </div>

        <div className="p-gutter-lg border-t border-light-outline-variant bg-light-surface-container-low flex flex-col gap-gutter-md">
          <div className="flex items-center justify-between">
            <span className="font-body text-body-md text-light-on-surface-variant">
              Gear Subtotal (use <span className="font-mono text-light-primary">TRAINEE15</span> in checkout)
            </span>
            <span className="font-mono text-title-lg text-light-on-surface tabular-nums">
              ${subtotal.toFixed(2)}
            </span>
          </div>
          <div className="flex flex-col gap-gutter-sm">
            <button
              type="button"
              onClick={() => {
                onClose();
                onProceedToCheckout();
              }}
              className="w-full min-h-12 px-gutter-lg py-gutter-sm rounded bg-light-primary text-light-on-primary font-label text-label-lg hover:bg-light-primary-container transition-colors duration-state-change inline-flex items-center justify-center gap-gutter-sm"
            >
              <span>Proceed to Session Checkout</span>
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                arrow_forward
              </span>
            </button>
            <button
              type="button"
              onClick={() => {
                onClose();
                onBrowseStore();
              }}
              className="w-full min-h-10 px-gutter-md py-gutter-xs rounded border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface font-label text-label-sm hover:border-light-primary transition-colors duration-state-change"
            >
              Continue Browsing Gear Store
            </button>
          </div>
        </div>
      </aside>
    </div>
  );
}
