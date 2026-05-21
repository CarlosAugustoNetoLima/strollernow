import { useEffect, useRef, useState, type ReactNode } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, ShoppingCart, ChevronDown, Baby, Bike, Car, Sun, Package, LayoutGrid, ArrowRight } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import { T, useTranslate } from '@tolgee/react';
import { Container } from './Container';
import { LanguageSwitcher } from '@/features/i18n/LanguageSwitcher';
import { HeaderDatesPill } from './HeaderDatesPill';
import { useCart } from '@/features/cart/useCart';
import { ROUTES } from '@/config/routes';

interface NavItem {
  key: string;
  label: ReactNode;
  path: string;
}

interface ProductCategory extends NavItem {
  icon: LucideIcon;
  description: ReactNode;
  image: string;
}

const PRODUCT_CATEGORIES: ProductCategory[] = [
  {
    key: 'all',
    label: <T keyName="nav.products.all">All Products</T>,
    path: ROUTES.catalog,
    icon: LayoutGrid,
    description: (
      <T keyName="nav.products.all.desc">
        Explore the full fleet — strollers, scooters, car seats, beach gear and more.
      </T>
    ),
    image: '/images/categories/all.png',
  },
  {
    key: 'strollers',
    label: <T keyName="nav.products.single">Single Strollers</T>,
    path: `${ROUTES.catalog}?cat=strollers`,
    icon: Baby,
    description: (
      <T keyName="nav.products.single.desc">
        Compact strollers approved for theme parks and airplane overhead bins. Light, foldable, ready for Orlando.
      </T>
    ),
    image: '/images/categories/strollers.png',
  },
  {
    key: 'scooters',
    label: <T keyName="nav.products.mobility">Scooters and Mobility</T>,
    path: `${ROUTES.catalog}?cat=scooters`,
    icon: Bike,
    description: (
      <T keyName="nav.products.mobility.desc">
        Mobility scooters and assistive equipment to keep the whole family moving across the parks.
      </T>
    ),
    image: '/images/categories/scooters.png',
  },
  {
    key: 'carseats',
    label: <T keyName="nav.products.carseat">Car Seats</T>,
    path: `${ROUTES.catalog}?cat=carseats`,
    icon: Car,
    description: (
      <T keyName="nav.products.carseat.desc">
        FAA-approved car seats and boosters, sanitized between rentals and installed ready to roll.
      </T>
    ),
    image: '/images/categories/carseats.png',
  },
  {
    key: 'beach',
    label: <T keyName="nav.products.beach">Beach Kit</T>,
    path: `${ROUTES.catalog}?cat=beach`,
    icon: Sun,
    description: (
      <T keyName="nav.products.beach.desc">
        Beach umbrellas, coolers and sand toys — everything you need for Cocoa Beach or Clearwater.
      </T>
    ),
    image: '/images/categories/beach.png',
  },
  {
    key: 'others',
    label: <T keyName="nav.products.others">Others</T>,
    path: `${ROUTES.catalog}?cat=others`,
    icon: Package,
    description: (
      <T keyName="nav.products.others.desc">
        Cribs, high chairs, baby monitors and other gear to make your stay feel like home.
      </T>
    ),
    image: '/images/categories/others.png',
  },
];

const SECONDARY_NAV: NavItem[] = [
  { key: 'home', label: <T keyName="nav.home">Home</T>, path: ROUTES.home },
  { key: 'howItWorks', label: <T keyName="nav.howItWorks">How It Works</T>, path: ROUTES.howItWorks },
  { key: 'about', label: <T keyName="nav.about">About</T>, path: ROUTES.about },
  { key: 'faq', label: <T keyName="nav.faq">FAQ</T>, path: ROUTES.faq },
];

