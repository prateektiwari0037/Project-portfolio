import { featuredProject } from '../../data/projects';
import { Reveal } from '../animations/Reveal';
import { DynamicIcon } from '../ui/DynamicIcon';

export function FeaturesSection() {
  return (
    <section
      id="project-features"
      className="border-b py-16 sm:py-24"
      style={{ borderColor: 'var(--border-subtle)' }}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div className="max-w-3xl">
              <p
                className="font-mono-tech text-xs font-semibold tracking-[0.2em] uppercase"
                style={{ color: 'var(--accent-secondary)' }}
              >
                Core Capabilities
              </p>
              <h2
                className="font-display mt-2 text-3xl font-bold sm:text-4xl"
                style={{ color: 'var(--text-primary)' }}
              >
                BorderGuard AI Feature Architecture
              </h2>
              <p
                className="mt-3 text-base leading-relaxed"
                style={{ color: 'var(--text-secondary)' }}
              >
                Designed as an integrated surveillance intelligence workflow encompassing current
                prototype capabilities and planned system components.
              </p>
            </div>
            <span
              className="font-mono-tech w-fit rounded-full border px-3 py-1 text-xs"
              style={{
                borderColor: 'var(--border-subtle)',
                color: 'var(--text-secondary)',
              }}
            >
              {featuredProject.implementationStatus}
            </span>
          </div>
        </Reveal>

        {/* Responsive Bento Grid */}
        <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-6">
          {featuredProject.features.map((feature, index) => {
            const spanClass =
              index === 0 || index === 5
                ? 'lg:col-span-3'
                : index === 1 || index === 2 || index === 3 || index === 4
                  ? 'lg:col-span-3'
                  : 'lg:col-span-2';
            const bentoHighlight =
              index === 0 || index === 3 ? 'md:col-span-1 lg:col-span-3' : 'lg:col-span-3';

            return (
              <Reveal
                key={feature.id}
                delay={index * 0.05}
                className={`${spanClass} ${bentoHighlight}`}
              >
                <article className="gradient-border-card group flex h-full flex-col justify-between rounded-2xl p-6 transition-transform duration-200 hover:-translate-y-0.5">
                  <div>
                    <div className="flex items-center justify-between gap-3">
                      <div
                        className="flex h-11 w-11 items-center justify-center rounded-xl border transition-colors"
                        style={{
                          borderColor: 'var(--border-glow)',
                          backgroundColor: 'var(--bg-secondary)',
                          color: 'var(--accent-secondary)',
                        }}
                      >
                        <DynamicIcon name={feature.icon} className="h-5 w-5" />
                      </div>
                      <div className="flex items-center gap-2">
                        <span
                          className="font-mono-tech rounded-full border px-2.5 py-0.5 text-[11px]"
                          style={{
                            borderColor: 'var(--border-subtle)',
                            color: 'var(--text-secondary)',
                          }}
                        >
                          {feature.statusLabel}
                        </span>
                        <span
                          className="font-mono-tech text-xs font-bold"
                          style={{ color: 'var(--accent-primary)' }}
                        >
                          {feature.number}
                        </span>
                      </div>
                    </div>

                    <h3
                      className="font-display mt-5 text-xl font-bold"
                      style={{ color: 'var(--text-primary)' }}
                    >
                      {feature.title}
                    </h3>
                    <p
                      className="mt-2.5 text-sm leading-relaxed"
                      style={{ color: 'var(--text-secondary)' }}
                    >
                      {feature.description}
                    </p>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
