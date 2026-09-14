import { FileText } from 'lucide-react';
import { site } from '../data/site';

export function HeaderResumeLink() {
  return (
    <a
      aria-label="Open resume PDF"
      className="group relative flex items-center justify-center gap-2 rounded-full border border-primary/20 bg-primary/10 px-4 py-1.5 text-sm font-medium text-primary transition-all hover:bg-primary/20"
      href={site.resume}
    >
      <FileText aria-hidden="true" className="size-4" />
      <span>Resume</span>
    </a>
  );
}