export const Header = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [productsOpen, setProductsOpen] = useState(false);
  const [activeCategoryKey, setActiveCategoryKey] = useState<string>(PRODUCT_CATEGORIES[1]!.key);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  const { t } = useTranslate();
  const { totalItems } = useCart();
  const menuRef = useRef<HTMLDivElement>(null);
  const closeTimeoutRef = useRef<number | null>(null);

  const activeCategory =
    PRODUCT_CATEGORIES.find((c) => c.key === activeCategoryKey) ?? PRODUCT_CATEGORIES[0]!;

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
    setProductsOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    if (!menuOpen) return;
    const handler = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setMenuOpen(false);
      }
    };
    const escHandler = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    document.addEventListener('mousedown', handler);
    document.addEventListener('keydown', escHandler);
    return () => {
      document.removeEventListener('mousedown', handler);
      document.removeEventListener('keydown', escHandler);
    };
  }, [menuOpen]);

  // Hover grace period between the Products button and the mega-menu.
  const openProducts = () => {
    if (closeTimeoutRef.current) {
      window.clearTimeout(closeTimeoutRef.current);
      closeTimeoutRef.current = null;
    }
    setProductsOpen(true);
  };

  const closeProductsSoon = () => {
    if (closeTimeoutRef.current) window.clearTimeout(closeTimeoutRef.current);
    closeTimeoutRef.current = window.setTimeout(() => setProductsOpen(false), 180);
  };

  const isActive = (path: string) => {
    if (path === ROUTES.home) return location.pathname === '/';
    return location.pathname.startsWith(path?.split('?')[0] || path);
  };

  const productsButtonActive = location.pathname.startsWith(ROUTES.catalog);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-transparent">
      <div
        className={`absolute inset-0 h-20 transition-all duration-300 pointer-events-none ${
          scrolled || productsOpen
            ? 'bg-background/80 backdrop-blur-xl border-b border-border-subtle shadow-lg shadow-black/20'
            : 'bg-transparent'
        }`}
      />
      <Container className="relative z-10">
        <div className="flex h-20 items-center justify-between gap-4">
          {/* Left group: Logo + Products nav */}
          <div className="flex items-center gap-3 sm:gap-6 lg:gap-10">
            <Link to={ROUTES.home} className="flex items-center group">
              <img
                src="/images/logo.svg"
                alt={t('header.logo.alt', 'Stroller Now')}
                className="h-6 sm:h-8 w-auto object-contain transition-transform duration-300 group-hover:scale-105"
              />
            </Link>

            <nav className="hidden items-center lg:flex">
              <div
                className="relative"
                onMouseEnter={openProducts}
                onMouseLeave={closeProductsSoon}
              >
                <button
                  type="button"
                  className={`flex items-center gap-1.5 rounded-lg px-5 py-2.5 text-sm font-medium transition-all duration-200 ${
                    productsButtonActive || productsOpen
                      ? 'text-accent-blue bg-accent-blue/10'
                      : 'text-foreground-secondary hover:text-white hover:bg-white/5'
                  }`}
                >
                  <T keyName="nav.products">Products</T>
                  <ChevronDown
                    className={`h-4 w-4 transition-transform duration-200 ${
                      productsOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>
              </div>
            </nav>
          </div>

          {/* Right side actions */}
          <div className="flex items-center gap-3 sm:gap-5 lg:gap-7">
            <HeaderDatesPill />

            <Link to={ROUTES.catalog} className="btn-primary hidden text-sm sm:flex">
              <T keyName="header.cta.reserve">Reserve Now</T>
            </Link>

            <Link
              to={ROUTES.cart}
              className="relative flex items-center gap-1.5 rounded-lg p-2.5 text-foreground-secondary transition-colors hover:text-white hover:bg-white/5"
              aria-label={t('header.cart.aria', 'Cart')}
            >
              <ShoppingCart className="h-5 w-5" />
              {totalItems > 0 && (
                <span className="absolute -right-1 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-accent-red px-1 text-[10px] font-bold text-white shadow-lg shadow-accent-red/30">
                  {totalItems > 99 ? '99+' : totalItems}
                </span>
              )}
            </Link>

            <LanguageSwitcher />

            {/* Hamburger menu */}
            <div ref={menuRef} className="relative">
              <button
                type="button"
                className="rounded-lg p-2.5 text-foreground-secondary transition-colors hover:text-white hover:bg-white/5"
                onClick={() => setMenuOpen((v) => !v)}
                aria-label={menuOpen ? t('header.menu.close', 'Close menu') : t('header.menu.open', 'Open menu')}
                aria-expanded={menuOpen}
              >
                {menuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
              </button>

              {menuOpen && (
                <div className="absolute right-0 top-full z-50 mt-2 w-64 lg:w-72">
                  <div className="glass-dropdown rounded-2xl p-2 shadow-xl shadow-black/50">
                    {SECONDARY_NAV.map((item) => (
                      <Link
                        key={item.key}
                        to={item.path}
                        onClick={() => setMenuOpen(false)}
                        className={`block rounded-lg px-4 py-2.5 text-sm font-medium transition-colors ${
                          isActive(item.path)
                            ? 'text-accent-blue bg-accent-blue/10'
                            : 'text-foreground-secondary hover:bg-accent-blue/10 hover:text-white'
                        }`}
                      >
                        {item.label}
                      </Link>
                    ))}

                    {/* Categorias só no mobile, onde a nav Products não está visível */}
                    <div className="my-2 border-t border-white/10 lg:hidden" />
                    <div className="lg:hidden">
                      <div className="px-4 pt-2 pb-1 text-[11px] font-semibold uppercase tracking-wider text-foreground-muted">
                        <T keyName="nav.products">Products</T>
                      </div>
                      {PRODUCT_CATEGORIES.map((cat) => (
                        <Link
                          key={cat.key}
                          to={cat.path}
                          onClick={() => setMenuOpen(false)}
                          className="block rounded-lg px-4 py-2.5 text-sm text-foreground-secondary transition-colors hover:bg-accent-blue/10 hover:text-white"
                        >
                          {cat.label}
                        </Link>
                      ))}
                    </div>

                    <div className="my-2 border-t border-white/10 sm:hidden" />
                    <Link
                      to={ROUTES.catalog}
                      onClick={() => setMenuOpen(false)}
                      className="btn-primary mx-2 mt-1 mb-1 flex justify-center text-sm sm:hidden"
                    >
                      <T keyName="header.cta.reserve">Reserve Now</T>
                    </Link>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </Container>

      {/* Mega-menu de Produtos — fica dentro do header, span full container width */}
      {productsOpen && (
        <div
          className="absolute left-0 right-0 top-full z-40 pt-2"
          onMouseEnter={openProducts}
          onMouseLeave={closeProductsSoon}
        >
          <Container>
            <div className="glass-dropdown overflow-hidden rounded-2xl">
              <div className="grid grid-cols-1 lg:grid-cols-[320px_1fr]">
                {/* Categorias (esquerda) */}
                <div className="border-white/10 p-3 lg:border-r">
                  {PRODUCT_CATEGORIES.map((cat) => {
                    const Icon = cat.icon;
                    const isActiveCat = activeCategoryKey === cat.key;
                    return (
                      <Link
                        key={cat.key}
                        to={cat.path}
                        onMouseEnter={() => setActiveCategoryKey(cat.key)}
                        onFocus={() => setActiveCategoryKey(cat.key)}
                        className={`flex w-full items-center gap-3 rounded-xl px-3 py-3 text-left text-sm font-medium transition-colors ${
                          isActiveCat
                            ? 'bg-accent-blue/12 text-white'
                            : 'text-foreground-secondary hover:bg-white/5 hover:text-white'
                        }`}
                      >
                        <div
                          className={`flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-lg transition-colors ${
                            isActiveCat ? 'bg-accent-blue/20 text-accent-blue' : 'bg-white/5 text-foreground-secondary'
                          }`}
                        >
                          <Icon className="h-4 w-4" />
                        </div>
                        <span className="flex-1">{cat.label}</span>
                        <ArrowRight
                          className={`h-4 w-4 transition-opacity ${
                            isActiveCat ? 'text-accent-blue opacity-100' : 'opacity-0'
                          }`}
                        />
                      </Link>
                    );
                  })}
                </div>

                {/* Preview (direita) */}
                <CategoryPreview category={activeCategory} />
              </div>
            </div>
          </Container>
        </div>
      )}
    </header>
  );
};

interface CategoryPreviewProps {
  category: ProductCategory;
}

const CategoryPreview = ({ category }: CategoryPreviewProps) => {
  const Icon = category.icon;
  const [imageFailed, setImageFailed] = useState(false);

  // Reset failure state when category changes — gives the new image a fresh chance.
  useEffect(() => {
    setImageFailed(false);
  }, [category.image]);

  return (
    <Link
      to={category.path}
      className="group relative flex min-h-[260px] overflow-hidden bg-gradient-to-br from-background-elevated/60 via-background-secondary/60 to-background/60"
    >
      {!imageFailed ? (
        <img
          src={category.image}
          alt=""
          onError={() => setImageFailed(true)}
          className="absolute inset-0 h-full w-full object-cover opacity-70 transition-transform duration-500 group-hover:scale-105"
        />
      ) : (
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="absolute right-[-10%] top-[-20%] h-[280px] w-[280px] rounded-full bg-accent-blue/25 blur-[80px]" />
          <Icon className="relative h-32 w-32 text-white/15" strokeWidth={1} />
        </div>
      )}

      <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/50 to-transparent" />

      <div className="relative z-10 mt-auto flex w-full flex-col gap-2 p-6">
        <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-accent-blue">
          <Icon className="h-3.5 w-3.5" />
          <span>{category.label}</span>
        </div>
        <h3 className="text-2xl font-bold leading-tight text-white">{category.label}</h3>
        <p className="max-w-md text-sm leading-relaxed text-foreground-secondary">
          {category.description}
        </p>
        <div className="mt-2 inline-flex items-center gap-2 text-sm font-medium text-accent-blue transition-transform group-hover:translate-x-1">
          <T keyName="nav.products.browseCta">Browse category</T>
          <ArrowRight className="h-4 w-4" />
        </div>
      </div>
    </Link>
  );
};
