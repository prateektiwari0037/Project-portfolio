import { ArrowDown, ArrowRight } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { featuredProject } from '../../data/projects';
import { Reveal } from '../animations/Reveal';
import { DynamicIcon } from '../ui/DynamicIcon';

export function ArchitectureSection() {
  const reducedMotion = useReducedMotion();

  return (
    <section
      id="architecture"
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
                Conceptual System Architecture
              </p>
              <h2
                className="font-display mt-2 text-3xl font-bold sm:text-4xl"
                style={{ color: 'var(--text-primary)' }}
              >
                End-to-End Decision-Support Flow
              </h2>
              <p
                className="mt-3 text-base leading-relaxed"
                style={{ color: 'var(--text-secondary)' }}
              >
                High-level conceptual architecture overview illustrating how video feeds progress
                from ingestion through AI analysis to human operator review.
              </p>
            </div>
            <span
              className="font-mono-tech w-fit rounded-full border px-3 py-1 text-xs"
              style={{
                borderColor: 'var(--border-subtle)',
                color: 'var(--text-secondary)',
              }}
            >
              Conceptual Overview (Not a Verified Deployment Diagram)
            </span>
          </div>
        </Reveal>

        <div className="mt-10 grid grid-cols-1 items-stretch gap-3 lg:grid-cols-5">
          {featuredProject.architecture.map((stage, index) => (
            <motion.div
              key={stage.id}
              initial={reducedMotion ? false : { opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: reducedMotion ? 0 : 0.4,
                delay: reducedMotion ? 0 : index * 0.08,
              }}
              className="relative flex flex-col items-center lg:flex-row"
            >
              <div className="gradient-border-card flex h-full w-full flex-col justify-between rounded-2xl p-5">
                <div>
                  <div className="flex items-center justify-between">
                    <div
                      className="flex h-10 w-10 items-center justify-center rounded-xl border"
                      style={{
                        borderColor: 'var(--border-glow)',
                        backgroundColor: 'var(--bg-secondary)',
                        color: 'var(--accent-secondary)',
                      }}
                    >
                      <DynamicIcon name={stage.icon} className="h-5 w-5" />
                    </div>
                    <span
                      className="font-mono-tech text-xs font-bold"
                      style={{ color: 'var(--accent-primary)' }}
                    >
                      STEP {stage.step}
                    </span>
                  </div>

                  <h3
                    className="font-display mt-4 text-base font-bold"
                    style={{ color: 'var(--text-primary)' }}
                  >
                    {stage.title}
                  </h3>
                  <p
                    className="mt-1 text-xs font-semibold"
                    style={{ color: 'var(--accent-secondary)' }}
                  >
                    {stage.subtitle}
                  </p>
                  <p
                    className="mt-2 text-xs leading-relaxed"
                    style={{ color: 'var(--text-secondary)' }}
                  >
                    {stage.details}
                  </p>
                </div>
              </div>

              {index < featuredProject.architecture.length - 1 && (
                <motion.div
                  aria-hidden="true"
                  animate={reducedMotion ? undefined : { opacity: [0.45, 1, 0.45], x: [0, 3, 0] }}
                  transition={
                    reducedMotion
                      ? undefined
                      : { duration: 1.8, delay: index * 0.25, repeat: Infinity, ease: 'easeInOut' }
                  }
                  className="flex items-center justify-center py-1 lg:px-1 lg:py-0"
                  style={{ color: 'var(--accent-secondary)' }}
                >
                  <ArrowDown className="h-4 w-4 lg:hidden" />
                  <ArrowRight className="hidden h-4 w-4 lg:block" />
                </motion.div>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
