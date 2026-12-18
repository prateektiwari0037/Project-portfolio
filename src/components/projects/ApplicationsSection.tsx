import { featuredProject } from '../../data/projects';
import { Reveal } from '../animations/Reveal';
import { DynamicIcon } from '../ui/DynamicIcon';

export function ApplicationsSection() {
  return (
    <section
      id="applications"
      className="border-b py-16 sm:py-24"
      style={{
        backgroundColor: 'var(--bg-secondary)',
        borderColor: 'var(--border-subtle)',
      }}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="max-w-3xl">
            <p
              className="font-mono-tech text-xs font-semibold tracking-[0.2em] uppercase"
              style={{ color: 'var(--accent-secondary)' }}
            >
              Potential Application Areas
            </p>
            <h2
              className="font-display mt-2 text-3xl font-bold sm:text-4xl"
              style={{ color: 'var(--text-primary)' }}
            >
              Real-World Applications
            </h2>
            <p
              className="mt-3 text-base leading-relaxed"
              style={{ color: 'var(--text-secondary)' }}
            >
              Illustrative domains where {featuredProject.name} could assist security personnel in
              monitoring surveillance feeds and reviewing prioritized incidents.
            </p>
          </div>
        </Reveal>

        <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {featuredProject.applications.map((app, index) => (
            <Reveal key={app.id} delay={index * 0.05}>
              <article className="gradient-border-card h-full rounded-2xl p-6">
                <div
                  className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl border"
                  style={{
                    borderColor: 'var(--border-glow)',
                    backgroundColor: 'var(--bg-secondary)',
                    color: 'var(--accent-primary)',
                  }}
                >
                  <DynamicIcon name={app.icon} className="h-5 w-5" />
                </div>
                <h3
                  className="font-display text-lg font-bold"
                  style={{ color: 'var(--text-primary)' }}
                >
                  {app.title}
                </h3>
                <p
                  className="mt-2 text-sm leading-relaxed"
                  style={{ color: 'var(--text-secondary)' }}
                >
                  {app.purpose}
                </p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
