import { ArrowDown, Mail, Linkedin, Github } from 'lucide-react';
import { trackRecord } from '@/data/portfolio';

const socials = [
  { Icon: Mail, href: 'mailto:malikbashaziauddin@gmail.com', label: 'Email' },
  { Icon: Linkedin, href: 'https://www.linkedin.com/in/malik-basha-ziauddin/', label: 'LinkedIn' },
  { Icon: Github, href: 'https://github.com/malik9841/Malik-Basha-Z', label: 'GitHub' },
];

export function Hero() {
  return (
    <section className="relative overflow-hidden pt-32 pb-20 sm:pt-40 sm:pb-28">
      {/* Background */}
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-gradient-to-b from-white via-ink-50 to-ink-50" />
        <div className="absolute -top-40 left-1/2 h-[34rem] w-[34rem] -translate-x-1/2 rounded-full bg-brand-200/40 blur-3xl" />
        <div className="absolute right-0 top-24 h-72 w-72 rounded-full bg-accent-200/30 blur-3xl" />
        <div
          className="absolute inset-0 opacity-[0.4]"
          style={{
            backgroundImage:
              'radial-gradient(circle at 1px 1px, rgba(19,22,31,0.06) 1px, transparent 0)',
            backgroundSize: '28px 28px',
          }}
        />
      </div>

      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="animate-fade-up">
          <div className="inline-flex items-center gap-2 rounded-full border border-ink-200 bg-white px-3 py-1.5 text-xs font-semibold uppercase tracking-wider text-ink-600 shadow-soft">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-brand-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-brand-500" />
            </span>
            10 years · Open to technical writing roles
          </div>
        </div>

        <h1 className="mt-6 max-w-4xl animate-fade-up font-display text-4xl font-semibold leading-[1.05] tracking-tighter2 text-ink-950 sm:text-6xl text-balance" style={{ animationDelay: '60ms' }}>
          I make complex products
          <span className="relative whitespace-nowrap">
            {' '}
            <span className="relative z-10 text-brand-600">easy to use</span>
            <svg
              className="absolute -bottom-1 left-0 z-0 w-full"
              viewBox="0 0 300 14"
              fill="none"
              preserveAspectRatio="none"
              aria-hidden
            >
              <path
                d="M2 9 C 80 2, 220 2, 298 7"
                stroke="#fbbf24"
                strokeWidth="4"
                strokeLinecap="round"
              />
            </svg>
          </span>
          .
          <br />
          Ten years of making them easy to understand.
        </h1>

        <p className="mt-6 max-w-2xl animate-fade-up text-pretty text-lg leading-relaxed text-ink-600" style={{ animationDelay: '120ms' }}>
          I&rsquo;m Malik Basha Ziauddin — a technical writer with a decade of experience
          across banking, healthcare, networking, and SaaS. I write API references, online help,
          user guides, and structured DITA content that turns engineering complexity into
          documentation people can actually follow.
        </p>

        <div className="mt-8 flex animate-fade-up flex-wrap items-center gap-3" style={{ animationDelay: '180ms' }}>
          <a
            href="#ai"
            className="group inline-flex items-center gap-2 rounded-full bg-ink-900 px-5 py-3 text-sm font-semibold text-white shadow-soft transition-all hover:bg-ink-950 hover:shadow-card"
          >
            See how I use AI in documentation
            <ArrowDown className="h-4 w-4 transition-transform group-hover:translate-y-0.5" />
          </a>
          <a
            href="#writing"
            className="inline-flex items-center gap-2 rounded-full border border-ink-300 bg-white px-5 py-3 text-sm font-semibold text-ink-800 transition-all hover:border-ink-400 hover:shadow-soft"
          >
            Explore my work samples
          </a>
        </div>

        <div className="mt-6 flex animate-fade-up items-center gap-1" style={{ animationDelay: '220ms' }}>
          {socials.map(({ Icon, href, label }) => (
            <a
              key={label}
              href={href}
              target={href.startsWith('http') ? '_blank' : undefined}
              rel={href.startsWith('http') ? 'noopener noreferrer' : undefined}
              aria-label={label}
              className="grid h-10 w-10 place-items-center rounded-full border border-ink-200 bg-white text-ink-600 transition-all hover:border-ink-300 hover:text-ink-900 hover:shadow-soft"
            >
              <Icon className="h-4 w-4" />
            </a>
          ))}
        </div>

        {/* Track record */}
        <div className="mt-16 grid animate-fade-up grid-cols-2 gap-px overflow-hidden rounded-2xl border border-ink-200 bg-ink-200 sm:grid-cols-4" style={{ animationDelay: '280ms' }}>
          {trackRecord.map((stat) => (
            <div key={stat.label} className="bg-white px-5 py-6 text-center sm:text-left">
              <div className="font-display text-3xl font-semibold tracking-tighter2 text-ink-950">
                {stat.value}
              </div>
              <div className="mt-1 text-xs font-medium uppercase tracking-wider text-ink-500">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
