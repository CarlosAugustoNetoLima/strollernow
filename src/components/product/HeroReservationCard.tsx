import { useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { Calendar, Search, MapPin, ShieldCheck } from 'lucide-react';
import { T } from '@tolgee/react';
import { useCart } from '@/features/cart/useCart';
import { DateRangePicker } from '@/components/ui/DateRangePicker';
import { ROUTES } from '@/config/routes';

export const HeroReservationCard = () => {
  const navigate = useNavigate();
  const { dateRange, setDateRange } = useCart();

  const nights = useMemo(() => {
    if (!dateRange?.from || !dateRange?.till) return null;
    const ms = new Date(dateRange.till).getTime() - new Date(dateRange.from).getTime();
    const n = Math.max(1, Math.ceil(ms / (1000 * 60 * 60 * 24)));
    return Number.isFinite(n) ? n : null;
  }, [dateRange?.from, dateRange?.till]);

  const canSearch = Boolean(dateRange?.from && dateRange?.till);

  const handleSearch = () => {
    if (!canSearch || !dateRange) return;
    const params = new URLSearchParams({ from: dateRange.from, till: dateRange.till });
    navigate(`${ROUTES.catalog}?${params.toString()}`);
  };

  return (
    <div className="glass-card relative w-full max-w-xl rounded-3xl border border-white/15 bg-background/30 p-6 shadow-[0_30px_80px_-20px_rgba(19,109,235,0.4)] backdrop-blur-sm md:p-7">
      <header className="mb-5 flex items-center gap-3">
        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-accent-blue/20">
          <Calendar className="h-5 w-5 text-accent-blue" />
        </div>
        <div>
          <h2 className="text-lg font-bold text-white">
            <T keyName="home.reserve.title">When are you traveling?</T>
          </h2>
          <p className="text-xs text-foreground-secondary">
            <T keyName="home.reserve.subtitle">Pick your dates to see availability and prices.</T>
          </p>
        </div>
      </header>

      <DateRangePicker value={dateRange} onChange={setDateRange} variant="hero" />

      <div className="mt-4 flex flex-wrap items-center justify-between gap-2 rounded-xl bg-background-secondary/40 px-4 py-2.5">
        <div className="flex items-center gap-2 text-xs text-foreground-secondary">
          <MapPin className="h-4 w-4 text-accent-blue" />
          <T keyName="home.reserve.delivery">Free delivery to your Orlando hotel</T>
        </div>
        {nights !== null && (
          <span className="rounded-full bg-accent-blue/15 px-2.5 py-0.5 text-xs font-semibold text-accent-blue">
            <T keyName="home.reserve.nights" params={{ n: nights }}>{'{n} day(s)'}</T>
          </span>
        )}
      </div>

      <button
        type="button"
        onClick={handleSearch}
        disabled={!canSearch}
        className="btn-primary mt-4 flex w-full items-center justify-center gap-2 rounded-xl px-6 py-3.5 text-base font-semibold shadow-[0_0_30px_rgba(19,109,235,0.35)] transition-all hover:shadow-[0_0_45px_rgba(19,109,235,0.55)] disabled:cursor-not-allowed disabled:opacity-50 disabled:shadow-none"
      >
        <Search className="h-5 w-5" />
        {canSearch ? (
          <T keyName="home.reserve.cta.ready">See available gear</T>
        ) : (
          <T keyName="home.reserve.cta.empty">Choose your dates</T>
        )}
      </button>

      <p className="mt-3 flex items-center justify-center gap-1.5 text-center text-xs text-foreground-muted">
        <ShieldCheck className="h-3.5 w-3.5" />
        <T keyName="home.reserve.hint">No payment until you confirm. Free cancellation up to 48h before pickup.</T>
      </p>
    </div>
  );
};
