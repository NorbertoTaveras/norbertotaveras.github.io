import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

interface SectionHeadingProps {
  title: string;
  cta?: string;
  to?: string;
  eyebrow?: string;
}

export function SectionHeading({ title, cta, to, eyebrow }: SectionHeadingProps) {
  return (
    <div className="mb-8 flex flex-col justify-between gap-4 border-b border-white/[0.08] pb-4 sm:flex-row sm:items-end">
      <div>
        {eyebrow ? <p className="eyebrow mb-3">{eyebrow}</p> : null}
        <h2 className="text-2xl font-semibold tracking-tight">{title}</h2>
      </div>
      {cta && to ? (
        <Link className="group flex items-center text-sm font-medium text-primary transition-colors hover:text-primary/80" to={to}>
          {cta}
          <ArrowRight aria-hidden="true" className="ml-1 size-4 transition-transform group-hover:translate-x-1" />
        </Link>
      ) : null}
    </div>
  );
}
