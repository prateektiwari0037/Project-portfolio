import { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';
import type { TechnologyCategory } from '../../types';
import { featuredProject } from '../../data/projects';
import { Reveal } from '../animations/Reveal';
import { DynamicIcon } from '../ui/DynamicIcon';

const CATEGORIES: Array<'All' | TechnologyCategory> = [
  'All',
  'Frontend & UI',
  'Backend & Data',
  'AI & Vision',
  'Security & Comms',
  'Testing & QA',
];

export function TechnologySection() {
  const [selectedCategory, setSelectedCategory] = useState<'All' | TechnologyCategory>('All');
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const visibleTechnologies =
    selectedCategory === 'All'
      ? featuredProject.technologies
      : featuredProject.technologies.filter((tech) => tech.category === selectedCategory);

  return (
    <section
      id="technologies"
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
              BorderGuard AI Stack
            </p>
            <h2
              className="font-display mt-2 text-3xl font-bold sm:text-4xl"
              style={{ color: 'var(--text-primary)' }}
            >
              Technology Architecture — Current &amp; Planned Components
            </h2>
            <p
              className="mt-3 text-base leading-relaxed"
              style={{ color: 'var(--text-secondary)' }}
            >
              Categorized engineering layers powering the{' '}
              <strong style={{ color: 'var(--text-primary)' }}>{featuredProject.name}</strong>{' '}
              intelligent surveillance system across dashboard, API, AI inference, security and QA.
            </p>
          </div>
        </Reveal>

        {/* Category Filter Pills */}
        <div
          role="tablist"
          aria-label="Filter BorderGuard AI technologies by category"
          className="mt-8 flex flex-wrap gap-2"
        >
          {CATEGORIES.map((category) => {
            const active = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelectedCategory(category)}
                className="min-h-[44px] rounded-xl border px-4 py-2 text-xs font-semibold transition-colors sm:text-sm"
                style={{
                  borderColor: active ? 'var(--accent-primary)' : 'var(--border-subtle)',
                  backgroundColor: active ? 'var(--accent-primary)' : 'var(--bg-card)',
                  color: active ? '#FFFFFF' : 'var(--text-secondary)',
                }}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* Technology Cards Grid */}
        <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {visibleTechnologies.map((tech) => {
            const isExpanded = expandedId === tech.id;
            return (
              <article
                key={tech.id}
                className="gradient-border-card flex flex-col justify-between rounded-2xl p-5 transition-transform duration-200 hover:-translate-y-0.5"
              >
                <div>
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <div
                        className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border"
                        style={{
                          borderColor: 'var(--border-subtle)',
                          backgroundColor: 'var(--bg-secondary)',
                          color: 'var(--accent-secondary)',
                        }}
                      >
                        <DynamicIcon name={tech.icon} className="h-5 w-5" />
                      </div>
                      <div>
                        <span
                          className="font-mono-tech text-[11px] font-semibold uppercase"
                          style={{ color: 'var(--accent-primary)' }}
                        >
                          {tech.layer}
                        </span>
                        <h3
                          className="font-display text-base font-bold"
                          style={{ color: 'var(--text-primary)' }}
                        >
                          {tech.name}
                        </h3>
                      </div>
                    </div>
                    <span
                      className="font-mono-tech shrink-0 rounded-full border px-2 py-0.5 text-[10px] uppercase"
                      style={{
                        borderColor:
                          tech.status === 'current' ? 'var(--border-glow)' : 'var(--border-subtle)',
                        color:
                          tech.status === 'current'
                            ? 'var(--accent-secondary)'
                            : 'var(--text-secondary)',
                      }}
                    >
                      {tech.status}
                    </span>
                  </div>

                  <p className="mt-3 text-sm font-medium" style={{ color: 'var(--text-primary)' }}>
                    {tech.purpose}
                  </p>
                </div>

                <div className="mt-3 border-t pt-3" style={{ borderColor: 'var(--border-subtle)' }}>
                  <button
                    type="button"
                    onClick={() => setExpandedId(isExpanded ? null : tech.id)}
                    aria-expanded={isExpanded}
                    className="flex min-h-[36px] w-full items-center justify-between text-xs font-semibold transition-opacity hover:opacity-85"
                    style={{ color: 'var(--text-secondary)' }}
                  >
                    <span>{tech.category}</span>
                    <span
                      className="inline-flex items-center gap-1"
                      style={{ color: 'var(--accent-secondary)' }}
                    >
                      {isExpanded ? 'Hide Details' : 'Details'}
                      {isExpanded ? (
                        <ChevronUp className="h-3.5 w-3.5" aria-hidden="true" />
                      ) : (
                        <ChevronDown className="h-3.5 w-3.5" aria-hidden="true" />
                      )}
                    </span>
                  </button>

                  {isExpanded && (
                    <p
                      className="mt-2 text-xs leading-relaxed"
                      style={{ color: 'var(--text-secondary)' }}
                    >
                      {tech.details}
                    </p>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
