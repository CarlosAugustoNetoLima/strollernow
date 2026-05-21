import { useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { ArrowLeft, ShoppingCart, Check, AlertCircle } from 'lucide-react';
import { T, useTranslate } from '@tolgee/react';
import { Container } from '@/components/layout/Container';
import { Skeleton } from '@/components/ui/Skeleton';
import { Badge } from '@/components/ui/Badge';
import { DateRangePicker } from '@/components/ui/DateRangePicker';
import { useProduct } from '@/features/products/queries';
import { useCart } from '@/features/cart/useCart';
import { ROUTES } from '@/config/routes';
import { centsToDollars, formatPrice } from '@/lib/format';

export const ProductDetailsPage = () => {
  const { slug } = useParams<{ slug: string }>();
  const navigate = useNavigate();
  const { t } = useTranslate();
  const { addItem, dateRange, setDateRange, rentalDays } = useCart();
  const { data: product, isLoading, error } = useProduct(slug);
  const [quantity, setQuantity] = useState(1);
  const [activeImage, setActiveImage] = useState(0);
  const [justAdded, setJustAdded] = useState(false);

  const images = product?.images?.length ? product.images : product?.imageUrl ? [product.imageUrl] : [];

  const handleAdd = () => {
    if (!product) return;
    addItem(
      {
        productId: product.id,
        slug: product.slug,
        name: product.name,
        imageUrl: product.imageUrl,
        pricePerDayInCents: product.priceInCents,
        currency: product.currency,
      },
      quantity,
    );
    setJustAdded(true);
    window.setTimeout(() => setJustAdded(false), 2000);
  };

  if (isLoading) {
    return (
      <Container className="py-12">
        <div className="grid gap-10 lg:grid-cols-2">
          <Skeleton className="aspect-square w-full" rounded="lg" />
          <div className="space-y-4">
            <Skeleton className="h-10 w-3/4" />
            <Skeleton className="h-6 w-1/2" />
            <Skeleton className="h-32 w-full" />
            <Skeleton className="h-12 w-full" />
          </div>
        </div>
      </Container>
    );
  }

  if (error || !product) {
    return (
      <Container className="py-20 text-center">
        <AlertCircle className="mx-auto mb-4 h-12 w-12 text-status-warning" />
        <h1 className="mb-2 text-2xl font-bold text-white">
          <T keyName="product.notFound.title">Product not found</T>
        </h1>
        <p className="mb-6 text-foreground-secondary">
          <T keyName="product.notFound.body">We could not find this product.</T>
        </p>
        <Link to={ROUTES.catalog} className="btn-primary inline-flex items-center gap-2 rounded-lg px-6 py-3">
          <ArrowLeft className="h-4 w-4" />
          <T keyName="product.notFound.back">Back to catalog</T>
        </Link>
      </Container>
    );
  }

  const totalForRental = product.priceInCents * quantity * rentalDays;

  return (
    <div className="min-h-screen bg-background pb-28 lg:pb-20">
      <Container className="pt-6 md:pt-8">
        <button
          type="button"
          onClick={() => navigate(-1)}
          className="mb-6 inline-flex items-center gap-2 rounded-lg py-1 text-sm text-foreground-secondary transition-colors hover:text-white"
        >
          <ArrowLeft className="h-4 w-4" />
          <T keyName="product.back">Back</T>
        </button>

        <div className="grid gap-8 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Gallery & Description */}
          <div className="lg:col-span-7 space-y-10">
            {/* Gallery */}
            <div className="space-y-4">
              <div className="glass-card aspect-square overflow-hidden rounded-2xl border border-white/10 bg-background-secondary/40">
                {images[activeImage] && (
                  <img
                    src={images[activeImage]}
                    alt={product.name}
                    className="h-full w-full object-contain"
                  />
                )}
              </div>
              {images.length > 1 && (
                <div className="grid grid-cols-4 gap-3">
                  {images.map((img, i) => (
                    <button
                      key={img}
                      type="button"
                      onClick={() => setActiveImage(i)}
                      className={`aspect-square overflow-hidden rounded-lg border transition-colors ${
                        i === activeImage ? 'border-accent-blue' : 'border-white/10 hover:border-white/30'
                      }`}
                    >
                      <img src={img} alt="" className="h-full w-full object-cover" />
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Product Description */}
            {product.description && (
              <div className="border-t border-white/10 pt-8">
                <h2 className="mb-4 text-xl font-bold text-white">
                  <T keyName="product.details.title">Product details</T>
                </h2>
                <div 
                  className="text-foreground-secondary leading-relaxed 
                    [&>h3]:text-white [&>h3]:text-lg [&>h3]:font-bold [&>h3]:mt-6 [&>h3]:mb-2 
                    [&>ul]:list-disc [&>ul]:pl-5 [&>ul]:mt-3 [&>ul]:mb-4 [&>ul]:space-y-1.5 
                    [&>p]:mb-4 [&>strong]:text-white"
                  dangerouslySetInnerHTML={{ __html: product.description }} 
                />
              </div>
            )}
          </div>

          {/* Right Column: Reservation Card */}
          <div className="lg:col-span-5">
            <div className="sticky top-24 flex flex-col gap-6">
              <div>
                {product.category && (
                  <span className="text-xs font-semibold uppercase tracking-wider text-accent-blue">
                    {product.category}
                  </span>
                )}
                <h1 className="mt-1 text-2xl font-bold leading-tight text-white md:text-4xl">
                  {product.name}
                </h1>
                <div className="mt-3 flex flex-wrap items-center gap-2">
                  {product.isAvailable !== false ? (
                    <Badge variant="success">
                      <T keyName="product.badge.available">Available</T>
                    </Badge>
                  ) : (
                    <Badge variant="error">
                      <T keyName="product.badge.unavailable">Unavailable</T>
                    </Badge>
                  )}
                  {product.isNew && <Badge variant="primary"><T keyName="product.badge.new">New</T></Badge>}
                  {product.isPopular && <Badge variant="secondary"><T keyName="product.badge.popular">Popular</T></Badge>}
                </div>
              </div>

              <div className="flex items-baseline gap-2">
                <span className="text-4xl font-bold text-gradient">
                  ${centsToDollars(product.priceInCents)}
                </span>
                <span className="text-foreground-muted">
                  /<T keyName="product.price.dayUnit">day</T>
                </span>
              </div>

              {product.capacity && (
                <div className="flex items-center gap-2 text-sm text-foreground-secondary">
                  <Check className="h-4 w-4 text-status-success" />
                  {product.capacity}
                </div>
              )}

              <DateRangePicker value={dateRange} onChange={setDateRange} />

              <div className="glass-card rounded-2xl border border-white/10 p-5 mt-2">
                <div className="mb-4 flex items-center justify-between">
                  <span className="text-sm font-medium text-foreground-secondary">
                    <T keyName="product.quantity">Quantity</T>
                  </span>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                      className="flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 text-white hover:bg-white/5 active:bg-white/10"
                      aria-label={t('product.quantity.decrease', 'Decrease quantity')}
                    >
                      −
                    </button>
                    <span className="w-10 text-center font-medium text-white">{quantity}</span>
                    <button
                      type="button"
                      onClick={() => setQuantity((q) => q + 1)}
                      className="flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 text-white hover:bg-white/5 active:bg-white/10"
                      aria-label={t('product.quantity.increase', 'Increase quantity')}
                    >
                      +
                    </button>
                  </div>
                </div>

                <div className="mb-4 flex items-center justify-between border-t border-white/10 pt-4 text-sm">
                  <span className="text-foreground-secondary">
                    <T keyName="product.total.label" params={{ days: rentalDays }}>
                      {'Total for {days} day(s)'}
                    </T>
                  </span>
                  <span className="text-xl font-bold text-white">
                    {formatPrice(totalForRental, product.currency)}
                  </span>
                </div>

                <button
                  type="button"
                  onClick={handleAdd}
                  disabled={product.isAvailable === false}
                  className="btn-primary flex w-full items-center justify-center gap-2 rounded-lg px-6 py-3 text-base font-medium disabled:cursor-not-allowed disabled:opacity-50"
                >
                  {justAdded ? (
                    <>
                      <Check className="h-5 w-5" />
                      <T keyName="product.added">Added to cart</T>
                    </>
                  ) : (
                    <>
                      <ShoppingCart className="h-5 w-5" />
                      <T keyName="product.addToCart">Add to cart</T>
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>
        </div>
      </Container>

      {/* Mobile sticky bottom CTA */}
      <div className="fixed bottom-0 left-0 right-0 z-40 border-t border-white/10 bg-background/95 px-4 py-3 backdrop-blur-xl lg:hidden">
        <div className="flex items-center gap-3">
          <div className="min-w-0 flex-shrink-0">
            <div className="text-xs text-foreground-muted">
              ${centsToDollars(product.priceInCents)}/<T keyName="product.price.dayUnit">day</T>
            </div>
            {rentalDays > 1 && (
              <div className="truncate text-sm font-bold text-white">
                {formatPrice(totalForRental, product.currency)} · {rentalDays}d
              </div>
            )}
          </div>
          <button
            type="button"
            onClick={handleAdd}
            disabled={product.isAvailable === false}
            className="btn-primary flex flex-1 items-center justify-center gap-2 rounded-xl px-6 py-3 text-base font-medium disabled:cursor-not-allowed disabled:opacity-50"
          >
            {justAdded ? (
              <>
                <Check className="h-5 w-5" />
                <T keyName="product.added">Added to cart</T>
              </>
            ) : (
              <>
                <ShoppingCart className="h-5 w-5" />
                <T keyName="product.addToCart">Add to cart</T>
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
};
