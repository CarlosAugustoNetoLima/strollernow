export interface BooqableProduct {
  id: string;
  name: string;
  slug: string;
  description?: string;
  priceInCents: number;
  currency: string;
  imageUrl?: string;
  images?: string[];
  category?: string;
  categorySlug?: string;
  capacity?: string;
  isAvailable?: boolean;
  isNew?: boolean;
  isPopular?: boolean;
}

export interface BooqableCategory {
  id: string;
  slug: string;
  name: string;
}

export interface BooqableAvailabilityQuery {
  productId: string;
  from: string; // ISO date
  till: string; // ISO date
}

export interface BooqableAvailability {
  productId: string;
  available: boolean;
  stock: number;
  pricePerDayInCents?: number;
}

export interface BooqableOrderCustomer {
  name: string;
  email: string;
  phone?: string;
  language?: string;
  deliveryAddress?: string;
  notes?: string;
}

export interface BooqableOrderLine {
  productId: string;
  quantity: number;
}

export interface BooqableOrderDraft {
  lines: BooqableOrderLine[];
  from: string;
  till: string;
  customer: BooqableOrderCustomer;
}

export interface BooqableOrderResult {
  id: string;
  paymentUrl?: string;
}
