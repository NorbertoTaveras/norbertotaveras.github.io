import { FileText, Menu, X } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { useCallback, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { navigation, site } from '../data/site';
import { MobileNavigation } from './MobileNavigation';
import { PageContainer } from './PageContainer';

const activeFor = (pathname: string, target: string) =>
  target === '/work' ? pathname === '/work' || pathname.startsWith('/work/') : pathname === target;

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const location = useLocation();
  const reduceMotion = useReducedMotion();
  const closeMenu = useCallback(() => setMenuOpen(false), []);

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-50 border-b border-white/[0.08] bg-background/60 backdrop-blur-xl transition-all duration-300">
        <PageContainer className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-6">
          <Link aria-label="Norberto Taveras home" className="group flex items-center font-mono text-lg font-bold tracking-tighter text-foreground" to="/">
            NT<span className="animate-[pulse_2s_cubic-bezier(0.4,0,0.6,1)_infinite] text-primary">_</span>
          </Link>

          <nav aria-label="Primary navigation" className="hidden items-center gap-1 rounded-full border border-white/[0.05] bg-white/[0.03] p-1 md:flex">
            {navigation.map((item) => {
              const active = activeFor(location.pathname, item.to);
              return (
                <NavLink
                  aria-current={active ? 'page' : undefined}
                  className={`relative rounded-full px-4 py-1.5 text-sm font-medium transition-colors ${active ? 'text-foreground' : 'text-muted-foreground hover:text-foreground'}`}
                  key={item.to}
                  to={item.to}
                >
                  {active ? (
                    <motion.div
                      className="absolute inset-0 rounded-full bg-white/[0.08]"
                      layoutId="active-navigation"
                      transition={reduceMotion ? { duration: 0 } : undefined}
                    />
                  ) : null}
                  <span className="relative z-10">{item.label}</span>
                </NavLink>
              );
            })}
          </nav>

          <div className="flex items-center gap-4">
            <a
              aria-label="Open resume PDF"
              className="group relative flex items-center justify-center gap-2 rounded-full border border-primary/20 bg-primary/10 px-4 py-1.5 text-sm font-medium text-primary transition-all hover:bg-primary/20"
              href={site.resume}
            >
              <FileText aria-hidden="true" className="size-4" />
              <span>Resume</span>
            </a>
            <button
              aria-controls="mobile-nav-panel"
              aria-expanded={menuOpen}
              aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="-mr-1 p-1 text-muted-foreground transition-colors hover:text-foreground md:hidden"
              onClick={() => setMenuOpen((value) => !value)}
              ref={triggerRef}
              type="button"
            >
              {menuOpen ? <X aria-hidden="true" className="size-6" /> : <Menu aria-hidden="true" className="size-6" />}
            </button>
          </div>
        </PageContainer>
      </header>
      <MobileNavigation onClose={closeMenu} open={menuOpen} triggerRef={triggerRef} />
    </>
  );
}
