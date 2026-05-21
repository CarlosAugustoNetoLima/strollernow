export interface CartItem {
  productId: string;
  slug: string;
  name: string;
  imageUrl?: string;
  pricePerDayInCents: number;
  currency: string;
  quantity: number;
}

export interface DateRange {
  from: string; // ISO date YYYY-MM-DD
  till: string;
}

export interface CartState {
  items: CartItem[];
  dateRange: DateRange | null;
}
