import type { AnchorHTMLAttributes, MouseEvent } from 'react';
import { site } from '../data/site';
import { trackResumeDownload, type ResumePlacement } from '../lib/analytics';

interface TrackedResumeLinkProps extends Omit<AnchorHTMLAttributes<HTMLAnchorElement>, 'href'> {
  placement: ResumePlacement;
}

export function TrackedResumeLink({ children, onClick, placement, ...props }: TrackedResumeLinkProps) {
  const handleClick = (event: MouseEvent<HTMLAnchorElement>) => {
    onClick?.(event);
    if (!event.defaultPrevented) {
      trackResumeDownload(placement, event.currentTarget.textContent?.trim() || 'Resume');
    }
  };

  return (
    <a
      {...props}
      data-resume-placement={placement}
      href={site.resume}
      onClick={handleClick}
    >
      {children}
    </a>
  );
}
