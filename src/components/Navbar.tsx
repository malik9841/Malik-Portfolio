import { useEffect, useState } from 'react';
import { Menu, X, FileText, Sparkles } from 'lucide-react';

type NavItem = {
  id: string;
  label: string;
  icon: typeof FileText;
};

const navItems: NavItem[] = [
  { id: 'writing', label: 'Technical Writing', icon: FileText },
  { id: 'skills', label: 'Skills', icon: FileText },
  { id: 'ai', label: 'AI Solutions', icon: Sparkles },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState('writing');
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const sections = navItems
      .map((n) => document.getElementById(n.id))
      .filter((el): el is HTMLElement => el !== null);

    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { rootMargin: '-45% 0px -50% 0px' },
    );
    sections.forEach((s) => obs.observe(s));
    return () => obs.disconnect();
  }, []);

  const handleClick = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    setMobileOpen(false);
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'border-b border-ink-200/70 bg-ink-50/85 backdrop-blur-xl'
          : 'border-b border-transparent bg-transparent'
      }`}
    >
      <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="group flex items-center gap-2.5"
          aria-label="Malik Basha Ziauddin — home"
        >
          <span className="grid h-9 w-9 place-items-center rounded-lg bg-brand-600 font-display text-base font-bold text-white shadow-soft transition-transform group-hover:scale-105">
            M
          </span>
          <span className="hidden text-sm font-semibold tracking-tightish text-ink-900 sm:block">
            Malik Basha Ziauddin
          </span>
        </button>

        <div className="hidden items-center gap-1 rounded-full border border-ink-200 bg-white/70 p-1 shadow-soft md:flex">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = active === item.id;
            return (
              <button
                key={item.id}
                onClick={() => handleClick(item.id)}
                className={`relative flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-sm font-medium transition-colors ${
                  isActive ? 'text-white' : 'text-ink-600 hover:text-ink-900'
                }`}
              >
                {isActive && (
                  <span className="absolute inset-0 rounded-full bg-ink-900 shadow-soft" />
                )}
                <Icon className="relative h-4 w-4" />
                <span className="relative">{item.label}</span>
              </button>
            );
          })}
        </div>

        <div className="hidden md:block">
          <button
            onClick={() => handleClick('contact')}
            className="rounded-full bg-brand-600 px-4 py-2 text-sm font-semibold text-white shadow-soft transition-all hover:bg-brand-700 hover:shadow-card"
          >
            Get in touch
          </button>
        </div>

        <button
          className="grid h-10 w-10 place-items-center rounded-lg border border-ink-200 bg-white text-ink-700 md:hidden"
          onClick={() => setMobileOpen((v) => !v)}
          aria-label="Toggle menu"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </nav>

      {mobileOpen && (
        <div className="border-t border-ink-200 bg-white px-4 py-3 md:hidden">
          {navItems.map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.id}
                onClick={() => handleClick(item.id)}
                className={`flex w-full items-center gap-3 rounded-lg px-3 py-3 text-sm font-medium ${
                  active === item.id
                    ? 'bg-brand-50 text-brand-700'
                    : 'text-ink-700 hover:bg-ink-50'
                }`}
              >
                <Icon className="h-4 w-4" />
                {item.label}
              </button>
            );
          })}
          <button
            onClick={() => handleClick('contact')}
            className="mt-2 w-full rounded-lg bg-brand-600 px-3 py-3 text-sm font-semibold text-white"
          >
            Get in touch
          </button>
        </div>
      )}
    </header>
  );
}
