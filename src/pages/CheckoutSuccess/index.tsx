import { useEffect } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { CheckCircle2, Mail, Home } from 'lucide-react';
import { T } from '@tolgee/react';
import { Container } from '@/components/layout/Container';
import { useCart } from '@/features/cart/useCart';
import { ROUTES } from '@/config/routes';

export const CheckoutSuccessPage = () => {
  const [params] = useSearchParams();
  const orderId = params.get('order');
  const { clear } = useCart();

  useEffect(() => {
    clear();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <Container className="py-20">
      <div className="mx-auto max-w-2xl text-center">
        <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-status-success/10">
          <CheckCircle2 className="h-12 w-12 text-status-success" />
        </div>

        <h1 className="mb-3 text-4xl font-bold text-white">
          <T keyName="checkoutSuccess.title">Reservation confirmed!</T>
        </h1>

        <p className="mb-2 text-lg text-foreground-secondary">
          <T keyName="checkoutSuccess.body">
            Thank you! We've received your reservation and will contact you with delivery details.
          </T>
        </p>

        {orderId && (
          <p className="mb-8 text-sm text-foreground-muted">
            <T keyName="checkoutSuccess.orderId">Order ID</T>:{' '}
            <span className="font-mono text-white">{orderId}</span>
          </p>
        )}

        <div className="mt-10 grid gap-4 text-left sm:grid-cols-2">
          <div className="glass-card flex gap-3 rounded-2xl border border-white/10 p-5">
            <Mail className="h-6 w-6 flex-shrink-0 text-accent-blue" />
            <div>
              <h3 className="text-sm font-semibold text-white">
                <T keyName="checkoutSuccess.email.title">Check your email</T>
              </h3>
              <p className="mt-1 text-sm text-foreground-secondary">
                <T keyName="checkoutSuccess.email.body">
                  We sent a confirmation with payment instructions and next steps.
                </T>
              </p>
            </div>
          </div>

          <div className="glass-card flex gap-3 rounded-2xl border border-white/10 p-5">
            <Home className="h-6 w-6 flex-shrink-0 text-accent-blue" />
            <div>
              <h3 className="text-sm font-semibold text-white">
                <T keyName="checkoutSuccess.delivery.title">Delivery to your stay</T>
              </h3>
              <p className="mt-1 text-sm text-foreground-secondary">
                <T keyName="checkoutSuccess.delivery.body">
                  Your gear will arrive at the address provided, sanitized and ready to use.
                </T>
              </p>
            </div>
          </div>
        </div>

        <Link
          to={ROUTES.home}
          className="btn-primary mt-10 inline-flex items-center justify-center gap-2 rounded-lg px-8 py-3"
        >
          <T keyName="checkoutSuccess.cta">Back to homepage</T>
        </Link>
      </div>
    </Container>
  );
};
