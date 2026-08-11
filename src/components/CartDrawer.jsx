import { useCart } from "../context/CartContext";
import { PrimaryButton } from "./ui";

export default function CartDrawer() {
  const {
    items,
    isOpen,
    closeCart,
    removeItem,
    updateQuantity,
    subtotal,
    delivery,
    total,
    freeDeliveryThreshold,
    clearCart,
  } = useCart();

  if (!isOpen) return null;

  const remainingForFree =
    Math.max(0, freeDeliveryThreshold - subtotal).toFixed(2);

  return (
    <div className="fixed inset-0 z-[80]">
      <button
        type="button"
        aria-label="Close cart"
        className="absolute inset-0 bg-ink/55 backdrop-blur-[2px] animate-fade-in"
        onClick={closeCart}
      />

      <aside className="cart-drawer-panel absolute right-0 top-0 h-full w-full max-w-md bg-cream shadow-2xl flex flex-col border-l border-line">
        <div className="flex items-center justify-between px-6 py-5 border-b border-line">
          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-chili font-medium">
              Your order
            </p>
            <h2 className="font-display text-3xl text-ink mt-1">Cart</h2>
          </div>
          <button
            type="button"
            onClick={closeCart}
            className="w-10 h-10 rounded-full border border-line text-muted hover:text-ink hover:border-ink/30 transition"
            aria-label="Close"
          >
            ✕
          </button>
        </div>

        <div className="flex-1 overflow-y-auto scroll-thin px-6 py-5">
          {items.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center px-4">
              <div className="w-20 h-20 rounded-full bg-cream-dark flex items-center justify-center mb-5">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="w-9 h-9 text-muted"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="1.5"
                    d="M3 3h2l.4 2M7 13h10l3-8H6.4M7 13l-1.2 6h12.4M7 13l-.6-3m5.6 9a1 1 0 100-2 1 1 0 000 2zm7 0a1 1 0 100-2 1 1 0 000 2z"
                  />
                </svg>
              </div>
              <h3 className="font-display text-2xl text-ink">Your cart is empty</h3>
              <p className="text-muted mt-2 mb-6 text-sm leading-relaxed">
                Explore the menu and add something delicious to get started.
              </p>
              <PrimaryButton to="/menu" onClick={closeCart}>
                Explore Menu
              </PrimaryButton>
            </div>
          ) : (
            <ul className="space-y-4">
              {items.map((item) => (
                <li
                  key={item.id}
                  className="flex gap-4 p-3 bg-surface border border-line rounded-2xl"
                >
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-20 h-20 rounded-xl object-cover shrink-0"
                  />
                  <div className="flex-1 min-w-0">
                    <div className="flex justify-between gap-2">
                      <h3 className="font-medium text-ink truncate">{item.name}</h3>
                      <button
                        type="button"
                        onClick={() => removeItem(item.id)}
                        className="text-muted hover:text-chili text-sm transition shrink-0"
                        aria-label={`Remove ${item.name}`}
                      >
                        Remove
                      </button>
                    </div>
                    <p className="text-chili font-semibold mt-0.5">
                      ${item.price.toFixed(2)}
                    </p>
                    <div className="mt-3 flex items-center justify-between">
                      <div className="inline-flex items-center border border-line rounded-lg overflow-hidden">
                        <button
                          type="button"
                          className="w-8 h-8 text-ink hover:bg-cream-dark transition"
                          onClick={() =>
                            updateQuantity(item.id, item.quantity - 1)
                          }
                          aria-label="Decrease quantity"
                        >
                          −
                        </button>
                        <span className="w-9 text-center text-sm font-medium">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          className="w-8 h-8 text-ink hover:bg-cream-dark transition"
                          onClick={() =>
                            updateQuantity(item.id, item.quantity + 1)
                          }
                          aria-label="Increase quantity"
                        >
                          +
                        </button>
                      </div>
                      <span className="text-sm font-semibold text-ink">
                        ${(item.price * item.quantity).toFixed(2)}
                      </span>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {items.length > 0 ? (
          <div className="border-t border-line px-6 py-5 bg-surface/80 backdrop-blur-sm">
            {delivery > 0 ? (
              <p className="text-xs text-muted mb-3">
                Add ${remainingForFree} more for free delivery
              </p>
            ) : (
              <p className="text-xs text-olive mb-3 font-medium">
                Free delivery unlocked
              </p>
            )}

            <div className="space-y-2 text-sm mb-5">
              <div className="flex justify-between text-muted">
                <span>Subtotal</span>
                <span>${subtotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-muted">
                <span>Delivery</span>
                <span>{delivery === 0 ? "Free" : `$${delivery.toFixed(2)}`}</span>
              </div>
              <div className="flex justify-between text-lg font-semibold text-ink pt-2 border-t border-line">
                <span>Total</span>
                <span>${total.toFixed(2)}</span>
              </div>
            </div>

            <PrimaryButton className="w-full rounded-xl" onClick={() => {
              alert("Checkout is a demo — thank you for ordering from Biya's Kitchen!");
              clearCart();
              closeCart();
            }}>
              Checkout
            </PrimaryButton>
            <button
              type="button"
              onClick={clearCart}
              className="w-full mt-3 text-sm text-muted hover:text-chili transition"
            >
              Clear cart
            </button>
          </div>
        ) : null}
      </aside>
    </div>
  );
}
