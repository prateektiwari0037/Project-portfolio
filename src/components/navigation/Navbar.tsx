import { useRef, useState } from 'react';
import { Download, Loader2, Menu, Moon, Share2, Sun, X } from 'lucide-react';
import { navItems, siteConfig } from '../../data/site';
import { useTheme } from '../../contexts/ThemeContext';
import { useActiveSection } from '../../hooks/useActiveSection';
import { useDialogAccessibility } from '../../hooks/useDialogAccessibility';
import { TeamEmblem } from '../ui/TeamEmblem';

interface NavbarProps {
  onShareWebsite: () => void;
  onDownloadPortfolio: () => void;
  isDownloadingPortfolio: boolean;
}

const SECTION_IDS = navItems.map((item) => item.id);

export function Navbar({
  onShareWebsite,
  onDownloadPortfolio,
  isDownloadingPortfolio,
}: NavbarProps) {
  const { theme, toggleTheme } = useTheme();
  const activeSection = useActiveSection(SECTION_IDS);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const drawerRef = useRef<HTMLDivElement>(null);

  useDialogAccessibility(mobileMenuOpen, drawerRef, () => setMobileMenuOpen(false));

  const handleNavClick = () => {
    setMobileMenuOpen(false);
  };

  return (
    <header
      className="sticky top-0 z-40 border-b backdrop-blur-xl transition-colors"
      style={{
        backgroundColor: 'var(--bg-nav)',
        borderColor: 'var(--border-subtle)',
      }}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-3 sm:px-6 lg:px-8">
        {/* Left: Emblem & Brand */}
        <a
          href="#home"
          className="group flex min-h-[44px] items-center gap-2.5 rounded-xl pr-2 transition-opacity hover:opacity-90"
        >
          <TeamEmblem
            size={34}
            className="shrink-0 transition-transform duration-300 group-hover:scale-105"
          />
          <div className="flex flex-col leading-none">
            <span
              className="font-display text-base font-bold tracking-tight sm:text-lg"
              style={{ color: 'var(--text-primary)' }}
            >
              {siteConfig.teamName}
            </span>
            <span
              className="font-mono-tech hidden text-[10px] tracking-widest uppercase sm:inline"
              style={{ color: 'var(--accent-secondary)' }}
            >
              Digital Identity
            </span>
          </div>
        </a>

        {/* Center: Desktop Nav Links */}
        <nav aria-label="Primary navigation" className="hidden items-center gap-1 lg:flex">
          {navItems.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                aria-current={isActive ? 'page' : undefined}
                className="relative rounded-xl px-3.5 py-2 text-sm font-medium transition-colors"
                style={{
                  color: isActive ? 'var(--text-primary)' : 'var(--text-secondary)',
                  backgroundColor: isActive ? 'var(--bg-card)' : 'transparent',
                  border: isActive ? '1px solid var(--border-glow)' : '1px solid transparent',
                }}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        {/* Right: Actions */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
            title={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
            className="flex h-11 w-11 items-center justify-center rounded-xl border transition-colors hover:opacity-85"
            style={{
              borderColor: 'var(--border-subtle)',
              backgroundColor: 'var(--bg-card)',
              color: 'var(--text-primary)',
            }}
          >
            {theme === 'dark' ? (
              <Sun className="h-4.5 w-4.5 text-amber-400" aria-hidden="true" />
            ) : (
              <Moon className="h-4.5 w-4.5 text-indigo-600" aria-hidden="true" />
            )}
          </button>

          <button
            type="button"
            onClick={onShareWebsite}
            aria-label="Share website"
            title="Share website"
            className="hidden h-11 items-center gap-2 rounded-xl border px-3.5 text-sm font-medium transition-colors hover:opacity-85 sm:inline-flex"
            style={{
              borderColor: 'var(--border-subtle)',
              backgroundColor: 'var(--bg-card)',
              color: 'var(--text-primary)',
            }}
          >
            <Share2
              className="h-4 w-4"
              style={{ color: 'var(--accent-secondary)' }}
              aria-hidden="true"
            />
            <span className="hidden xl:inline">Share</span>
          </button>

          <button
            type="button"
            onClick={onDownloadPortfolio}
            disabled={isDownloadingPortfolio}
            className="btn-primary-futuristic hidden min-h-[44px] items-center gap-2 rounded-xl px-4 py-2 text-sm font-semibold disabled:opacity-60 sm:inline-flex"
          >
            {isDownloadingPortfolio ? (
              <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
            ) : (
              <Download className="h-4 w-4" aria-hidden="true" />
            )}
            <span>Download Portfolio</span>
          </button>

          {/* Mobile Menu Trigger */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen(true)}
            aria-label="Open navigation menu"
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-nav-drawer"
            className="flex h-11 w-11 items-center justify-center rounded-xl border lg:hidden"
            style={{
              borderColor: 'var(--border-subtle)',
              backgroundColor: 'var(--bg-card)',
              color: 'var(--text-primary)',
            }}
          >
            <Menu className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div
            className="fixed inset-0 bg-slate-950/75 backdrop-blur-sm"
            onClick={() => setMobileMenuOpen(false)}
            aria-hidden="true"
          />
          <div
            id="mobile-nav-drawer"
            ref={drawerRef}
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation"
            tabIndex={-1}
            className="fixed top-0 right-0 flex h-full w-full max-w-xs flex-col border-l p-6 shadow-2xl"
            style={{
              backgroundColor: 'var(--bg-secondary)',
              borderColor: 'var(--border-subtle)',
            }}
          >
            <div
              className="mb-6 flex items-center justify-between border-b pb-4"
              style={{ borderColor: 'var(--border-subtle)' }}
            >
              <div className="flex items-center gap-2.5">
                <TeamEmblem size={30} />
                <span
                  className="font-display text-base font-bold"
                  style={{ color: 'var(--text-primary)' }}
                >
                  {siteConfig.teamName}
                </span>
              </div>
              <button
                type="button"
                onClick={() => setMobileMenuOpen(false)}
                aria-label="Close navigation menu"
                className="flex h-11 w-11 items-center justify-center rounded-xl border"
                style={{
                  borderColor: 'var(--border-subtle)',
                  color: 'var(--text-primary)',
                }}
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            <nav aria-label="Mobile navigation links" className="flex flex-col gap-2">
              {navItems.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <a
                    key={item.id}
                    href={`#${item.id}`}
                    onClick={handleNavClick}
                    aria-current={isActive ? 'page' : undefined}
                    className="flex min-h-[44px] items-center rounded-xl border px-4 text-base font-medium transition-colors"
                    style={{
                      borderColor: isActive ? 'var(--border-glow)' : 'transparent',
                      backgroundColor: isActive ? 'var(--bg-card)' : 'transparent',
                      color: isActive ? 'var(--text-primary)' : 'var(--text-secondary)',
                    }}
                  >
                    {item.label}
                  </a>
                );
              })}
            </nav>

            <div
              className="mt-auto flex flex-col gap-3 border-t pt-6"
              style={{ borderColor: 'var(--border-subtle)' }}
            >
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  onShareWebsite();
                }}
                className="flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl border px-4 text-sm font-semibold"
                style={{
                  borderColor: 'var(--border-subtle)',
                  backgroundColor: 'var(--bg-card)',
                  color: 'var(--text-primary)',
                }}
              >
                <Share2
                  className="h-4 w-4"
                  style={{ color: 'var(--accent-secondary)' }}
                  aria-hidden="true"
                />
                Share Website &amp; QR
              </button>
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  onDownloadPortfolio();
                }}
                disabled={isDownloadingPortfolio}
                className="btn-primary-futuristic flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl px-4 text-sm font-semibold disabled:opacity-60"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                Download Portfolio PDF
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
