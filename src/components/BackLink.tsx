import { ChevronRight } from 'lucide-react';
import { Link } from 'react-router-dom';

export function BackLink({ to, children, className = 'mb-4' }: { to: string; children: string; className?: string }) {
  return (
    <Link className={`group flex w-fit items-center text-sm font-medium text-primary transition-colors hover:text-primary/80 ${className}`} to={to}>
      <ChevronRight aria-hidden="true" className="mr-1 size-4 rotate-180 transition-transform group-hover:-translate-x-1" />
      {children}
    </Link>
  );
}
