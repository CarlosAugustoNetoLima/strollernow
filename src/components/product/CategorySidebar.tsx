import { T } from '@tolgee/react';
import type { BooqableCategory } from '@/lib/booqable/types';

interface CategorySidebarProps {
  categories: BooqableCategory[];
  active: string;
  onChange: (slug: string) => void;
  className?: string;
}

export const CategorySidebar = ({ categories, active, onChange, className = '' }: CategorySidebarProps) => (
  <nav aria-label="Categorias" className={`flex flex-col gap-1 ${className}`}>
    <button
      type="button"
      onClick={() => onChange('all')}
      className={`flex w-full items-center justify-between rounded-lg px-4 py-2.5 text-left text-sm font-medium transition-colors ${
        active === 'all'
          ? 'bg-accent-blue/10 text-accent-blue'
          : 'text-foreground-secondary hover:bg-white/5 hover:text-white'
      }`}
    >
      <T keyName="catalog.category.all">All products</T>
    </button>
    {categories.map((cat) => (
      <button
        type="button"
        key={cat.slug}
        onClick={() => onChange(cat.slug)}
        className={`flex w-full items-center justify-between rounded-lg px-4 py-2.5 text-left text-sm font-medium transition-colors ${
          active === cat.slug
            ? 'bg-accent-blue/10 text-accent-blue'
            : 'text-foreground-secondary hover:bg-white/5 hover:text-white'
        }`}
      >
        {cat.name}
      </button>
    ))}
  </nav>
);
