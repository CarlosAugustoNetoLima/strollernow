import { Link } from 'react-router-dom';
import { ShoppingCart, Check } from 'lucide-react';
import { T } from '@tolgee/react';
import { Badge } from '@/components/ui/Badge';
import { buildProductPath } from '@/config/routes';

interface ProductCardProps {
  id: string;
  name: string;
  slug: string;
  category: string;
  image: string;
  pricePerDay: number;
  capacity?: string;
  isAvailable?: boolean;
  isNew?: boolean;
  isPopular?: boolean;
  onQuickAdd?: () => void;
}

export const ProductCard = ({
  name,
  slug,
  category,
  image,
  pricePerDay,
  capacity,
  isAvailable = true,
  isNew = false,
  isPopular = false,
  onQuickAdd,
}: ProductCardProps) => {
  const href = buildProductPath(slug);

  return (
    <div className="group relative overflow-hidden rounded-2xl bg-background-tertiary shadow-lg shadow-black/50 transition-all duration-300 hover:shadow-2xl hover:shadow-black/70 hover:ring-1 hover:ring-white/12">
      <Link to={href} className="block">
        <div className="relative aspect-[3/4] overflow-hidden">
          <img
            src={image}
            alt={name}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.07]"
          />

          {/* Gradient: light at top so badges stay legible */}
          <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-transparent to-transparent h-24" />

          {/* Badges */}
          <div className="absolute left-3 top-3 flex flex-wrap gap-1.5 z-10">
            {isNew && (
              <Badge variant="primary">
                <T keyName="product.badge.new">New</T>
              </Badge>
            )}
            {isPopular && (
              <Badge variant="secondary">
                <T keyName="product.badge.popular">Popular</T>
              </Badge>
            )}
            {!isAvailable && (
              <Badge variant="error">
                <T keyName="product.badge.unavailable">Unavailable</T>
              </Badge>
            )}
          </div>

          {/* Content overlay (Glassmorphism dark background) */}
          <div className="absolute bottom-2 left-2 right-2 rounded-xl border border-white/10 bg-background/85 p-3.5 shadow-xl backdrop-blur-md sm:p-4 z-10">
            <p className="text-[9px] font-semibold uppercase tracking-widest text-foreground-muted sm:text-[10px]">
              {category}
            </p>

            <h3 className="mt-0.5 text-sm font-bold leading-snug text-white sm:text-[15px]">
              {name}
            </h3>

            {capacity && (
              <div className="mt-1 flex items-center gap-1 text-[10px] text-foreground-secondary sm:text-xs">
                <Check className="h-2.5 w-2.5 flex-shrink-0 text-status-success sm:h-3 sm:w-3" />
                <span className="truncate">{capacity}</span>
              </div>
            )}

            <div className="mt-2.5 flex items-center justify-between gap-2 border-t border-white/5 pt-2.5 sm:mt-3 sm:pt-3">
              <div className="leading-none">
                <span className="text-lg font-bold text-white sm:text-xl">
                  ${pricePerDay}
                </span>
                <span className="text-[10px] text-foreground-muted">
                  /<T keyName="product.price.dayUnit">day</T>
                </span>
              </div>

              {onQuickAdd && isAvailable && (
                <button
                  type="button"
                  onClick={(e) => {
                    e.preventDefault();
                    e.stopPropagation();
                    onQuickAdd();
                  }}
                  aria-label="Add to cart"
                  className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-full bg-accent-blue/90 text-white shadow-lg backdrop-blur-md transition-all duration-200 hover:bg-accent-blue hover:shadow-accent-blue/50 active:scale-90 sm:h-10 sm:w-10"
                >
                  <ShoppingCart className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
                </button>
              )}
            </div>
          </div>
        </div>
      </Link>
    </div>
  );
};
