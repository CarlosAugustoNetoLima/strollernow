import { T } from '@tolgee/react';
import type { ReactNode } from 'react';

export interface FAQItem {
  id: string;
  question: ReactNode;
  answer: ReactNode;
  category: 'reservation' | 'delivery' | 'payment' | 'cancellation' | 'other';
}

// IMPORTANTE: `question` e `answer` devem ser <T> literais para o Tolgee CLI extrair as chaves.
export const FAQ_ITEMS: FAQItem[] = [
  {
    id: 'res-1',
    category: 'reservation',
    question: <T keyName="faq.res1.q">How far in advance should I book?</T>,
    answer: (
      <T keyName="faq.res1.a">
        We recommend booking at least 7 days before your trip to guarantee availability, especially during US holidays and school breaks. Last-minute requests are accepted when stock allows.
      </T>
    ),
  },
  {
    id: 'res-2',
    category: 'reservation',
    question: <T keyName="faq.res2.q">Can I change my reservation later?</T>,
    answer: (
      <T keyName="faq.res2.a">
        Yes — contact us by email or phone and we will adjust dates or items based on availability at no extra cost up to 48 hours before pickup.
      </T>
    ),
  },
  {
    id: 'del-1',
    category: 'delivery',
    question: <T keyName="faq.del1.q">Where do you deliver?</T>,
    answer: (
      <T keyName="faq.del1.a">
        We deliver to all major Orlando hotels, Disney resorts, Universal area, Kissimmee, Lake Buena Vista, International Drive, and Airbnbs within the Greater Orlando area. Delivery is included in the rental price.
      </T>
    ),
  },
  {
    id: 'del-2',
    category: 'delivery',
    question: <T keyName="faq.del2.q">Do I need to be present at pickup and return?</T>,
    answer: (
      <T keyName="faq.del2.a">
        Not necessarily. Most hotels accept package handoff at the bell desk. For Airbnbs we can coordinate a contactless drop-off with you in advance.
      </T>
    ),
  },
  {
    id: 'pay-1',
    category: 'payment',
    question: <T keyName="faq.pay1.q">How do I pay?</T>,
    answer: (
      <T keyName="faq.pay1.a">
        After confirming your reservation you receive a secure Stripe payment link by email. We accept all major credit cards (Visa, Mastercard, Amex). Your booking is held for 24 hours awaiting payment.
      </T>
    ),
  },
  {
    id: 'pay-2',
    category: 'payment',
    question: <T keyName="faq.pay2.q">Is there a security deposit?</T>,
    answer: (
      <T keyName="faq.pay2.a">
        No security deposit is required for standard rentals. We trust our customers and only charge for genuine damage that goes beyond normal use.
      </T>
    ),
  },
  {
    id: 'can-1',
    category: 'cancellation',
    question: <T keyName="faq.can1.q">What is your cancellation policy?</T>,
    answer: (
      <T keyName="faq.can1.a">
        Free cancellation up to 48 hours before your pickup date. Cancellations within 48 hours are charged 50% of the booking value. No-shows are charged in full.
      </T>
    ),
  },
  {
    id: 'oth-1',
    category: 'other',
    question: <T keyName="faq.oth1.q">Are the strollers approved for theme parks and airplanes?</T>,
    answer: (
      <T keyName="faq.oth1.a">
        Yes. Our compact strollers (Zoe, Baby Jogger City Tour) meet Disney, Universal and SeaWorld dimensions, and the Zoe Tour fits airplane overhead bins on most US airlines.
      </T>
    ),
  },
  {
    id: 'oth-2',
    category: 'other',
    question: <T keyName="faq.oth2.q">Do you speak Portuguese?</T>,
    answer: (
      <T keyName="faq.oth2.a">
        Yes! Our team supports Portuguese, English and Spanish. WhatsApp, email and phone are all available in any of these languages.
      </T>
    ),
  },
];

export const FAQ_CATEGORIES: Array<{ id: FAQItem['category']; title: ReactNode }> = [
  { id: 'reservation', title: <T keyName="faq.cat.reservation">Reservations</T> },
  { id: 'delivery', title: <T keyName="faq.cat.delivery">Delivery</T> },
  { id: 'payment', title: <T keyName="faq.cat.payment">Payment</T> },
  { id: 'cancellation', title: <T keyName="faq.cat.cancellation">Cancellation</T> },
  { id: 'other', title: <T keyName="faq.cat.other">Other</T> },
];
