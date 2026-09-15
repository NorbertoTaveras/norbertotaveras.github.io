import { useLayoutEffect } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { Outlet, useLocation } from 'react-router-dom';
import { CompactHeader } from '../components/CompactHeader';
import { Footer } from '../components/Footer';
import { Header } from '../components/Header';
import { SiteTracking } from '../components/SiteTracking';
import { headerVariantForPath } from '../data/site';

export function SiteLayout() {
  const location = useLocation();
  const reduceMotion = useReducedMotion();
  const headerVariant = headerVariantForPath(location.pathname);
  const mainTopPadding = location.pathname === '/' ? 'pt-28' : 'pt-32';

  useLayoutEffect(() => {
    window.scrollTo(0, 0);
  }, [location.pathname]);

  return (
    <div className="flex min-h-screen flex-col overflow-x-hidden bg-background font-sans text-foreground selection:bg-primary/30 selection:text-primary">
      <SiteTracking />
      <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-0 flex justify-center">
        <div className="-top-[400px] size-[800px] rounded-full bg-primary/5 opacity-50 blur-[120px]" />
      </div>
      {headerVariant === 'compact' ? <CompactHeader /> : <Header />}
      <div className="relative z-10 flex flex-grow flex-col">
        <motion.main
          animate={{ opacity: 1, filter: 'blur(0px)', y: 0 }}
          className={`mx-auto w-full max-w-6xl flex-grow px-6 pb-24 ${mainTopPadding}`}
          id="main-content"
          initial={reduceMotion ? false : { opacity: 0, filter: 'blur(4px)', y: 20 }}
          tabIndex={-1}
          transition={{ duration: reduceMotion ? 0 : 0.5, ease: 'easeOut' }}
        >
          <Outlet />
        </motion.main>
        <Footer />
      </div>
    </div>
  );
}
