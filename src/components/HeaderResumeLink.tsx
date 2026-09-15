import { FileText } from 'lucide-react';
import { TrackedResumeLink } from './TrackedResumeLink';

export function HeaderResumeLink() {
  return (
    <TrackedResumeLink
      aria-label="Open resume PDF"
      className="group relative flex items-center justify-center gap-2 rounded-full border border-primary/20 bg-primary/10 px-4 py-1.5 text-sm font-medium text-primary transition-all hover:bg-primary/20"
      placement="header"
    >
      <FileText aria-hidden="true" className="size-4" />
      <span>Resume</span>
    </TrackedResumeLink>
  );
}
