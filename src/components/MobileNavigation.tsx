import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import type { RefObject } from 'react';
import { useCallback, useEffect, useRef } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { navigation } from '../data/site';

interface MobileNavigationProps {
  open: boolean;
  onClose: () => void;
  triggerRef: RefObject<HTMLButtonElement | null>;
}

const activeFor = (pathname: string, target: string) =>
  target === '/work' ? pathname === '/work' || pathname.startsWith('/work/') : pathname === target;

export function MobileNavigation({ open, onClose, triggerRef }: MobileNavigationProps) {
  const panelRef = useRef<HTMLDivElement>(null);
  const location = useLocation();
  const reduceMotion = useReducedMotion();
  const previousPath = useRef(location.pathname);
  const closeAndRestoreFocus = useCallback(() => {
    onClose();
    triggerRef.current?.focus();
  }, [onClose, triggerRef]);

  useEffect(() => {
    if (previousPath.current !== location.pathname) {
      previousPath.current = location.pathname;
      onClose();
    }
  }, [location.pathname, onClose]);

  useEffect(() => {
    if (!open) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    panelRef.current?.querySelector<HTMLAnchorElement>('a')?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        closeAndRestoreFocus();
      }

      if (event.key === 'Tab' && panelRef.current) {
        const focusable = Array.from(panelRef.current.querySelectorAll<HTMLElement>('a, button'));
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last?.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first?.focus();
        }
      }
    };

    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [closeAndRestoreFocus, open]);

  return (
    <AnimatePresence>
      {open ? (
        <motion.div
          aria-label="Close navigation menu"
          className="fixed inset-0 top-16 z-40 bg-black/60 backdrop-blur-sm md:hidden"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: reduceMotion ? 0 : 0.2 }}
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) closeAndRestoreFocus();
          }}
        >
          <motion.div
            aria-label="Mobile navigation"
            className="border-b border-white/[0.08] bg-background/95 px-6 pb-6 pt-3 backdrop-blur-xl"
            id="mobile-nav-panel"
            ref={panelRef}
            role="dialog"
            aria-modal="true"
            initial={reduceMotion ? false : { opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: -10 }}
            transition={{ duration: reduceMotion ? 0 : 0.24 }}
          >
            <nav aria-label="Mobile navigation links" className="mx-auto max-w-6xl">
              {navigation.map((item) => (
                <NavLink
                  className={() =>
                    `relative flex items-center rounded-lg px-4 py-3 text-sm font-medium transition-colors ${
                      activeFor(location.pathname, item.to)
                        ? 'bg-primary/10 text-primary before:absolute before:inset-y-2 before:left-0 before:w-1 before:bg-primary'
                        : 'text-muted-foreground hover:bg-white/5 hover:text-foreground'
                    }`
                  }
                  key={item.to}
                  onClick={closeAndRestoreFocus}
                  to={item.to}
                >
                  {item.label}
                </NavLink>
              ))}
            </nav>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
