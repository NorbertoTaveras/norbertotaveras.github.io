import { Menu, X } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { useCallback, useRef, useState } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { navigation } from '../data/site';
import { HeaderResumeLink } from './HeaderResumeLink';
import { MobileNavigation } from './MobileNavigation';
import { PageContainer } from './PageContainer';
import { SiteLogo } from './SiteLogo';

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
          <SiteLogo />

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
            <HeaderResumeLink />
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
