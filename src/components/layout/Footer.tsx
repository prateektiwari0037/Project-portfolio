import { ArrowUp, Download, ExternalLink, Github } from 'lucide-react';
import { navItems, siteConfig } from '../../data/site';
import { featuredProject } from '../../data/projects';
import { TeamEmblem } from '../ui/TeamEmblem';

interface FooterProps {
  onDownloadPortfolio: () => void;
}

export function Footer({ onDownloadPortfolio }: FooterProps) {
  const year = new Date().getFullYear();

  return (
    <footer
      className="border-t py-12 sm:py-16"
      style={{
        backgroundColor: 'var(--bg-secondary)',
        borderColor: 'var(--border-subtle)',
      }}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          {/* Brand Column */}
          <div className="md:col-span-5">
            <div className="flex items-center gap-3">
              <TeamEmblem size={36} />
              <div>
                <h2
                  className="font-display text-lg font-bold"
                  style={{ color: 'var(--text-primary)' }}
                >
                  {siteConfig.teamName}
                </h2>
                <p className="font-mono-tech text-xs" style={{ color: 'var(--accent-secondary)' }}>
                  {siteConfig.primaryTagline}
                </p>
              </div>
            </div>
            <p
              className="mt-4 max-w-md text-sm leading-relaxed"
              style={{ color: 'var(--text-secondary)' }}
            >
              {siteConfig.description}
            </p>
            <p className="mt-4 text-sm font-medium italic" style={{ color: 'var(--text-primary)' }}>
              {siteConfig.footerTagline}
            </p>
          </div>

          {/* Navigation Links */}
          <div className="md:col-span-3">
            <h3
              className="font-mono-tech text-xs font-semibold tracking-wider uppercase"
              style={{ color: 'var(--text-secondary)' }}
            >
              Navigation
            </h3>
            <ul className="mt-3 space-y-2">
              {navItems.map((item) => (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    className="inline-flex min-h-[36px] items-center text-sm transition-colors hover:underline"
                    style={{ color: 'var(--text-primary)' }}
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Project & Downloads */}
          <div className="md:col-span-4">
            <h3
              className="font-mono-tech text-xs font-semibold tracking-wider uppercase"
              style={{ color: 'var(--text-secondary)' }}
            >
              Featured Project &amp; Resources
            </h3>
            <ul className="mt-3 space-y-2.5">
              <li>
                <a
                  href="#projects"
                  className="inline-flex items-center gap-2 text-sm font-medium hover:underline"
                  style={{ color: 'var(--text-primary)' }}
                >
                  <span>{featuredProject.name} Showcase</span>
                </a>
              </li>
              <li>
                <a
                  href={featuredProject.demoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-sm hover:underline"
                  style={{ color: 'var(--accent-secondary)' }}
                >
                  <span>Live Demo</span>
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </li>
              <li>
                <a
                  href={featuredProject.repositoryUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-sm hover:underline"
                  style={{ color: 'var(--text-primary)' }}
                >
                  <Github className="h-4 w-4" aria-hidden="true" />
                  <span>BorderGuard AI Repository</span>
                </a>
              </li>
              <li>
                <button
                  type="button"
                  onClick={onDownloadPortfolio}
                  className="inline-flex min-h-[44px] items-center gap-2 text-sm font-semibold hover:underline"
                  style={{ color: 'var(--accent-primary)' }}
                >
                  <Download className="h-4 w-4" aria-hidden="true" />
                  <span>Download Complete Portfolio</span>
                </button>
              </li>
            </ul>
          </div>
        </div>

        <div
          className="mt-10 flex flex-col items-start justify-between gap-4 border-t pt-6 sm:flex-row sm:items-center"
          style={{ borderColor: 'var(--border-subtle)' }}
        >
          <p className="text-xs sm:text-sm" style={{ color: 'var(--text-secondary)' }}>
            © {year} {siteConfig.teamName}. Designed with Purpose. Built with Passion.
          </p>
          <a
            href="#home"
            className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border px-4 py-2 text-xs font-semibold transition-colors hover:opacity-85"
            style={{
              borderColor: 'var(--border-subtle)',
              backgroundColor: 'var(--bg-card)',
              color: 'var(--text-primary)',
            }}
          >
            <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Back to Top</span>
          </a>
        </div>
      </div>
    </footer>
  );
}
