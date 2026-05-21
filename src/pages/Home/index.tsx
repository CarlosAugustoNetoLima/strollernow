import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { Award, CalendarX, Globe2, MapPin, Plane, ShieldCheck, Sparkles, Truck } from 'lucide-react';
import { T, useTranslate } from '@tolgee/react';
import { Container } from '@/components/layout/Container';
import { HeroReservationCard } from '@/components/product/HeroReservationCard';
import { TestimonialsSection } from '@/components/home/TestimonialsSection';
import { ROUTES } from '@/config/routes';

export const HomePage = () => {
  const { t } = useTranslate();

  return (
    <div className="relative min-h-screen overflow-hidden bg-background selection:bg-accent-blue/30 selection:text-white">
      {/* Background ambient glow */}
      <div className="pointer-events-none absolute inset-0 z-0 overflow-hidden">
        <div className="absolute -right-[10%] -top-[20%] h-[70vw] w-[70vw] rounded-full bg-accent-blue/15 blur-[120px]" />
        <div className="absolute -left-[10%] top-[40%] h-[50vw] w-[50vw] rounded-full bg-indigo-500/10 blur-[120px]" />
      </div>

      {/* Fixed stroller layer — anchored to viewport, covered by next sections (which have higher z + opaque bg) */}
      <div className="pointer-events-none fixed inset-x-0 top-0 z-10 hidden h-screen lg:block">
        <Container className="flex h-full items-center justify-end pt-20">
          <div className="relative flex h-[560px] w-1/2 items-center justify-center">
            {/* Glow orb */}
            <div
              aria-hidden
              className="absolute right-0 h-[600px] w-[600px] rounded-full bg-accent-blue/30 blur-[110px]"
            />

            {/* Stroller image */}
            <img
              src="/images/tech_stroller_hero.png"
              alt={t('home.hero.image.alt', 'Premium Stroller')}
              loading="eager"
              decoding="async"
              className="pointer-events-auto absolute right-0 z-10 w-[120%] max-w-[900px] -scale-x-100 object-contain drop-shadow-[0_40px_80px_rgba(0,0,0,0.7)]"
            />

            {/* Badges */}
            <HeroBadge
              icon={MapPin}
              title={<T keyName="home.hero.label.delivery.title">Hotel Delivery</T>}
              value={<T keyName="home.hero.label.delivery.value">Free across Orlando</T>}
              className="right-[2%] top-[10%]"
            />
            <HeroBadge
              icon={ShieldCheck}
              title={<T keyName="home.hero.label.clean.title">Sanitized & Ready</T>}
              value={<T keyName="home.hero.label.clean.value">Hospital-grade UVC</T>}
              className="bottom-[10%] left-[35%]"
              delay="2s"
            />
          </div>
        </Container>
      </div>

      {/* Hero — card scrolls; stroller is rendered fixed above */}
      <section className="relative z-20 py-20">
        <Container className="w-full">
          <div className="flex min-h-[560px] items-center justify-center lg:grid lg:grid-cols-2 lg:gap-10">
            {/* Left: Reservation card — vertically + horizontally centered */}
            <div className="relative z-30 flex w-full animate-fade-in justify-center">
              <div className="w-full max-w-xl">
                <HeroReservationCard />
              </div>
            </div>

            {/* Right: placeholder to reserve grid space for the fixed stroller */}
            <div aria-hidden className="hidden h-[560px] lg:block" />
          </div>
        </Container>
      </section>

      {/* Social proof stats — glass effect lets the fixed stroller show through */}
      <section className="relative z-30 border-y border-border-subtle bg-background/60 shadow-lg shadow-black/20 backdrop-blur-xl">
        <Container className="py-10">
          <div className="mx-auto grid max-w-3xl grid-cols-3 gap-4 md:gap-10">
            <Stat value="1,200+" label={<T keyName="home.stat.families">Families served</T>} />
            <Stat value="4.9★" label={<T keyName="home.stat.rating">Google rating</T>} />
            <Stat value="100%" label={<T keyName="home.stat.sanitized">Sanitized fleet</T>} />
          </div>
        </Container>
      </section>

      {/* Why families choose Stroller Now */}
      <section className="relative z-30 border-t border-white/5 bg-background-secondary py-24 md:py-32">
        <Container>
          <div className="mx-auto mb-14 flex max-w-3xl flex-col items-center gap-4 text-center md:mb-20">
            <div className="mb-2 h-1 w-12 rounded-full bg-accent-blue shadow-[0_0_10px_rgba(19,109,235,0.8)]" />
            <h2 className="text-3xl font-bold tracking-tight text-white md:text-5xl">
              <T keyName="home.benefits.title">Why families choose Stroller Now</T>
            </h2>
            <p className="text-base text-foreground-secondary md:text-lg">
              <T keyName="home.benefits.subtitle">
                Skip the hassle of bringing gear from home. We deliver clean, premium equipment to your hotel so your trip starts the moment you land.
              </T>
            </p>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
            <BenefitCard
              icon={Truck}
              title={<T keyName="home.benefits.delivery.title">Free hotel delivery</T>}
              body={
                <T keyName="home.benefits.delivery.body">
                  We bring everything to your Orlando hotel, Airbnb or resort — free across the metro area.
                </T>
              }
              className="sm:col-span-1 lg:col-span-1 lg:row-span-1"
            />
            <BenefitCard
              icon={Sparkles}
              title={<T keyName="home.benefits.clean.title">Hospital-grade sanitization</T>}
              body={
                <>
                  <T keyName="home.benefits.clean.body.extended.intro">
                    Every item undergoes a rigorous 3-step cleaning process between rentals to ensure your baby's absolute safety:
                  </T>
                  <ul className="mt-3 space-y-1.5 list-disc pl-4 marker:text-accent-blue/50">
                    <li><T keyName="home.benefits.clean.body.extended.step1">Detailed structural inspection</T></li>
                    <li><T keyName="home.benefits.clean.body.extended.step2">Deep cleaning with baby-safe, organic products</T></li>
                    <li><T keyName="home.benefits.clean.body.extended.step3">Hospital-grade UVC sterilization</T></li>
                  </ul>
                  <p className="mt-3">
                    <T keyName="home.benefits.clean.body.extended.outro">Enjoy total peace of mind knowing your gear is immaculate and ready to use the moment you arrive.</T>
                  </p>
                </>
              }
              className="sm:col-span-1 lg:col-span-1 lg:row-span-2"
            />
            <BenefitCard
              icon={CalendarX}
              title={<T keyName="home.benefits.cancel.title.extended">Unmatched flexibility</T>}
              body={
                <>
                  <p><T keyName="home.benefits.cancel.body.extended.p1">We know traveling with family means plans can change at the last minute. That's why we offer the most flexible cancellation policy in Orlando.</T></p>
                  <p className="mt-3"><T keyName="home.benefits.cancel.body.extended.p2">You can cancel or modify your reservation up to 48 hours before your scheduled pickup completely free of charge. No hidden fees, no complicated forms, and no questions asked. Your peace of mind is our priority.</T></p>
                </>
              }
              className="sm:col-span-2 lg:col-span-1 lg:row-span-2"
            />
            <BenefitCard
              icon={Award}
              title={<T keyName="home.benefits.brands.title">Premium brands only</T>}
              body={
                <T keyName="home.benefits.brands.body">
                  Top names like Zoe, Baby Jogger and BOB — meticulously maintained to factory standards.
                </T>
              }
              className="sm:col-span-1 lg:col-span-1 lg:row-span-1"
            />
            <BenefitCard
              icon={Globe2}
              title={<T keyName="home.benefits.lang.title.extended">Premium Multilingual Support</T>}
              body={
                <>
                  <p>
                    <T keyName="home.benefits.lang.body.extended.p1.start">Seamless communication makes for a seamless vacation. Our dedicated concierge team is fluent in</T>{' '}
                    <strong className="text-white font-medium"><T keyName="lang.en">English</T></strong>,{' '}
                    <strong className="text-white font-medium"><T keyName="lang.pt">Portuguese</T></strong>, <T keyName="common.and">and</T>{' '}
                    <strong className="text-white font-medium"><T keyName="lang.es">Spanish</T></strong>.
                  </p>
                  <p className="mt-2">
                    <T keyName="home.benefits.lang.body.extended.p2">Whether you prefer to connect via WhatsApp, live chat, or a quick phone call, we are always ready to assist you in your native language—from choosing the perfect stroller to answering questions during your trip.</T>
                  </p>
                </>
              }
              className="sm:col-span-1 lg:col-span-2 lg:row-span-1"
            />
            <BenefitCard
              icon={Plane}
              title={<T keyName="home.benefits.light.title">Travel light</T>}
              body={
                <T keyName="home.benefits.light.body">
                  Leave the strollers and car seats at home. Smaller luggage, lower fees, less stress at the airport.
                </T>
              }
              className="sm:col-span-2 lg:col-span-1 lg:row-span-1"
            />
          </div>
        </Container>
      </section>

      <div className="relative z-30 bg-background">
        <TestimonialsSection />
      </div>

      {/* Final CTA */}
      <section className="relative z-30 border-t border-white/5 bg-background py-24 md:py-32">
        <div
          aria-hidden
          className="pointer-events-none absolute left-1/2 top-1/2 h-[400px] w-[800px] -translate-x-1/2 -translate-y-1/2 rounded-[100%] bg-accent-blue/20 blur-[150px]"
        />
        <Container className="relative z-10 text-center">
          <h2 className="mb-6 text-4xl font-bold text-white md:text-6xl">
            <T keyName="home.finalCta.title">Ready for an easier trip?</T>
          </h2>
          <p className="mx-auto mb-10 max-w-2xl text-base text-blue-100/70 md:text-xl">
            <T keyName="home.finalCta.subtitle">
              Pick your travel dates and book your gear in minutes. We'll have everything sanitized and waiting at your hotel.
            </T>
          </p>
          <Link
            to={ROUTES.catalog}
            className="btn-primary inline-flex items-center justify-center gap-2 rounded-full border border-white/20 px-8 py-3.5 text-base font-medium shadow-[0_0_40px_rgba(19,109,235,0.5)] transition-all duration-200 md:px-10 md:py-4 md:text-lg"
          >
            <T keyName="home.finalCta.button">Book your gear</T>
          </Link>
        </Container>
      </section>
    </div>
  );
};

