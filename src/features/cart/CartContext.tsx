import { useCallback, useEffect, useMemo, useState, type ReactNode } from 'react';
import { CartContext, type CartContextValue } from './context';
import type { CartState, DateRange } from './types';

const STORAGE_KEY = 'stroller-now-cart-v1';

const loadInitialState = (): CartState => {
  if (typeof window === 'undefined') return { items: [], dateRange: null };
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return { items: [], dateRange: null };
    const parsed = JSON.parse(raw) as CartState;
    return {
      items: Array.isArray(parsed.items) ? parsed.items : [],
      dateRange: parsed.dateRange ?? null,
    };
  } catch {
    return { items: [], dateRange: null };
  }
};

const diffDays = (range: DateRange | null): number => {
  if (!range) return 1;
  const from = new Date(range.from);
  const till = new Date(range.till);
  const ms = till.getTime() - from.getTime();
  const days = Math.max(1, Math.ceil(ms / (1000 * 60 * 60 * 24)));
  return Number.isFinite(days) ? days : 1;
};

export const CartProvider = ({ children }: { children: ReactNode }) => {
  const [state, setState] = useState<CartState>(loadInitialState);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // storage cheio ou desabilitado — ignorar silenciosamente
    }
  }, [state]);

  const addItem: CartContextValue['addItem'] = useCallback((item, quantity = 1) => {
    setState((prev) => {
      const existing = prev.items.find((i) => i.productId === item.productId);
      const items = existing
        ? prev.items.map((i) =>
            i.productId === item.productId ? { ...i, quantity: i.quantity + quantity } : i,
          )
        : [...prev.items, { ...item, quantity }];
      return { ...prev, items };
    });
  }, []);

  const removeItem: CartContextValue['removeItem'] = useCallback((productId) => {
    setState((prev) => ({ ...prev, items: prev.items.filter((i) => i.productId !== productId) }));
  }, []);

  const updateQuantity: CartContextValue['updateQuantity'] = useCallback((productId, quantity) => {
    setState((prev) => {
      if (quantity <= 0) {
        return { ...prev, items: prev.items.filter((i) => i.productId !== productId) };
      }
      return {
        ...prev,
        items: prev.items.map((i) => (i.productId === productId ? { ...i, quantity } : i)),
      };
    });
  }, []);

  const setDateRange: CartContextValue['setDateRange'] = useCallback((range) => {
    setState((prev) => ({ ...prev, dateRange: range }));
  }, []);

  const clear = useCallback(() => {
    setState({ items: [], dateRange: null });
  }, []);

  const value = useMemo<CartContextValue>(() => {
    const totalItems = state.items.reduce((sum, i) => sum + i.quantity, 0);
    const rentalDays = diffDays(state.dateRange);
    const subtotalInCents = state.items.reduce(
      (sum, i) => sum + i.pricePerDayInCents * i.quantity * rentalDays,
      0,
    );
    return {
      ...state,
      totalItems,
      rentalDays,
      subtotalInCents,
      addItem,
      removeItem,
      updateQuantity,
      setDateRange,
      clear,
    };
  }, [state, addItem, removeItem, updateQuantity, setDateRange, clear]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
};
