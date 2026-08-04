import type { LucideIcon } from 'lucide-react';

type SectionHeadingProps = {
  eyebrow: string;
  icon?: LucideIcon;
  title: string;
  description?: string;
  align?: 'left' | 'center';
};

export function SectionHeading({
  eyebrow,
  icon: Icon,
  title,
  description,
  align = 'left',
}: SectionHeadingProps) {
  return (
    <div className={align === 'center' ? 'text-center mx-auto max-w-2xl' : 'max-w-2xl'}>
      <div
        className={`inline-flex items-center gap-2 rounded-full border border-ink-200 bg-white px-3 py-1 text-xs font-semibold uppercase tracking-wider text-ink-600 ${
          align === 'center' ? 'mx-auto' : ''
        }`}
      >
        {Icon && <Icon className="h-3.5 w-3.5 text-brand-600" />}
        {eyebrow}
      </div>
      <h2 className="mt-4 font-display text-3xl font-semibold tracking-tighter2 text-ink-950 sm:text-4xl text-balance">
        {title}
      </h2>
      {description && (
        <p className="mt-4 text-pretty text-base leading-relaxed text-ink-600 sm:text-lg">
          {description}
        </p>
      )}
    </div>
  );
}
