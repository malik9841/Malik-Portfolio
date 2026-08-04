import { Mail, Phone, Linkedin, Github, MapPin, ArrowUpRight } from 'lucide-react';
import { Reveal } from '@/components/Reveal';

const contactDetails = [
  { Icon: Mail, label: 'Email', value: 'malikbashaziauddin@gmail.com', href: 'mailto:malikbashaziauddin@gmail.com' },
  { Icon: Phone, label: 'Phone', value: '+91 98412 27969', href: 'tel:+919841227969' },
  { Icon: Linkedin, label: 'LinkedIn', value: 'Connect on LinkedIn', href: 'https://www.linkedin.com/in/malik-basha-ziauddin/' },
  { Icon: Github, label: 'GitHub', value: 'View GitHub profile', href: 'https://github.com/malik9841/Malik-Basha-Z' },
];

export function Contact() {
  return (
    <section id="contact" className="scroll-mt-20 py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <Reveal>
          <div className="overflow-hidden rounded-3xl border border-ink-200 bg-white shadow-card">
            <div className="grid lg:grid-cols-[1.1fr_0.9fr]">
              {/* Left: pitch */}
              <div className="relative bg-ink-950 p-8 text-ink-100 sm:p-12">
                <div className="pointer-events-none absolute inset-0 -z-0">
                  <div className="absolute -right-10 -top-10 h-60 w-60 rounded-full bg-brand-500/20 blur-3xl" />
                  <div className="absolute bottom-0 left-1/3 h-40 w-40 rounded-full bg-accent-500/10 blur-3xl" />
                </div>
                <div className="relative">
                  <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-ink-200">
                    <Mail className="h-3.5 w-3.5 text-brand-400" />
                    Let&rsquo;s talk
                  </div>
                  <h2 className="mt-5 font-display text-3xl font-semibold leading-tight tracking-tighter2 text-white sm:text-4xl text-balance">
                    Hiring a technical writer who can also drive AI adoption?
                  </h2>
                  <p className="mt-4 max-w-md text-pretty text-base leading-relaxed text-ink-300">
                    I&rsquo;m looking for technical writing roles where I can combine a decade of
                    documentation experience with AI tooling to ship better docs, faster. If your
                    team needs a writer who understands both content and automation, I&rsquo;d love
                    to hear from you.
                  </p>

                  <div className="mt-8 flex items-center gap-2 text-sm text-ink-400">
                    <MapPin className="h-4 w-4" />
                    Available remotely · India
                  </div>
                </div>
              </div>

              {/* Right: contact details */}
              <div className="p-8 sm:p-12">
                <h3 className="font-display text-lg font-semibold tracking-tightish text-ink-950">
                  Reach me directly
                </h3>
                <ul className="mt-6 space-y-3">
                  {contactDetails.map(({ Icon, label, value, href }) => (
                    <li key={label}>
                      <a
                        href={href}
                        target={href.startsWith('http') ? '_blank' : undefined}
                        rel={href.startsWith('http') ? 'noopener noreferrer' : undefined}
                        className="group flex items-center gap-4 rounded-xl border border-ink-200 bg-ink-50/60 p-4 transition-all hover:border-ink-300 hover:bg-white hover:shadow-soft"
                      >
                        <span className="grid h-10 w-10 shrink-0 place-items-center rounded-lg bg-ink-900 text-white transition-colors group-hover:bg-brand-600">
                          <Icon className="h-5 w-5" />
                        </span>
                        <span className="flex-1">
                          <span className="block text-xs font-medium uppercase tracking-wider text-ink-500">
                            {label}
                          </span>
                          <span className="block text-sm font-semibold text-ink-900">{value}</span>
                        </span>
                        <ArrowUpRight className="h-4 w-4 text-ink-300 transition-all group-hover:translate-x-0.5 group-hover:text-ink-700" />
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
