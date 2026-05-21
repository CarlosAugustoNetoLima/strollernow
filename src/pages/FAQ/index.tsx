import { T } from '@tolgee/react';
import { Container } from '@/components/layout/Container';
import { Accordion, AccordionItem } from '@/components/ui/Accordion';
import { FAQ_ITEMS, FAQ_CATEGORIES } from './items';

export const FAQPage = () => (
  <div className="min-h-screen bg-background pb-20">
    <Container className="pt-12">
      <div className="mx-auto max-w-2xl text-center">
        <span className="text-xs font-semibold uppercase tracking-wider text-accent-blue">
          <T keyName="faq.eyebrow">FAQ</T>
        </span>
        <h1 className="mt-2 text-4xl font-bold text-white md:text-5xl">
          <T keyName="faq.title">Frequently asked questions</T>
        </h1>
        <p className="mt-4 text-foreground-secondary">
          <T keyName="faq.subtitle">
            Everything you need to know about renting baby gear with Stroller Now.
          </T>
        </p>
      </div>

      <div className="mx-auto mt-12 max-w-3xl space-y-10">
        {FAQ_CATEGORIES.map((cat) => {
          const items = FAQ_ITEMS.filter((i) => i.category === cat.id);
          if (items.length === 0) return null;
          return (
            <section key={cat.id}>
              <h2 className="mb-4 text-xl font-semibold text-white">{cat.title}</h2>
              <Accordion>
                {items.map((item) => (
                  <AccordionItem key={item.id} title={item.question}>
                    {item.answer}
                  </AccordionItem>
                ))}
              </Accordion>
            </section>
          );
        })}
      </div>
    </Container>
  </div>
);
