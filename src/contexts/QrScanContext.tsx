import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from 'react';
import type { TeamMember } from '../types';
import { QrScanIntro, detectQrScanEntry } from '../components/animations/QrScanIntro';

interface QrScanContextValue {
  previewQrScan: (member?: TeamMember | null) => void;
}

const QrScanContext = createContext<QrScanContextValue | undefined>(undefined);

export function QrScanProvider({ children }: { children: ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);
  const [member, setMember] = useState<TeamMember | null>(null);

  useEffect(() => {
    const entry = detectQrScanEntry();
    if (entry.active) {
      setMember(entry.member);
      setIsOpen(true);
    }
  }, []);

  const previewQrScan = useCallback((targetMember: TeamMember | null = null) => {
    setMember(targetMember);
    setIsOpen(true);
  }, []);

  const handleComplete = useCallback(() => {
    setIsOpen(false);
    if (member) {
      window.setTimeout(() => {
        const el = document.getElementById(`member-${member.id}`);
        el?.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }, 150);
    }
  }, [member]);

  return (
    <QrScanContext.Provider value={{ previewQrScan }}>
      {children}
      <QrScanIntro isOpen={isOpen} member={member} onComplete={handleComplete} />
    </QrScanContext.Provider>
  );
}

// eslint-disable-next-line react-refresh/only-export-components
export function useQrScan() {
  return useContext(QrScanContext);
}
