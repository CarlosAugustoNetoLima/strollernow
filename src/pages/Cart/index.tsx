import { Link, useNavigate } from 'react-router-dom';
import { Trash2, ShoppingCart, ArrowRight, AlertCircle } from 'lucide-react';
import { T, useTranslate } from '@tolgee/react';
import { Container } from '@/components/layout/Container';
import { DateRangePicker } from '@/components/ui/DateRangePicker';
import { useCart } from '@/features/cart/useCart';
import { ROUTES } from '@/config/routes';
import { formatPrice } from '@/lib/format';

export const CartPage = () => {
  const { items, dateRange, setDateRange, rentalDays, subtotalInCents, updateQuantity, removeItem } = useCart();
  const navigate = useNavigate();
  const { t } = useTranslate();

  if (items.length === 0) {
    return (
      <Container className="py-20 text-center">
        <ShoppingCart className="mx-auto mb-4 h-12 w-12 text-foreground-muted" />
        <h1 className="mb-2 text-3xl font-bold text-white">
          <T keyName="cart.empty.title">Your cart is empty</T>
        </h1>
        <p className="mb-8 text-foreground-secondary">
          <T keyName="cart.empty.body">Add some gear to start your reservation.</T>
        </p>
        <Link to={ROUTES.catalog} className="btn-primary inline-flex items-center gap-2 rounded-lg px-6 py-3">
          <T keyName="cart.empty.cta">Browse catalog</T>
          <ArrowRight className="h-4 w-4" />
        </Link>
      </Container>
    );
  }

  const currency = items[0]?.currency ?? 'USD';
  const datesIncomplete = !dateRange?.from || !dateRange?.till;

  return (
    <div className="min-h-screen bg-background pb-32 lg:pb-20">
      <Container className="pt-6 md:pt-8">
        <h1 className="mb-6 text-3xl font-bold text-white md:mb-8 md:text-4xl">
          <T keyName="cart.title">Your Cart</T>
        </h1>

        <div className="grid gap-8 lg:grid-cols-[1fr_380px]">
          <div className="flex flex-col gap-4">
            {items.map((item) => (
              <div
                key={item.productId}
                className="glass-card flex gap-4 rounded-2xl border border-white/10 p-4"
              >
                <Link
                  to={`/carrinhos/${item.slug}`}
                  className="flex h-24 w-24 flex-shrink-0 items-center justify-center overflow-hidden rounded-xl bg-background-tertiary"
                >
                  {item.imageUrl && (
                    <img src={item.imageUrl} alt={item.name} className="h-full w-full object-cover" />
                  )}
                </Link>

                <div className="flex flex-1 flex-col justify-between gap-2">
                  <div className="flex items-start justify-between gap-3">
                    <Link
                      to={`/carrinhos/${item.slug}`}
                      className="text-base font-semibold text-white transition-colors hover:text-accent-blue"
                    >
                      {item.name}
                    </Link>
                    <button
                      type="button"
                      onClick={() => removeItem(item.productId)}
                      aria-label={t('cart.remove.aria', 'Remove from cart')}
                      className="rounded-lg p-2 text-foreground-muted transition-colors hover:bg-status-error/10 hover:text-status-error"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>

                  <div className="flex items-end justify-between">
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => updateQuantity(item.productId, item.quantity - 1)}
                        className="flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 text-white hover:bg-white/5 active:bg-white/10"
                        aria-label={t('cart.quantity.decrease', 'Decrease')}
                      >
                        −
                      </button>
                      <span className="w-8 text-center font-medium text-white">{item.quantity}</span>
                      <button
                        type="button"
                        onClick={() => updateQuantity(item.productId, item.quantity + 1)}
                        className="flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 text-white hover:bg-white/5 active:bg-white/10"
                        aria-label={t('cart.quantity.increase', 'Increase')}
                      >
                        +
                      </button>
                    </div>
                    <div className="text-right">
                      <div className="text-sm text-foreground-muted">
                        {formatPrice(item.pricePerDayInCents, item.currency)}/
                        <T keyName="product.price.dayUnit">day</T>
                      </div>
                      <div className="font-semibold text-white">
                        {formatPrice(item.pricePerDayInCents * item.quantity * rentalDays, item.currency)}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Mobile sticky bottom bar */}
          <div className="fixed bottom-0 left-0 right-0 z-40 border-t border-white/10 bg-background/95 px-4 py-3 backdrop-blur-xl lg:hidden">
            <div className="flex items-center gap-3">
              <div className="flex-shrink-0">
                <div className="text-xs text-foreground-muted">
                  <T keyName="cart.summary.days" params={{ days: rentalDays }}>{'{days} day(s)'}</T>
                </div>
                <div className="text-lg font-bold text-white">{formatPrice(subtotalInCents, currency)}</div>
              </div>
              <button
                type="button"
                onClick={() => navigate(ROUTES.checkout)}
                disabled={datesIncomplete}
                className="btn-primary flex flex-1 items-center justify-center gap-2 rounded-xl px-5 py-3 font-medium disabled:cursor-not-allowed disabled:opacity-50"
              >
                <T keyName="cart.summary.checkout">Proceed to checkout</T>
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>

          <aside className="lg:sticky lg:top-24 lg:self-start">
            <div className="glass-card flex flex-col gap-5 rounded-2xl border border-white/10 p-6">
              <h2 className="text-xl font-bold text-white">
                <T keyName="cart.summary.title">Summary</T>
              </h2>

              <div>
                <label className="mb-2 block text-sm font-medium text-foreground-secondary">
                  <T keyName="cart.summary.dates">Rental dates</T>
                </label>
                <DateRangePicker value={dateRange} onChange={setDateRange} />
              </div>

              {datesIncomplete && (
                <div className="flex items-start gap-2 rounded-lg border border-status-warning/30 bg-status-warning/10 p-3 text-xs text-status-warning">
                  <AlertCircle className="mt-0.5 h-4 w-4 flex-shrink-0" />
                  <T keyName="cart.summary.datesRequired">Please select your rental dates to continue.</T>
                </div>
              )}

              <div className="flex items-center justify-between border-t border-white/10 pt-4">
                <span className="text-sm text-foreground-secondary">
                  <T keyName="cart.summary.days" params={{ days: rentalDays }}>
                    {'{days} day(s)'}
                  </T>
                </span>
                <span className="text-2xl font-bold text-white">
                  {formatPrice(subtotalInCents, currency)}
                </span>
              </div>

              <button
                type="button"
                onClick={() => navigate(ROUTES.checkout)}
                disabled={datesIncomplete}
                className="btn-primary hidden items-center justify-center gap-2 rounded-lg px-6 py-3 font-medium disabled:cursor-not-allowed disabled:opacity-50 lg:flex"
              >
                <T keyName="cart.summary.checkout">Proceed to checkout</T>
                <ArrowRight className="h-4 w-4" />
              </button>

              <Link
                to={ROUTES.catalog}
                className="text-center text-sm text-foreground-secondary hover:text-white"
              >
                <T keyName="cart.summary.continue">Continue browsing</T>
              </Link>
            </div>
          </aside>
        </div>
      </Container>
    </div>
  );
};
