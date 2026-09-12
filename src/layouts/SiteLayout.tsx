import { Outlet, useLocation } from 'react-router-dom';
import { useLayoutEffect } from 'react';
import { Footer } from '../components/Footer';
import { Header } from '../components/Header';

export function SiteLayout() {
  const { pathname } = useLocation();

  useLayoutEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground">
      <Header />
      <main className="mx-auto w-full max-w-6xl flex-grow px-6 pb-24 pt-32" id="main-content" tabIndex={-1}>
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}
