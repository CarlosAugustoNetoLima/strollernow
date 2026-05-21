import { ChevronDown } from 'lucide-react';
import type { ReactNode } from 'react';

interface AccordionItemProps {
  title: ReactNode;
  children: ReactNode;
  defaultOpen?: boolean;
}

export const AccordionItem = ({ title, children, defaultOpen = false }: AccordionItemProps) => (
  <details
    open={defaultOpen}
    className="group glass-card overflow-hidden rounded-2xl border border-white/10 transition-all open:bg-background-elevated/60"
  >
    <summary className="flex cursor-pointer items-center justify-between gap-4 px-6 py-5 text-left text-white marker:hidden [&::-webkit-details-marker]:hidden">
      <span className="text-base font-medium">{title}</span>
      <ChevronDown className="h-5 w-5 flex-shrink-0 text-foreground-muted transition-transform duration-200 group-open:rotate-180" />
    </summary>
    <div className="px-6 pb-6 pt-0 text-sm leading-relaxed text-foreground-secondary">{children}</div>
  </details>
);

interface AccordionProps {
  children: ReactNode;
  className?: string;
}

export const Accordion = ({ children, className = '' }: AccordionProps) => (
  <div className={`flex flex-col gap-3 ${className}`}>{children}</div>
);
