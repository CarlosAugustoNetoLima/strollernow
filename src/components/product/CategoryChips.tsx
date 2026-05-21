import { T } from '@tolgee/react';
import type { BooqableCategory } from '@/lib/booqable/types';

interface CategoryChipsProps {
  categories: BooqableCategory[];
  active: string;
  onChange: (slug: string) => void;
  className?: string;
}

export const CategoryChips = ({ categories, active, onChange, className = '' }: CategoryChipsProps) => (
  <div
    role="tablist"
    aria-label="Categorias"
    className={`flex gap-2 overflow-x-auto pb-2 -mx-4 px-4 scrollbar-none [scrollbar-width:none] [&::-webkit-scrollbar]:hidden snap-x snap-mandatory ${className}`}
  >
    <button
      type="button"
      role="tab"
      aria-selected={active === 'all'}
      onClick={() => onChange('all')}
      className={`flex-shrink-0 snap-start whitespace-nowrap rounded-full border px-4 py-2 text-sm font-medium transition-colors ${
        active === 'all'
          ? 'border-accent-blue/50 bg-accent-blue/15 text-accent-blue'
          : 'border-white/10 bg-white/5 text-foreground-secondary hover:border-white/20 hover:text-white'
      }`}
    >
      <T keyName="catalog.category.all">All products</T>
    </button>
    {categories.map((cat) => (
      <button
        type="button"
        key={cat.slug}
        role="tab"
        aria-selected={active === cat.slug}
        onClick={() => onChange(cat.slug)}
        className={`flex-shrink-0 snap-start whitespace-nowrap rounded-full border px-4 py-2 text-sm font-medium transition-colors ${
          active === cat.slug
            ? 'border-accent-blue/50 bg-accent-blue/15 text-accent-blue'
            : 'border-white/10 bg-white/5 text-foreground-secondary hover:border-white/20 hover:text-white'
        }`}
      >
        {cat.name}
      </button>
    ))}
  </div>
);
