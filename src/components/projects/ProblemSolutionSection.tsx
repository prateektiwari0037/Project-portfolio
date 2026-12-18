import { CheckCircle2, ShieldAlert } from 'lucide-react';
import { featuredProject } from '../../data/projects';
import { Reveal } from '../animations/Reveal';
import { DynamicIcon } from '../ui/DynamicIcon';

export function ProblemSolutionSection() {
  const { problemStatement, solution } = featuredProject;

  return (
    <section
      id="project-problem-solution"
      className="border-b py-16 sm:py-24"
      style={{
        backgroundColor: 'var(--bg-secondary)',
        borderColor: 'var(--border-subtle)',
      }}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Problem Statement */}
        <Reveal>
          <div className="max-w-3xl">
            <p
              className="font-mono-tech text-xs font-semibold tracking-[0.2em] uppercase"
              style={{ color: 'var(--accent-secondary)' }}
            >
              Problem &amp; Solution
            </p>
            <h2
              className="font-display mt-2 text-3xl font-bold sm:text-4xl"
              style={{ color: 'var(--text-primary)' }}
            >
              Why Existing Surveillance Needs Intelligence
            </h2>
            <p
              className="mt-3 text-base leading-relaxed"
              style={{ color: 'var(--text-secondary)' }}
            >
              {problemStatement.summary}
            </p>
          </div>
        </Reveal>

        <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {problemStatement.challenges.map((challenge, index) => (
            <Reveal key={challenge.id} delay={index * 0.05}>
              <div className="gradient-border-card h-full rounded-2xl p-5">
                <div
                  className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl border"
                  style={{
                    borderColor: 'var(--border-subtle)',
                    backgroundColor: 'var(--bg-secondary)',
                    color: 'var(--accent-primary)',
                  }}
                >
                  <DynamicIcon name={challenge.icon} className="h-5 w-5" />
                </div>
                <h3
                  className="font-display text-lg font-semibold"
                  style={{ color: 'var(--text-primary)' }}
                >
                  {challenge.title}
                </h3>
                <p
                  className="mt-1.5 text-sm leading-relaxed"
                  style={{ color: 'var(--text-secondary)' }}
                >
                  {challenge.description}
                </p>
              </div>
            </Reveal>
          ))}
        </div>

        {/* Solution Overview */}
        <Reveal delay={0.1}>
          <div
            className="gradient-border-card mt-12 rounded-3xl p-6 sm:p-8"
            style={{ backgroundColor: 'var(--bg-card)' }}
          >
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
              <div className="lg:col-span-7">
                <span
                  className="font-mono-tech text-xs font-semibold tracking-wider uppercase"
                  style={{ color: 'var(--accent-secondary)' }}
                >
                  Proposed Solution
                </span>
                <h3
                  className="font-display mt-2 text-2xl font-bold sm:text-3xl"
                  style={{ color: 'var(--text-primary)' }}
                >
                  Augmenting Existing CCTV Without Hardware Replacement
                </h3>
                <p
                  className="mt-3 text-base leading-relaxed"
                  style={{ color: 'var(--text-secondary)' }}
                >
                  {solution.summary}
                </p>

                <div
                  className="mt-5 flex items-start gap-3 rounded-2xl border p-4"
                  style={{
                    borderColor: 'var(--border-glow)',
                    backgroundColor: 'var(--bg-secondary)',
                  }}
                >
                  <ShieldAlert
                    className="mt-0.5 h-5 w-5 shrink-0"
                    style={{ color: 'var(--accent-secondary)' }}
                    aria-hidden="true"
                  />
                  <div>
                    <p className="text-sm font-semibold" style={{ color: 'var(--text-primary)' }}>
                      Human-in-the-Loop Decision Support
                    </p>
                    <p
                      className="mt-1 text-xs leading-relaxed sm:text-sm"
                      style={{ color: 'var(--text-secondary)' }}
                    >
                      {solution.humanInTheLoopNote}
                    </p>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-5">
                <div
                  className="h-full rounded-2xl border p-5"
                  style={{
                    borderColor: 'var(--border-subtle)',
                    backgroundColor: 'var(--bg-secondary)',
                  }}
                >
                  <h4
                    className="font-display text-base font-bold"
                    style={{ color: 'var(--text-primary)' }}
                  >
                    Core Platform Objectives
                  </h4>
                  <ul className="mt-4 space-y-3">
                    {solution.objectives.map((objective) => (
                      <li key={objective} className="flex items-start gap-2.5 text-sm">
                        <CheckCircle2
                          className="mt-0.5 h-4 w-4 shrink-0 text-[#22C55E]"
                          aria-hidden="true"
                        />
                        <span style={{ color: 'var(--text-primary)' }}>{objective}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
