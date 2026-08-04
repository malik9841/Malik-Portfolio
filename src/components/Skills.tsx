import { Layers, Check } from 'lucide-react';
import { skillAreas } from '@/data/portfolio';
import { SectionHeading } from '@/components/SectionHeading';
import { Reveal } from '@/components/Reveal';

export function Skills() {
  return (
    <section id="skills" className="scroll-mt-20 border-y border-ink-200 bg-white py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <Reveal>
          <SectionHeading
            eyebrow="Core Skills"
            icon={Layers}
            title="What I bring to a documentation team"
            description="A decade across eight domains has built a toolkit that covers the full documentation lifecycle — from SME interviews and structured authoring to docs-as-code pipelines and published user help."
          />
        </Reveal>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {skillAreas.map((item, i) => (
            <Reveal key={item.title} delay={(i % 3) * 80}>
              <article className="group flex h-full flex-col rounded-2xl border border-ink-200 bg-ink-50/50 p-6 transition-all hover:border-ink-300 hover:bg-white hover:shadow-card">
                <div className="flex items-center justify-between gap-3">
                  <span className="rounded-md bg-ink-900 px-2.5 py-1 text-xs font-semibold uppercase tracking-wider text-white">
                    {item.kind}
                  </span>
                </div>

                <h3 className="mt-4 font-display text-lg font-semibold leading-snug tracking-tightish text-ink-950">
                  {item.title}
                </h3>

                <p className="mt-3 flex-1 text-sm leading-relaxed text-ink-600">{item.description}</p>

                <ul className="mt-5 space-y-2.5">
                  {item.highlights.map((h) => (
                    <li key={h} className="flex items-start gap-2.5 text-sm text-ink-700">
                      <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-brand-100 text-brand-700">
                        <Check className="h-3 w-3" />
                      </span>
                      {h}
                    </li>
                  ))}
                </ul>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
