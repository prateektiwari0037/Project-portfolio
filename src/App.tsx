import { useState } from 'react';
import { ThemeProvider } from './contexts/ThemeContext';
import { ToastProvider, useToast } from './contexts/ToastContext';
import { QrScanProvider } from './contexts/QrScanContext';
import { siteConfig } from './data/site';
import { teamMembers } from './data/team';
import { featuredProject } from './data/projects';
import { generateTeamPortfolioPdf } from './utils/pdf/generators';
import { resolveWebsiteQrTarget } from './utils/qrcode';
import { shareContent } from './utils/share';
import { ScrollProgress } from './components/layout/ScrollProgress';
import { Navbar } from './components/navigation/Navbar';
import { HeroSection } from './components/hero/HeroSection';
import { TeamSection } from './components/team/TeamSection';
import { ProjectShowcaseSection } from './components/projects/ProjectShowcaseSection';
import { ProblemSolutionSection } from './components/projects/ProblemSolutionSection';
import { FeaturesSection } from './components/projects/FeaturesSection';
import { TechnologySection } from './components/technology/TechnologySection';
import { ArchitectureSection } from './components/architecture/ArchitectureSection';
import { ApplicationsSection } from './components/projects/ApplicationsSection';
import { DownloadCentreSection } from './components/downloads/DownloadCentreSection';
import { ContactSection } from './components/contact/ContactSection';
import { Footer } from './components/layout/Footer';
import { QrCodeModal } from './components/ui/QrCodeModal';

function PortfolioShell() {
  const { notify } = useToast();
  const [isDownloadingPortfolio, setIsDownloadingPortfolio] = useState(false);
  const [websiteQrModalOpen, setWebsiteQrModalOpen] = useState(false);

  const websiteTarget = resolveWebsiteQrTarget(siteConfig.siteUrl);

  const handleDownloadPortfolio = async () => {
    if (isDownloadingPortfolio) return;
    setIsDownloadingPortfolio(true);
    const result = await generateTeamPortfolioPdf(siteConfig, teamMembers, featuredProject);
    setIsDownloadingPortfolio(false);
    if (result.ok) {
      notify(`Downloaded ${result.filename}`, 'success');
    } else {
      notify(result.error ?? 'Failed to generate portfolio PDF.', 'error');
    }
  };

  const handleShareWebsite = async () => {
    if (websiteTarget.configured && websiteTarget.url) {
      const res = await shareContent({
        title: `${siteConfig.teamName} — Digital Identity & Portfolio`,
        text: siteConfig.primaryTagline,
        url: websiteTarget.url,
      });
      if (res.ok) {
        notify(res.message, 'success');
      } else if (res.message !== 'Share cancelled.') {
        notify(res.message, 'error');
      }
    }
    setWebsiteQrModalOpen(true);
  };

  return (
    <div
      className="min-h-screen"
      style={{ backgroundColor: 'var(--bg-primary)', color: 'var(--text-primary)' }}
    >
      {/* WCAG 2.2 Skip Navigation */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:rounded-xl focus:bg-indigo-600 focus:px-4 focus:py-2.5 focus:text-sm focus:font-semibold focus:text-white"
      >
        Skip to main content
      </a>

      <ScrollProgress />

      <Navbar
        onShareWebsite={handleShareWebsite}
        onDownloadPortfolio={handleDownloadPortfolio}
        isDownloadingPortfolio={isDownloadingPortfolio}
      />

      <main id="main-content">
        <HeroSection
          onDownloadPortfolio={handleDownloadPortfolio}
          isDownloadingPortfolio={isDownloadingPortfolio}
        />
        <TeamSection />
        <ProjectShowcaseSection />
        <ProblemSolutionSection />
        <FeaturesSection />
        <TechnologySection />
        <ArchitectureSection />
        <ApplicationsSection />
        <DownloadCentreSection onOpenWebsiteQr={() => setWebsiteQrModalOpen(true)} />
        <ContactSection
          onShareWebsite={handleShareWebsite}
          onOpenWebsiteQr={() => setWebsiteQrModalOpen(true)}
        />
      </main>

      <Footer onDownloadPortfolio={handleDownloadPortfolio} />

      <QrCodeModal
        isOpen={websiteQrModalOpen}
        onClose={() => setWebsiteQrModalOpen(false)}
        title={`${siteConfig.teamName} — Website QR`}
        subtitle={siteConfig.primaryTagline}
        payload={websiteTarget.configured ? websiteTarget.url : null}
        displayUrl={websiteTarget.configured ? websiteTarget.url : null}
        downloadFilename="GLAdiators-Coders-Website-QR.png"
        unconfiguredReason={websiteTarget.reason}
      />
    </div>
  );
}

export function App() {
  return (
    <ThemeProvider>
      <ToastProvider>
        <QrScanProvider>
          <PortfolioShell />
        </QrScanProvider>
      </ToastProvider>
    </ThemeProvider>
  );
}

export default App;
