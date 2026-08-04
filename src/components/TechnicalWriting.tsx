import { ExternalLink, FileText, Wrench, Target } from 'lucide-react';
import { techWritingSamples } from '@/data/portfolio';
import { SectionHeading } from '@/components/SectionHeading';
import { Reveal } from '@/components/Reveal';

export function TechnicalWriting() {
  return (
    <section id="writing" className="scroll-mt-20 py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <Reveal>
          <SectionHeading
            eyebrow="Technical Writing"
            icon={FileText}
            title="Documentation that ships, across eight domains"
            description="A decade of API references, online help, hardware guides, and structured-authoring work for teams in banking, healthcare, networking, and SaaS. Each sample below shows the role I played and the outcome it produced — not just the link."
          />
        </Reveal>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {techWritingSamples.map((sample, i) => (
            <Reveal key={sample.title} delay={(i % 3) * 80}>
              <article className="group flex h-full flex-col rounded-2xl border border-ink-200 bg-white p-5 shadow-soft transition-all hover:-translate-y-1 hover:border-ink-300 hover:shadow-card">
                <div className="flex items-start justify-between gap-3">
                  <span className="rounded-md bg-brand-50 px-2.5 py-1 text-xs font-semibold text-brand-700">
                    {sample.format}
                  </span>
                  <ExternalLink className="h-4 w-4 text-ink-300 transition-colors group-hover:text-ink-600" />
                </div>

                <h3 className="mt-4 font-display text-lg font-semibold leading-snug tracking-tightish text-ink-950">
                  {sample.title}
                </h3>

                <div className="mt-1 text-xs font-medium text-ink-500">
                  {sample.client} · {sample.domain}
                </div>

                <p className="mt-3 flex-1 text-sm leading-relaxed text-ink-600">
                  {sample.summary}
                </p>

                <div className="mt-4">
                  <div className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-ink-400">
                    <Wrench className="h-3.5 w-3.5" />
                    Tools
                  </div>
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    {sample.tools.map((tool) => (
                      <span
                        key={tool}
                        className="rounded-md border border-ink-200 bg-ink-50 px-2 py-0.5 text-xs font-medium text-ink-600"
                      >
                        {tool}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-4 rounded-xl bg-accent-50 px-3.5 py-3">
                  <div className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-accent-700">
                    <Target className="h-3.5 w-3.5" />
                    Outcome
                  </div>
                  <p className="mt-1.5 text-sm leading-relaxed text-ink-700">{sample.impact}</p>
                </div>

                <a
                  href={sample.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-brand-700 transition-colors hover:text-brand-800"
                >
                  View the work
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
