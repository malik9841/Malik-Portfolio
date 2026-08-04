import { useState } from 'react';
import {
  Sparkles,
  AlertTriangle,
  TrendingUp,
  Workflow,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
} from 'lucide-react';
import { aiScenarios } from '@/data/portfolio';
import { Reveal } from '@/components/Reveal';

export function AISolutions() {
  const [activeId, setActiveId] = useState(aiScenarios[0].id);
  const active = aiScenarios.find((s) => s.id === activeId) ?? aiScenarios[0];

  return (
    <section id="ai" className="scroll-mt-20 bg-ink-950 py-20 text-ink-100 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        {/* Ambient glow */}
        <div className="pointer-events-none absolute inset-0 -z-0 overflow-hidden">
          <div className="absolute left-1/2 top-0 h-96 w-[40rem] -translate-x-1/2 rounded-full bg-brand-500/15 blur-3xl" />
          <div className="absolute right-10 top-40 h-72 w-72 rounded-full bg-sky-500/10 blur-3xl" />
        </div>

        <div className="relative">
          <Reveal>
            <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-ink-200">
              <Sparkles className="h-3.5 w-3.5 text-brand-400" />
              AI Solutions
            </div>
            <h2 className="mt-4 max-w-2xl font-display text-3xl font-semibold tracking-tighter2 text-white sm:text-4xl text-balance">
              Real documentation problems, solved with AI
            </h2>
            <p className="mt-4 max-w-2xl text-pretty text-base leading-relaxed text-ink-300 sm:text-lg">
              Six scenarios where documentation teams lose time to manual, repetitive, or
              inconsistent processes — and how AI turns each one into a measurable advantage.
              Each one is a pattern I can scope, implement, and help a team adopt.
            </p>
          </Reveal>
        </div>

        <div className="relative mt-12 grid gap-6 lg:grid-cols-[0.85fr_1.15fr]">
          {/* Scenario picker */}
          <Reveal className="lg:sticky lg:top-24 lg:self-start">
            <div className="flex flex-col gap-2.5">
              {aiScenarios.map((s) => {
                const isActive = s.id === activeId;
                return (
                  <button
                    key={s.id}
                    onClick={() => setActiveId(s.id)}
                    className={`group rounded-xl border p-4 text-left transition-all ${
                      isActive
                        ? 'border-brand-400/40 bg-white/[0.07] shadow-soft'
                        : 'border-white/10 bg-white/[0.02] hover:border-white/20 hover:bg-white/[0.04]'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex items-start gap-3">
                        <span
                          className={`mt-0.5 grid h-8 w-8 shrink-0 place-items-center rounded-lg transition-colors ${
                            isActive
                              ? 'bg-brand-500 text-white'
                              : 'bg-white/10 text-ink-300 group-hover:text-ink-100'
                          }`}
                        >
                          <AlertTriangle className="h-4 w-4" />
                        </span>
                        <div>
                          <div className="text-[11px] font-medium uppercase tracking-wider text-ink-400">
                            Problem
                          </div>
                          <div className="mt-0.5 text-sm font-medium leading-snug text-ink-200">
                            {s.problem}
                          </div>
                        </div>
                      </div>
                      <ArrowRight
                        className={`h-4 w-4 shrink-0 transition-all ${
                          isActive
                            ? 'text-brand-400 translate-x-0'
                            : 'text-ink-500 -translate-x-1 opacity-0 group-hover:translate-x-0 group-hover:opacity-100'
                        }`}
                      />
                    </div>
                  </button>
                );
              })}
            </div>
          </Reveal>

          {/* Active scenario detail */}
          <Reveal key={active.id}>
            <div className="rounded-2xl border border-white/10 bg-gradient-to-b from-white/[0.06] to-white/[0.02] p-6 shadow-lift sm:p-8">
              <div className="flex flex-wrap items-center gap-2">
                {active.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-md border border-white/10 bg-white/5 px-2 py-0.5 text-xs font-medium text-ink-300"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              <div className="mt-5 flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-brand-400">
                <AlertTriangle className="h-4 w-4" />
                {active.audience}
              </div>
              <h3 className="mt-2 font-display text-2xl font-semibold tracking-tightish text-white sm:text-3xl">
                {active.title}
              </h3>
              <p className="mt-3 text-pretty text-sm leading-relaxed text-ink-300 sm:text-base">
                {active.summary}
              </p>

              {/* Workflow */}
              <div className="mt-7">
                <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-ink-400">
                  <Workflow className="h-4 w-4" />
                  How it works
                </div>
                <ol className="mt-4 grid gap-3 sm:grid-cols-2">
                  {active.workflow.map((w, i) => (
                    <li
                      key={w.step}
                      className="relative rounded-xl border border-white/10 bg-white/[0.03] p-4"
                    >
                      <div className="flex items-center gap-2">
                        <span className="grid h-6 w-6 place-items-center rounded-full bg-brand-500/20 text-xs font-bold text-brand-300">
                          {i + 1}
                        </span>
                        <span className="text-sm font-semibold text-white">{w.step}</span>
                      </div>
                      <p className="mt-2 text-sm leading-relaxed text-ink-300">{w.detail}</p>
                    </li>
                  ))}
                </ol>
              </div>

              {/* Outcome */}
              <div className="mt-7 rounded-xl border border-brand-400/20 bg-brand-500/[0.08] p-5">
                <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-brand-300">
                  <CheckCircle2 className="h-4 w-4" />
                  Outcome
                </div>
                <p className="mt-2 text-pretty text-sm leading-relaxed text-ink-100 sm:text-base">
                  {active.outcome}
                </p>
              </div>

              {/* Metrics */}
              <div className="mt-5 grid grid-cols-3 gap-3">
                {active.metrics.map((m) => (
                  <div
                    key={m.label}
                    className="rounded-xl border border-white/10 bg-white/[0.03] p-4 text-center"
                  >
                    <div className="flex items-center justify-center gap-1 font-display text-xl font-semibold text-white sm:text-2xl">
                      <TrendingUp className="h-4 w-4 text-brand-400" />
                      {m.value}
                    </div>
                    <div className="mt-1 text-[11px] font-medium uppercase tracking-wider text-ink-400">
                      {m.label}
                    </div>
                  </div>
                ))}
              </div>

              <a
                href="#contact"
                className="mt-7 inline-flex items-center gap-2 rounded-full bg-brand-500 px-5 py-3 text-sm font-semibold text-white shadow-soft transition-all hover:bg-brand-400"
              >
                Discuss this for your docs team
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