interface HeroBadgeProps {
  icon: typeof MapPin;
  title: ReactNode;
  value: ReactNode;
  className?: string;
  delay?: string;
}

const HeroBadge = ({ icon: Icon, title, value, className = '', delay }: HeroBadgeProps) => (
  <div
    className={`animate-hero-float pointer-events-auto absolute z-30 flex items-center gap-3 rounded-2xl border border-white/10 bg-background/60 p-3 shadow-2xl shadow-black/20 backdrop-blur-md ${className}`}
    style={delay ? { animationDelay: delay } : undefined}
  >
    <div className="flex h-10 w-10 items-center justify-center rounded-full bg-accent-blue/20">
      <Icon className="h-5 w-5 text-accent-blue" />
    </div>
    <div>
      <div className="text-xs font-medium text-foreground-muted">{title}</div>
      <div className="text-sm font-bold text-white">{value}</div>
    </div>
  </div>
);

interface StatProps {
  value: string;
  label: ReactNode;
}

const Stat = ({ value, label }: StatProps) => (
  <div className="text-center">
    <div className="text-2xl font-bold tracking-tight text-white md:text-3xl">{value}</div>
    <div className="mt-1 text-[11px] uppercase tracking-wider text-foreground-muted md:text-xs">
      {label}
    </div>
  </div>
);

interface BenefitCardProps {
  icon: typeof Truck;
  title: ReactNode;
  body: ReactNode;
  className?: string;
}

const BenefitCard = ({ icon: Icon, title, body, className = '' }: BenefitCardProps) => (
  <div className={`group glass-card relative overflow-hidden rounded-2xl p-6 transition-all duration-300 hover:border-accent-blue/30 md:p-7 flex flex-col justify-start ${className}`}>
    <div className="relative z-10 flex h-full flex-col">
      <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl border border-white/10 bg-gradient-to-br from-accent-blue/25 to-indigo-500/20 transition-transform group-hover:scale-110">
        <Icon className="h-5 w-5 text-accent-blue" />
      </div>
      <h3 className="mb-2 text-base font-bold text-white md:text-lg">{title}</h3>
      <div className="text-sm leading-relaxed text-foreground-muted">{body}</div>
    </div>
  </div>
);
