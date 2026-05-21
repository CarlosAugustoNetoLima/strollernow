import { useEffect, useId, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { AlertCircle, Calendar as CalendarIcon, X } from 'lucide-react';
import { DayPicker, type DateRange as DPDateRange } from 'react-day-picker';
import { format, isValid, parse, startOfDay } from 'date-fns';
import { enUS, es, ptBR } from 'date-fns/locale';
import { useTolgee, T } from '@tolgee/react';
import type { DateRange } from '@/features/cart/types';
import 'react-day-picker/style.css';

type ValidationError =
  | 'invalidFormat'
  | 'pastDate'
  | 'returnBeforePickup'
  | null;

interface FieldErrors {
  from: ValidationError;
  till: ValidationError;
}

interface DateRangePickerProps {
  value: DateRange | null;
  onChange: (range: DateRange | null) => void;
  variant?: 'default' | 'hero';
  className?: string;
}

const DATE_LOCALES = {
  'pt-BR': ptBR,
  en: enUS,
  es,
} as const;

const inputDateFormats: Record<string, string> = {
  'pt-BR': 'dd/MM/yyyy',
  en: 'MM/dd/yyyy',
  es: 'dd/MM/yyyy',
};

const isoFromDate = (date: Date): string => format(date, 'yyyy-MM-dd');
const dateFromIso = (iso: string | undefined): Date | undefined => {
  if (!iso) return undefined;
  const d = parse(iso, 'yyyy-MM-dd', new Date());
  return isValid(d) ? d : undefined;
};

export const DateRangePicker = ({
  value,
  onChange,
  variant = 'default',
  className = '',
}: DateRangePickerProps) => {
  const tolgee = useTolgee(['language']);
  const lang = (tolgee.getLanguage() ?? 'pt-BR') as keyof typeof DATE_LOCALES;
  const dateLocale = DATE_LOCALES[lang] ?? enUS;
  const inputFormat = inputDateFormats[lang] ?? 'MM/dd/yyyy';

  const fromId = useId();
  const tillId = useId();
  const containerRef = useRef<HTMLDivElement>(null);
  const popoverRef = useRef<HTMLDivElement>(null);

  const [open, setOpen] = useState(false);
  const [focusedField, setFocusedField] = useState<'from' | 'till'>('from');
  const [popoverPos, setPopoverPos] = useState<{ top: number; left: number; width: number } | null>(null);
  const [errors, setErrors] = useState<FieldErrors>({ from: null, till: null });

  const fromDate = useMemo(() => dateFromIso(value?.from), [value?.from]);
  const tillDate = useMemo(() => dateFromIso(value?.till), [value?.till]);

  const [fromText, setFromText] = useState<string>(fromDate ? format(fromDate, inputFormat) : '');
  const [tillText, setTillText] = useState<string>(tillDate ? format(tillDate, inputFormat) : '');

  // Mantém os inputs sincronizados quando o valor externo muda ou o idioma muda.
  useEffect(() => {
    setFromText(fromDate ? format(fromDate, inputFormat) : '');
    setTillText(tillDate ? format(tillDate, inputFormat) : '');
  }, [fromDate, tillDate, inputFormat]);

  // Fechar ao clicar fora (incluindo cliques no portal).
  useEffect(() => {
    if (!open) return;
    const handler = (e: MouseEvent) => {
      const target = e.target as Node;
      const insideField = containerRef.current?.contains(target);
      const insidePopover = popoverRef.current?.contains(target);
      if (!insideField && !insidePopover) setOpen(false);
    };
    const escHandler = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    document.addEventListener('mousedown', handler);
    document.addEventListener('keydown', escHandler);
    return () => {
      document.removeEventListener('mousedown', handler);
      document.removeEventListener('keydown', escHandler);
    };
  }, [open]);

  // Posiciona o popover ancorado ao container do field, com reposicionamento em scroll/resize.
  useLayoutEffect(() => {
    if (!open) return;

    const reposition = () => {
      const el = containerRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const popoverWidth = Math.min(680, window.innerWidth - 32);
      const popoverHeight = popoverRef.current?.offsetHeight ?? 380;

      // Tenta abrir abaixo; se não couber, abre acima.
      const spaceBelow = window.innerHeight - rect.bottom;
      const openAbove = spaceBelow < popoverHeight + 16 && rect.top > popoverHeight + 16;

      // Alinha à esquerda do field, mas mantém dentro da viewport.
      let left = rect.left;
      if (left + popoverWidth > window.innerWidth - 16) {
        left = Math.max(16, window.innerWidth - popoverWidth - 16);
      }

      setPopoverPos({
        top: openAbove ? rect.top - popoverHeight - 8 : rect.bottom + 8,
        left,
        width: popoverWidth,
      });
    };

    reposition();
    window.addEventListener('resize', reposition);
    window.addEventListener('scroll', reposition, true);
    return () => {
      window.removeEventListener('resize', reposition);
      window.removeEventListener('scroll', reposition, true);
    };
  }, [open]);

  const commitFromText = () => {
    setErrors((prev) => ({ ...prev, from: null }));
    if (!fromText.trim()) {
      if (value?.from || value?.till) onChange(null);
      return;
    }
    const parsed = parse(fromText, inputFormat, new Date());
    if (!isValid(parsed)) {
      setErrors((prev) => ({ ...prev, from: 'invalidFormat' }));
      return;
    }
    const today = startOfDay(new Date());
    if (parsed < today) {
      setErrors((prev) => ({ ...prev, from: 'pastDate' }));
      return;
    }
    const iso = isoFromDate(parsed);
    // Se já existe till e ele é antes do novo from, sinaliza erro mas atualiza visualmente.
    if (value?.till && value.till < iso) {
      setErrors((prev) => ({ ...prev, till: 'returnBeforePickup' }));
      onChange({ from: iso, till: iso });
      return;
    }
    onChange({ from: iso, till: value?.till ?? iso });
  };

  const commitTillText = () => {
    setErrors((prev) => ({ ...prev, till: null }));
    if (!tillText.trim()) {
      if (value?.from) onChange({ from: value.from, till: value.from });
      return;
    }
    const parsed = parse(tillText, inputFormat, new Date());
    if (!isValid(parsed)) {
      setErrors((prev) => ({ ...prev, till: 'invalidFormat' }));
      return;
    }
    const today = startOfDay(new Date());
    if (parsed < today) {
      setErrors((prev) => ({ ...prev, till: 'pastDate' }));
      return;
    }
    const iso = isoFromDate(parsed);
    if (value?.from && iso < value.from) {
      setErrors((prev) => ({ ...prev, till: 'returnBeforePickup' }));
      return;
    }
    const fromIso = value?.from ?? iso;
    onChange({ from: fromIso, till: iso });
  };

  const handleSelect: (range: DPDateRange | undefined) => void = (range) => {
    // Seleção via calendário sempre é válida (datas passadas estão disabled).
    setErrors({ from: null, till: null });
    if (!range?.from) {
      onChange(null);
      return;
    }
    if (range.from && !range.to) {
      onChange({ from: isoFromDate(range.from), till: isoFromDate(range.from) });
      setFocusedField('till');
      return;
    }
    if (range.from && range.to) {
      onChange({ from: isoFromDate(range.from), till: isoFromDate(range.to) });
      window.setTimeout(() => setOpen(false), 150);
    }
  };

  const handleClear = (e: React.MouseEvent) => {
    e.stopPropagation();
    onChange(null);
    setFromText('');
    setTillText('');
    setErrors({ from: null, till: null });
  };

  const hasError = Boolean(errors.from || errors.till);

  const isHero = variant === 'hero';
  const hasValue = Boolean(value?.from && value?.till);

  return (
    <div ref={containerRef} className={`relative ${className}`}>
      <div
        className={`grid grid-cols-2 overflow-hidden rounded-2xl border bg-background-secondary/60 backdrop-blur-sm transition-colors ${
          hasError
            ? 'border-status-error/60 focus-within:ring-2 focus-within:ring-status-error/30'
            : 'border-white/15 focus-within:border-accent-blue/60 focus-within:ring-2 focus-within:ring-accent-blue/30'
        } ${isHero ? 'p-1.5' : 'p-1'}`}
      >
        <FieldButton
          id={fromId}
          label={<T keyName="datePicker.pickup">Pickup</T>}
          value={fromText}
          placeholder={inputFormat.toLowerCase()}
          isActive={open && focusedField === 'from'}
          onFocus={() => {
            setFocusedField('from');
            setOpen(true);
          }}
          onChange={setFromText}
          onCommit={commitFromText}
          variant={variant}
          icon={<CalendarIcon className={`${isHero ? 'h-5 w-5' : 'h-4 w-4'} text-accent-blue`} />}
        />

        <div className="relative">
          <FieldButton
            id={tillId}
            label={<T keyName="datePicker.return">Return</T>}
            value={tillText}
            placeholder={inputFormat.toLowerCase()}
            isActive={open && focusedField === 'till'}
            onFocus={() => {
              setFocusedField('till');
              setOpen(true);
            }}
            onChange={setTillText}
            onCommit={commitTillText}
            variant={variant}
          />
          {hasValue && (
            <button
              type="button"
              onClick={handleClear}
              className="absolute right-2 top-1/2 flex h-7 w-7 -translate-y-1/2 items-center justify-center rounded-full text-foreground-muted transition-colors hover:bg-white/10 hover:text-white"
              aria-label="Clear dates"
            >
              <X className="h-4 w-4" />
            </button>
          )}
        </div>
      </div>

      {hasError && (
        <div
          role="alert"
          className="mt-2 flex items-start gap-2 rounded-lg border border-status-error/30 bg-status-error/10 px-3 py-2 text-xs text-status-error"
        >
          <AlertCircle className="mt-0.5 h-3.5 w-3.5 flex-shrink-0" />
          <ErrorMessage error={errors.from ?? errors.till} format={inputFormat} />
        </div>
      )}

      {open &&
        popoverPos &&
        typeof document !== 'undefined' &&
        createPortal(
          <div
            ref={popoverRef}
            role="dialog"
            aria-label="Date range picker"
            style={{ top: popoverPos.top, left: popoverPos.left, width: popoverPos.width }}
            className="fixed z-[100] overflow-hidden rounded-2xl border border-white/10 bg-background-elevated/95 shadow-2xl shadow-black/60 backdrop-blur-2xl"
          >
            <DayPicker
              mode="range"
              numberOfMonths={typeof window !== 'undefined' && window.innerWidth >= 640 ? 2 : 1}
              selected={fromDate ? { from: fromDate, to: tillDate } : undefined}
              onSelect={handleSelect}
              disabled={{ before: startOfDay(new Date()) }}
              locale={dateLocale}
              weekStartsOn={lang === 'en' ? 0 : 1}
              classNames={dayPickerClassNames}
            />
          </div>,
          document.body,
        )}
    </div>
  );
};

interface FieldButtonProps {
  id: string;
  label: React.ReactNode;
  value: string;
  placeholder: string;
  isActive: boolean;
  onFocus: () => void;
  onChange: (v: string) => void;
  onCommit: () => void;
  variant: 'default' | 'hero';
  icon?: React.ReactNode;
}

const ErrorMessage = ({ error, format }: { error: ValidationError; format: string }) => {
  if (error === 'invalidFormat') {
    return (
      <span>
        <T keyName="datePicker.error.invalidFormat" params={{ format }}>
          {'Use the format {format}'}
        </T>
      </span>
    );
  }
  if (error === 'pastDate') {
    return (
      <span>
        <T keyName="datePicker.error.pastDate">Dates cannot be in the past</T>
      </span>
    );
  }
  if (error === 'returnBeforePickup') {
    return (
      <span>
        <T keyName="datePicker.error.returnBeforePickup">Return date must be after the pickup date</T>
      </span>
    );
  }
  return null;
};

const FieldButton = ({
  id,
  label,
  value,
  placeholder,
  isActive,
  onFocus,
  onChange,
  onCommit,
  variant,
  icon,
}: FieldButtonProps) => {
  const isHero = variant === 'hero';
  return (
    <label
      htmlFor={id}
      className={`flex cursor-text items-center gap-3 rounded-xl transition-colors ${
        isHero ? 'px-4 py-3' : 'px-3 py-2.5'
      } ${isActive ? 'bg-accent-blue/10' : 'hover:bg-white/5'}`}
    >
      {icon}
      <div className="flex min-w-0 flex-1 flex-col">
        <span
          className={`font-semibold uppercase tracking-wider text-foreground-muted ${
            isHero ? 'text-[11px]' : 'text-[10px]'
          }`}
        >
          {label}
        </span>
        <input
          id={id}
          type="text"
          inputMode="numeric"
          value={value}
          placeholder={placeholder}
          onFocus={onFocus}
          onChange={(e) => onChange(e.target.value)}
          onBlur={onCommit}
          onKeyDown={(e) => {
            if (e.key === 'Enter') {
              e.preventDefault();
              onCommit();
            }
          }}
          className={`w-full bg-transparent font-medium text-white placeholder:text-foreground-muted focus:outline-none ${
            isHero ? 'text-base' : 'text-sm'
          }`}
        />
      </div>
    </label>
  );
};

const dayPickerClassNames = {
  root: 'p-4 text-white',
  months: 'flex flex-col gap-4 sm:flex-row sm:gap-6',
  month: 'flex flex-col gap-3',
  month_caption: 'flex items-center justify-center font-semibold text-white capitalize',
  caption_label: 'text-sm font-semibold capitalize',
  nav: 'flex items-center gap-1',
  button_previous:
    'h-8 w-8 rounded-lg border border-white/10 bg-background-secondary/60 text-foreground-secondary hover:bg-white/10 hover:text-white inline-flex items-center justify-center transition-colors',
  button_next:
    'h-8 w-8 rounded-lg border border-white/10 bg-background-secondary/60 text-foreground-secondary hover:bg-white/10 hover:text-white inline-flex items-center justify-center transition-colors',
  month_grid: 'border-collapse',
  weekdays: 'flex',
  weekday: 'flex h-8 w-9 items-center justify-center text-[11px] font-semibold uppercase text-foreground-muted',
  week: 'flex',
  day: 'flex h-9 w-9 items-center justify-center text-sm text-foreground-secondary aria-selected:text-white',
  day_button:
    'flex h-9 w-9 items-center justify-center rounded-lg text-sm font-medium transition-colors hover:bg-accent-blue/20 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-accent-blue',
  selected: 'bg-accent-blue/30 text-white',
  range_start: '!bg-accent-blue text-white rounded-l-lg',
  range_end: '!bg-accent-blue text-white rounded-r-lg',
  range_middle: 'bg-accent-blue/20 text-white rounded-none',
  today: 'border border-accent-blue/50 text-accent-blue',
  outside: 'text-foreground-muted/40',
  disabled: 'text-foreground-muted/30 cursor-not-allowed line-through',
  hidden: 'invisible',
};
