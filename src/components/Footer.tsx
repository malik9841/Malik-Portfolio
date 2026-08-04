import { FileText, Layers, Sparkles } from 'lucide-react';

const links = [
  { id: 'writing', label: 'Technical Writing', icon: FileText },
  { id: 'skills', label: 'Skills', icon: Layers },
  { id: 'ai', label: 'AI Solutions', icon: Sparkles },
];

export function Footer() {
  const go = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });

  return (
    <footer className="border-t border-ink-200 bg-white">
      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
        <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
          <div className="flex items-center gap-2.5">
            <span className="grid h-9 w-9 place-items-center rounded-lg bg-brand-600 font-display text-base font-bold text-white">
              M
            </span>
            <div>
              <div className="text-sm font-semibold text-ink-900">Malik Basha Ziauddin</div>
              <div className="text-xs text-ink-500">Technical Writer · 10 years</div>
            </div>
          </div>

          <nav className="flex flex-wrap gap-x-5 gap-y-2">
            {links.map(({ id, label, icon: Icon }) => (
              <button
                key={id}
                onClick={() => go(id)}
                className="inline-flex items-center gap-1.5 text-sm font-medium text-ink-600 transition-colors hover:text-ink-900"
              >
                <Icon className="h-4 w-4" />
                {label}
              </button>
            ))}
          </nav>
        </div>

        <div className="mt-8 flex flex-col items-start justify-between gap-2 border-t border-ink-200 pt-6 text-xs text-ink-500 sm:flex-row sm:items-center">
          <p>&copy; {new Date().getFullYear()} Malik Basha Ziauddin. All rights reserved.</p>
          <p>Technical writing portfolio — documentation that ships.</p>
        </div>
      </div>
    </footer>
  );
}
