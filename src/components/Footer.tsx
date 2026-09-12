import { FileText, Mail } from 'lucide-react';
import type { ReactNode } from 'react';
import { site } from '../data/site';
import { PageContainer } from './PageContainer';

const BrandMark = ({ children }: { children: ReactNode }) => (
  <span aria-hidden="true" className="w-4 text-center font-mono text-[0.65rem] font-semibold">
    {children}
  </span>
);

const links = [
  { label: 'GitHub', href: site.github, icon: <BrandMark>GH</BrandMark> },
  { label: 'LinkedIn', href: site.linkedIn, icon: <BrandMark>in</BrandMark> },
  { label: 'Email', href: `mailto:${site.email}`, icon: <Mail aria-hidden="true" className="size-4" /> },
  { label: 'Resume', href: site.resume, icon: <FileText aria-hidden="true" className="size-4" /> },
];

export function Footer() {
  return (
    <footer className="flex flex-col items-center justify-center border-t border-white/[0.08] py-16 text-sm text-muted-foreground">
      <PageContainer className="mx-auto max-w-6xl px-6">
        <nav aria-label="Social links" className="mb-10 flex flex-wrap items-center justify-center gap-8">
          {links.map(({ label, href, icon }) => (
            <a
              className="flex items-center gap-2 transition-colors hover:text-primary"
              href={href}
              key={label}
              rel={href.startsWith('http') ? 'noreferrer' : undefined}
              target={href.startsWith('http') || href.endsWith('.pdf') ? '_blank' : undefined}
            >
              {icon}
              {label}
            </a>
          ))}
        </nav>
        <p className="text-center text-xs text-muted-foreground">
          © {new Date().getFullYear()} Norberto Taveras — Senior Android Engineer
        </p>
      </PageContainer>
    </footer>
  );
}
