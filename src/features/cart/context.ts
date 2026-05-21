import { createContext } from 'react';
import type { CartItem, CartState, DateRange } from './types';

export interface CartContextValue extends CartState {
  totalItems: number;
  rentalDays: number;
  subtotalInCents: number;
  addItem: (item: Omit<CartItem, 'quantity'>, quantity?: number) => void;
  removeItem: (productId: string) => void;
  updateQuantity: (productId: string, quantity: number) => void;
  setDateRange: (range: DateRange | null) => void;
  clear: () => void;
}

export const CartContext = createContext<CartContextValue | null>(null);
