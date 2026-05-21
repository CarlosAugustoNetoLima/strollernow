import { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Search, AlertCircle } from 'lucide-react';
import { T, useTranslate } from '@tolgee/react';
import { Container } from '@/components/layout/Container';
import { Input } from '@/components/ui/Input';
import { Skeleton } from '@/components/ui/Skeleton';
import { DateRangePicker } from '@/components/ui/DateRangePicker';
import { ProductCard } from '@/components/product/ProductCard';
import { CategorySidebar } from '@/components/product/CategorySidebar';
import { CategoryChips } from '@/components/product/CategoryChips';
import { useProducts, useCategories, isDemoMode } from '@/features/products/queries';
import { useCart } from '@/features/cart/useCart';
import { useDebouncedValue } from '@/lib/hooks/useDebouncedValue';
import { centsToDollars } from '@/lib/format';
import type { DateRange } from '@/features/cart/types';

export const CatalogPage = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const { t } = useTranslate();
  const { addItem, setDateRange, dateRange } = useCart();

  const initialCategory = searchParams.get('cat') ?? 'all';
  const initialSearch = searchParams.get('q') ?? '';

  const [category, setCategory] = useState(initialCategory);
  const [search, setSearch] = useState(initialSearch);
  const debouncedSearch = useDebouncedValue(search, 300);

  // Sincroniza datas da URL com cart context na primeira renderização
  // (útil quando o usuário chega aqui pela home com ?from=...&till=...).
  useEffect(() => {
    const urlFrom = searchParams.get('from');
    const urlTill = searchParams.get('till');
    if (urlFrom && urlTill && (!dateRange || dateRange.from !== urlFrom || dateRange.till !== urlTill)) {
      setDateRange({ from: urlFrom, till: urlTill });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    const next = new URLSearchParams(searchParams);
    if (category && category !== 'all') next.set('cat', category);
    else next.delete('cat');
    if (debouncedSearch) next.set('q', debouncedSearch);
    else next.delete('q');
    if (dateRange?.from) next.set('from', dateRange.from);
    else next.delete('from');
    if (dateRange?.till) next.set('till', dateRange.till);
    else next.delete('till');
    setSearchParams(next, { replace: true });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [category, debouncedSearch, dateRange?.from, dateRange?.till]);

  const { data: categories = [] } = useCategories();
  const { data: products, isLoading, error } = useProducts({
    category: category === 'all' ? undefined : category,
    search: debouncedSearch || undefined,
  });

  const handleDateChange = (range: DateRange | null) => {
    setDateRange(range && range.from && range.till ? range : null);
  };

  const handleQuickAdd = (product: NonNullable<typeof products>[number]) => {
    addItem({
      productId: product.id,
      slug: product.slug,
      name: product.name,
      imageUrl: product.imageUrl,
      pricePerDayInCents: product.priceInCents,
      currency: product.currency,
    });
  };

  const visibleProducts = useMemo(() => products ?? [], [products]);

  return (
    <div className="min-h-screen bg-background pb-20">
      <Container className="pt-8">
        {isDemoMode && (
          <div className="mb-6 flex items-start gap-3 rounded-xl border border-status-warning/30 bg-status-warning/10 p-4 text-sm text-status-warning">
            <AlertCircle className="mt-0.5 h-5 w-5 flex-shrink-0" />
            <div>
              <strong className="font-semibold">
                <T keyName="catalog.demo.title">Demo mode</T>
              </strong>{' '}
              <T keyName="catalog.demo.body">
                Showing mock products. Configure Booqable credentials to see live inventory.
              </T>
            </div>
          </div>
        )}

        <div className="mb-6 flex flex-col gap-5 md:mb-8 md:gap-6">
          <div>
            <h1 className="text-3xl font-bold text-white md:text-4xl">
              <T keyName="catalog.title">Our Fleet</T>
            </h1>
            <p className="mt-2 text-sm text-foreground-secondary md:text-base">
              <T keyName="catalog.subtitle">Pick your dates, choose your gear, get it delivered to your hotel.</T>
            </p>
          </div>

          <DateRangePicker value={dateRange} onChange={handleDateChange} />

          {/* Mobile: chips de categoria + busca inline */}
          <div className="flex flex-col gap-4 lg:hidden">
            <CategoryChips categories={categories} active={category} onChange={setCategory} />
            <Input
              type="search"
              placeholder={t('catalog.search.placeholder', 'Search products...')}
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              leadingIcon={<Search className="h-4 w-4" />}
              aria-label={t('catalog.search.aria', 'Search products')}
            />
          </div>
        </div>

        <div className="grid gap-8 lg:grid-cols-[240px_1fr]">
          {/* Desktop: sidebar de categorias + busca */}
          <aside className="hidden space-y-6 lg:sticky lg:top-24 lg:block lg:self-start">
            <CategorySidebar categories={categories} active={category} onChange={setCategory} />
            <Input
              type="search"
              placeholder={t('catalog.search.placeholder', 'Search products...')}
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              leadingIcon={<Search className="h-4 w-4" />}
              aria-label={t('catalog.search.aria', 'Search products')}
            />
          </aside>

          <main>
            {error ? (
              <div className="rounded-xl border border-status-error/30 bg-status-error/10 p-6 text-status-error">
                <T keyName="catalog.error">Failed to load products. Please try again.</T>
              </div>
            ) : isLoading ? (
              <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-3 lg:gap-5">
                {Array.from({ length: 6 }).map((_, i) => (
                  <Skeleton key={i} className="aspect-[3/4] w-full" rounded="lg" />
                ))}
              </div>
            ) : visibleProducts.length === 0 ? (
              <div className="rounded-xl border border-white/10 bg-background-secondary/40 p-12 text-center">
                <p className="text-foreground-secondary">
                  <T keyName="catalog.empty">No products match your filters.</T>
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-3 lg:gap-5">
                {visibleProducts.map((product) => (
                  <ProductCard
                    key={product.id}
                    id={product.id}
                    name={product.name}
                    slug={product.slug}
                    category={product.category ?? ''}
                    image={product.imageUrl ?? ''}
                    pricePerDay={centsToDollars(product.priceInCents)}
                    capacity={product.capacity}
                    isAvailable={product.isAvailable !== false}
                    isNew={product.isNew}
                    isPopular={product.isPopular}
                    onQuickAdd={() => handleQuickAdd(product)}
                  />
                ))}
              </div>
            )}
          </main>
        </div>
      </Container>
    </div>
  );
};
