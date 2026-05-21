import { Link } from 'react-router-dom';
import { CalendarCheck, X } from 'lucide-react';
import { format, parse, isValid } from 'date-fns';
import { enUS, es, ptBR } from 'date-fns/locale';
import { useTolgee } from '@tolgee/react';
import { useCart } from '@/features/cart/useCart';
import { ROUTES } from '@/config/routes';

const LOCALES = { 'pt-BR': ptBR, en: enUS, es } as const;

const parseIso = (iso: string): Date | null => {
  const d = parse(iso, 'yyyy-MM-dd', new Date());
  return isValid(d) ? d : null;
};

export const HeaderDatesPill = () => {
  const { dateRange, setDateRange, rentalDays } = useCart();
  const tolgee = useTolgee(['language']);
  const lang = (tolgee.getLanguage() ?? 'pt-BR') as keyof typeof LOCALES;
  const locale = LOCALES[lang] ?? enUS;

  if (!dateRange?.from || !dateRange?.till) return null;

  const fromDate = parseIso(dateRange.from);
  const tillDate = parseIso(dateRange.till);
  if (!fromDate || !tillDate) return null;

  const sameMonth = fromDate.getMonth() === tillDate.getMonth() && fromDate.getFullYear() === tillDate.getFullYear();
  const label = sameMonth
    ? `${format(fromDate, 'd', { locale })} – ${format(tillDate, "d 'de' MMM", { locale })}`
    : `${format(fromDate, 'd MMM', { locale })} – ${format(tillDate, 'd MMM', { locale })}`;

  const params = new URLSearchParams({ from: dateRange.from, till: dateRange.till });

  return (
    <div className="hidden items-center gap-1 rounded-full border border-accent-blue/30 bg-accent-blue/10 pl-3 pr-1 py-1 backdrop-blur-md md:flex">
      <Link
        to={`${ROUTES.catalog}?${params.toString()}`}
        className="flex items-center gap-2 text-xs font-medium text-accent-blue transition-opacity hover:opacity-80"
        aria-label="Selected rental dates"
      >
        <CalendarCheck className="h-3.5 w-3.5" />
        <span>{label}</span>
        <span className="rounded-full bg-accent-blue/20 px-1.5 py-0.5 text-[10px] font-bold">
          {rentalDays}d
        </span>
      </Link>
      <button
        type="button"
        onClick={() => setDateRange(null)}
        className="flex h-6 w-6 items-center justify-center rounded-full text-accent-blue/60 transition-colors hover:bg-accent-blue/20 hover:text-accent-blue"
        aria-label="Clear dates"
      >
        <X className="h-3 w-3" />
      </button>
    </div>
  );
};
