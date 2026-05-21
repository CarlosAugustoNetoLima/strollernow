import { useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { ArrowLeft, ArrowRight, AlertCircle } from 'lucide-react';
import { T, useTranslate } from '@tolgee/react';
import { Container } from '@/components/layout/Container';
import { Input } from '@/components/ui/Input';
import { useCart } from '@/features/cart/useCart';
import { useCreateOrder } from '@/features/checkout/useCreateOrder';
import { isDemoMode } from '@/features/products/queries';
import { ROUTES } from '@/config/routes';
import { formatPrice } from '@/lib/format';

const checkoutSchema = z.object({
  name: z.string().min(2, 'min2'),
  email: z.string().email('invalidEmail'),
  phone: z.string().min(7, 'phoneRequired'),
  language: z.enum(['pt-BR', 'en', 'es']),
  deliveryAddress: z.string().min(5, 'addressRequired'),
  notes: z.string().optional(),
});

type CheckoutFormValues = z.infer<typeof checkoutSchema>;

const fieldErrorFallback = (code: string): string => {
  switch (code) {
    case 'min2':
      return 'Please enter at least 2 characters';
    case 'invalidEmail':
      return 'Please enter a valid email';
    case 'phoneRequired':
      return 'Phone is required';
    case 'addressRequired':
      return 'Delivery address is required';
    default:
      return 'Invalid value';
  }
};

export const CheckoutPage = () => {
  const navigate = useNavigate();
  const { t } = useTranslate();
  const { items, dateRange, rentalDays, subtotalInCents, clear } = useCart();
  const createOrder = useCreateOrder();

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<CheckoutFormValues>({
    resolver: zodResolver(checkoutSchema),
    defaultValues: { language: 'pt-BR' },
  });

  useEffect(() => {
    if (items.length === 0 || !dateRange?.from || !dateRange?.till) {
      navigate(ROUTES.cart, { replace: true });
    }
  }, [items.length, dateRange?.from, dateRange?.till, navigate]);

  const onSubmit = async (values: CheckoutFormValues) => {
    if (!dateRange?.from || !dateRange?.till) return;
    try {
      const result = await createOrder.mutateAsync({
        lines: items.map((i) => ({ productId: i.productId, quantity: i.quantity })),
        from: dateRange.from,
        till: dateRange.till,
        customer: { ...values },
      });

      if (result.paymentUrl) {
        clear();
        window.location.href = result.paymentUrl;
      } else {
        clear();
        navigate(`${ROUTES.checkoutSuccess}?order=${result.id}`);
      }
    } catch {
      // erro tratado abaixo via createOrder.isError
    }
  };

  const errorKey = (field: keyof CheckoutFormValues) => {
    const code = errors[field]?.message;
    if (!code) return undefined;
    return t(`checkout.error.${code}`, fieldErrorFallback(code));
  };

  const currency = items[0]?.currency ?? 'USD';

  return (
    <div className="min-h-screen bg-background pb-20">
      <Container className="pt-8">
        <Link
          to={ROUTES.cart}
          className="mb-6 inline-flex items-center gap-2 text-sm text-foreground-secondary transition-colors hover:text-white"
        >
          <ArrowLeft className="h-4 w-4" />
          <T keyName="checkout.back">Back to cart</T>
        </Link>

        <h1 className="mb-6 text-3xl font-bold text-white md:mb-8 md:text-4xl">
          <T keyName="checkout.title">Checkout</T>
        </h1>

        {/* Mobile-only compact summary strip */}
        <div className="mb-6 flex items-center justify-between rounded-xl border border-white/10 bg-background-secondary/60 px-4 py-3 lg:hidden">
          <div className="text-sm text-foreground-secondary">
            <span className="text-white font-medium">{items.length}</span>{' '}
            {items.length === 1 ? 'item' : 'items'} ·{' '}
            <T keyName="cart.summary.days" params={{ days: rentalDays }}>{'{days} day(s)'}</T>
          </div>
          <span className="text-lg font-bold text-white">{formatPrice(subtotalInCents, currency)}</span>
        </div>

        <form onSubmit={(e) => void handleSubmit(onSubmit)(e)} className="grid gap-8 lg:grid-cols-[1fr_380px]">
          <div className="glass-card flex flex-col gap-5 rounded-2xl border border-white/10 p-6">
            <h2 className="text-xl font-semibold text-white">
              <T keyName="checkout.customer.title">Your details</T>
            </h2>

            <div className="grid gap-4 sm:grid-cols-2 sm:gap-5">
              <Input
                label={<T keyName="checkout.field.name">Full name</T>}
                placeholder={t('checkout.field.name.placeholder', 'Maria Silva')}
                error={errorKey('name')}
                {...register('name')}
              />
              <Input
                label={<T keyName="checkout.field.email">Email</T>}
                type="email"
                placeholder="you@email.com"
                error={errorKey('email')}
                {...register('email')}
              />
              <Input
                label={<T keyName="checkout.field.phone">Phone (with country code)</T>}
                placeholder="+55 11 99999-9999"
                error={errorKey('phone')}
                {...register('phone')}
              />
              <label className="flex flex-col gap-1.5">
                <span className="text-sm font-medium text-foreground-secondary">
                  <T keyName="checkout.field.language">Preferred language</T>
                </span>
                <select
                  {...register('language')}
                  className="input-dark w-full rounded-lg border border-border-subtle bg-background-secondary/60 px-4 py-2.5 text-sm text-white focus:border-accent-blue focus:outline-none focus:ring-2 focus:ring-accent-blue/30"
                >
                  <option value="pt-BR">Português (Brasil)</option>
                  <option value="en">English</option>
                  <option value="es">Español</option>
                </select>
              </label>
            </div>

            <Input
              label={<T keyName="checkout.field.delivery">Delivery address (hotel, Airbnb, etc.)</T>}
              placeholder={t('checkout.field.delivery.placeholder', 'Hotel name + room number, or full address')}
              error={errorKey('deliveryAddress')}
              {...register('deliveryAddress')}
            />

            <label className="flex flex-col gap-1.5">
              <span className="text-sm font-medium text-foreground-secondary">
                <T keyName="checkout.field.notes">Notes (optional)</T>
              </span>
              <textarea
                rows={3}
                {...register('notes')}
                placeholder={t('checkout.field.notes.placeholder', 'Anything we should know?')}
                className="input-dark w-full rounded-lg border border-border-subtle bg-background-secondary/60 px-4 py-2.5 text-sm text-white placeholder:text-foreground-muted focus:border-accent-blue focus:outline-none focus:ring-2 focus:ring-accent-blue/30"
              />
            </label>

            {createOrder.isError && (
              <div className="flex items-start gap-2 rounded-lg border border-status-error/30 bg-status-error/10 p-3 text-sm text-status-error">
                <AlertCircle className="mt-0.5 h-4 w-4 flex-shrink-0" />
                <T keyName="checkout.error.generic">
                  Something went wrong creating your reservation. Please try again.
                </T>
              </div>
            )}
          </div>

          <aside className="lg:sticky lg:top-24 lg:self-start">
            <div className="glass-card flex flex-col gap-5 rounded-2xl border border-white/10 p-6">
              <h2 className="text-xl font-semibold text-white">
                <T keyName="checkout.summary.title">Reservation</T>
              </h2>

              <div className="flex flex-col gap-3 border-b border-white/10 pb-4">
                {items.map((i) => (
                  <div key={i.productId} className="flex items-center justify-between gap-2 text-sm">
                    <span className="text-foreground-secondary">
                      {i.name} × {i.quantity}
                    </span>
                    <span className="text-white">
                      {formatPrice(i.pricePerDayInCents * i.quantity * rentalDays, i.currency)}
                    </span>
                  </div>
                ))}
              </div>

              <div className="space-y-1 text-sm text-foreground-secondary">
                <div className="flex items-center justify-between">
                  <span>
                    <T keyName="checkout.summary.from">Pickup</T>
                  </span>
                  <span className="text-white">{dateRange?.from}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span>
                    <T keyName="checkout.summary.till">Return</T>
                  </span>
                  <span className="text-white">{dateRange?.till}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span>
                    <T keyName="checkout.summary.duration">Duration</T>
                  </span>
                  <span className="text-white">
                    <T keyName="cart.summary.days" params={{ days: rentalDays }}>
                      {'{days} day(s)'}
                    </T>
                  </span>
                </div>
              </div>

              <div className="flex items-center justify-between border-t border-white/10 pt-4">
                <span className="text-sm font-medium text-foreground-secondary">
                  <T keyName="checkout.summary.total">Total</T>
                </span>
                <span className="text-2xl font-bold text-white">{formatPrice(subtotalInCents, currency)}</span>
              </div>

              <button
                type="submit"
                disabled={isSubmitting || createOrder.isPending}
                className="btn-primary flex items-center justify-center gap-2 rounded-lg px-6 py-3 font-medium disabled:cursor-not-allowed disabled:opacity-50"
              >
                {isSubmitting || createOrder.isPending ? (
                  <T keyName="checkout.submitting">Processing…</T>
                ) : (
                  <>
                    <T keyName="checkout.submit">Reserve and pay</T>
                    <ArrowRight className="h-4 w-4" />
                  </>
                )}
              </button>

              {isDemoMode && (
                <p className="text-center text-xs text-foreground-muted">
                  <T keyName="checkout.demo.notice">Demo mode: no real payment will be processed.</T>
                </p>
              )}
            </div>
          </aside>
        </form>
      </Container>
    </div>
  );
};
