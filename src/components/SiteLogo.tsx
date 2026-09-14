import { Link } from 'react-router-dom';

export function SiteLogo() {
  return (
    <Link
      aria-label="Norberto Taveras home"
      className="group flex w-fit items-center font-mono text-lg font-bold tracking-tighter text-foreground"
      to="/"
    >
      NT<span className="animate-[pulse_2s_cubic-bezier(0.4,0,0.6,1)_infinite] text-primary">_</span>
    </Link>
  );
}
