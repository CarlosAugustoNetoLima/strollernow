import type { LucideIcon } from 'lucide-react';
import { Link } from 'react-router-dom';
import { MapPin, Heart, Sparkles, ShieldCheck, ArrowRight } from 'lucide-react';
import { T } from '@tolgee/react';
import type { ReactNode } from 'react';
import { Container } from '@/components/layout/Container';
import { ROUTES } from '@/config/routes';

interface Reason {
  key: string;
  icon: LucideIcon;
  title: ReactNode;
  body: ReactNode;
}

const REASONS: Reason[] = [
  {
    key: 'premium',
    icon: Sparkles,
    title: <T keyName="about.reason1.title">Premium fleet</T>,
    body: (
      <T keyName="about.reason1.body">
        Top brands like Zoe, Baby Jogger and BOB — maintained to factory standards.
      </T>
    ),
  },
  {
    key: 'sanitization',
    icon: ShieldCheck,
    title: <T keyName="about.reason2.title">Hospital-grade sanitization</T>,
    body: (
      <T keyName="about.reason2.body">Every product is UVC-sanitized between rentals. Safer for your baby.</T>
    ),
  },
  {
    key: 'delivery',
    icon: MapPin,
    title: <T keyName="about.reason3.title">Delivered to you</T>,
    body: (
      <T keyName="about.reason3.body">
        Free delivery to your Orlando hotel, Airbnb or resort. We pick up too.
      </T>
    ),
  },
  {
    key: 'service',
    icon: Heart,
    title: <T keyName="about.reason4.title">Brazilian-friendly service</T>,
    body: (
      <T keyName="about.reason4.body">
        Support in Portuguese, English and Spanish — whatever makes your trip easier.
      </T>
    ),
  },
];

export const AboutPage = () => (
  <div className="min-h-screen bg-background pb-20">
    <Container className="pt-12">
      <div className="mx-auto max-w-3xl text-center">
        <span className="text-xs font-semibold uppercase tracking-wider text-accent-blue">
          <T keyName="about.eyebrow">About Stroller Now</T>
        </span>
        <h1 className="mt-2 text-4xl font-bold text-white md:text-5xl">
          <T keyName="about.title">Built for families traveling to Orlando</T>
        </h1>
        <p className="mt-6 text-lg leading-relaxed text-foreground-secondary">
          <T keyName="about.mission">
            We make it effortless for parents to enjoy Orlando without lugging gear across the country. From compact strollers approved for theme parks to beach essentials, our fleet is ready when you land.
          </T>
        </p>
      </div>

      <div className="mt-20 grid gap-6 md:grid-cols-2">
        {REASONS.map((r) => (
          <div key={r.key} className="glass-card flex gap-5 rounded-2xl border border-white/10 p-6">
            <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-xl bg-accent-blue/10">
              <r.icon className="h-6 w-6 text-accent-blue" />
            </div>
            <div>
              <h3 className="text-lg font-bold text-white">{r.title}</h3>
              <p className="mt-1 leading-relaxed text-foreground-secondary">{r.body}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-20 glass-card rounded-3xl border border-white/10 p-10 text-center">
        <h2 className="text-3xl font-bold text-white">
          <T keyName="about.coverage.title">We deliver across Orlando</T>
        </h2>
        <p className="mt-3 text-foreground-secondary">
          <T keyName="about.coverage.body">
            International Drive, Lake Buena Vista, Kissimmee, Disney resorts, Universal area, and all major hotels.
          </T>
        </p>
        <Link to={ROUTES.catalog} className="btn-primary mt-8 inline-flex items-center gap-2 rounded-lg px-8 py-3">
          <T keyName="about.cta">Start your reservation</T>
          <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    </Container>
  </div>
);
