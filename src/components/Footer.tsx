import { FileText, Mail } from 'lucide-react';
import { site } from '../data/site';
import { PageContainer } from './PageContainer';
import { GitHubIcon, LinkedInIcon } from './SocialIcons';
import { TrackedResumeLink } from './TrackedResumeLink';

const links = [
  { label: 'GitHub', href: site.github, icon: <GitHubIcon aria-hidden="true" className="size-4" /> },
  { label: 'LinkedIn', href: site.linkedIn, icon: <LinkedInIcon aria-hidden="true" className="size-4" /> },
  { label: 'Email', href: `mailto:${site.email}`, icon: <Mail aria-hidden="true" className="size-4" /> },
  { label: 'Resume', href: site.resume, icon: <FileText aria-hidden="true" className="size-4" />, resume: true },
];

export function Footer() {
  return (
    <footer className="flex flex-col items-center justify-center border-t border-white/[0.08] py-16 text-sm text-muted-foreground">
      <PageContainer className="mx-auto max-w-6xl px-6">
        <nav aria-label="Social links" className="mb-10 flex flex-wrap items-center justify-center gap-8">
          {links.map(({ label, href, icon, resume }) => (
            resume ? (
              <TrackedResumeLink className="flex items-center gap-2 transition-colors hover:text-primary" key={label} placement="footer">
                {icon}
                {label}
              </TrackedResumeLink>
            ) : (
              <a className="flex items-center gap-2 transition-colors hover:text-primary" href={href} key={label}>
                {icon}
                {label}
              </a>
            )
          ))}
        </nav>
        <p className="text-center text-xs text-muted-foreground">
          © {new Date().getFullYear()} Norberto Taveras — Senior Android Engineer
        </p>
      </PageContainer>
    </footer>
  );
}
