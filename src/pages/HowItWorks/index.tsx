import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { Calendar, Package, Truck, RefreshCw, ArrowRight } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import { T } from '@tolgee/react';
import { Container } from '@/components/layout/Container';
import { ROUTES } from '@/config/routes';

interface Step {
  key: string;
  icon: LucideIcon;
  title: ReactNode;
  body: ReactNode;
}

const STEPS: Step[] = [
  {
    key: 'dates',
    icon: Calendar,
    title: <T keyName="howItWorks.step1.title">Pick your dates</T>,
    body: (
      <T keyName="howItWorks.step1.body">
        Choose your pickup and return dates that match your trip itinerary.
      </T>
    ),
  },
  {
    key: 'gear',
    icon: Package,
    title: <T keyName="howItWorks.step2.title">Choose your gear</T>,
    body: (
      <T keyName="howItWorks.step2.body">
        Browse our fleet of strollers, scooters, car seats and beach gear. Add what you need.
      </T>
    ),
  },
  {
    key: 'delivery',
    icon: Truck,
    title: <T keyName="howItWorks.step3.title">Receive at your hotel</T>,
    body: (
      <T keyName="howItWorks.step3.body">
        Your gear arrives sanitized at your hotel, Airbnb or resort, ready to use.
      </T>
    ),
  },
  {
    key: 'return',
    icon: RefreshCw,
    title: <T keyName="howItWorks.step4.title">Easy returns</T>,
    body: (
      <T keyName="howItWorks.step4.body">
        When your trip ends, we pick everything back up — no hassle, no surprise fees.
      </T>
    ),
  },
];

export const HowItWorksPage = () => (
  <div className="min-h-screen bg-background pb-20">
    <Container className="pt-12">
      <div className="mx-auto mb-16 max-w-3xl text-center">
        <span className="text-xs font-semibold uppercase tracking-wider text-accent-blue">
          <T keyName="howItWorks.eyebrow">How it works</T>
        </span>
        <h1 className="mt-2 text-4xl font-bold text-white md:text-5xl">
          <T keyName="howItWorks.title">Four simple steps</T>
        </h1>
        <p className="mt-4 text-lg text-foreground-secondary">
          <T keyName="howItWorks.subtitle">
            From booking to return, we make traveling with kids in Orlando effortless.
          </T>
        </p>
      </div>

      <ol className="mx-auto grid max-w-5xl gap-6 md:grid-cols-2">
        {STEPS.map((step, i) => (
          <li
            key={step.key}
            className="glass-card relative flex gap-5 rounded-2xl border border-white/10 p-6"
          >
            <div className="flex h-14 w-14 flex-shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-indigo-500/20 to-accent-blue/20 border border-white/10">
              <step.icon className="h-7 w-7 text-accent-blue" />
            </div>
            <div>
              <span className="text-xs font-semibold uppercase tracking-wider text-foreground-muted">
                <T keyName="howItWorks.stepLabel" params={{ n: i + 1 }}>{'Step {n}'}</T>
              </span>
              <h3 className="mt-1 text-xl font-bold text-white">{step.title}</h3>
              <p className="mt-2 leading-relaxed text-foreground-secondary">{step.body}</p>
            </div>
          </li>
        ))}
      </ol>

      <div className="mt-16 text-center">
        <Link
          to={ROUTES.catalog}
          className="btn-primary inline-flex items-center gap-2 rounded-lg px-8 py-4 text-base"
        >
          <T keyName="howItWorks.cta">Browse the fleet</T>
          <ArrowRight className="h-5 w-5" />
        </Link>
      </div>
    </Container>
  </div>
);
