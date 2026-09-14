import { ArrowLeft } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import { AnimatedPage } from '../components/AnimatedPage';
import { DetailBackLink } from '../components/DetailBackLink';
import { PageContainer } from '../components/PageContainer';
import { PageMeta } from '../components/PageMeta';

export function NotFoundPage() {
  const { pathname } = useLocation();
  return (
    <AnimatedPage>
      <PageMeta
        description="The requested page could not be found."
        path={pathname}
        title="Page Not Found | Norberto Taveras"
      />
      <PageContainer className="grid min-h-[70svh] place-items-center py-24 text-center">
        <div>
          <DetailBackLink />
          <p className="eyebrow mb-6">Error 404</p>
          <h1 className="mb-5 text-5xl font-semibold tracking-[-0.055em] text-white sm:text-6xl">Page not found.</h1>
          <p className="mx-auto mb-9 max-w-lg text-lg leading-8 text-muted-foreground">
            The page you requested doesn&apos;t exist or may have moved.
          </p>
          <Link className="button-primary" to="/"><ArrowLeft aria-hidden="true" className="size-4" />Back Home</Link>
        </div>
      </PageContainer>
    </AnimatedPage>
  );
}
