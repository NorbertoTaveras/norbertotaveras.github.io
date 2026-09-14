import { HeaderResumeLink } from './HeaderResumeLink';
import { PageContainer } from './PageContainer';
import { SiteLogo } from './SiteLogo';

export function CompactHeader() {
  return (
    <header
      className="fixed inset-x-0 top-0 z-50 border-b border-white/[0.08] bg-background/60 backdrop-blur-xl transition-all duration-300"
      data-testid="compact-header"
    >
      <PageContainer className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-6">
        <SiteLogo />
        <HeaderResumeLink />
      </PageContainer>
    </header>
  );
}
