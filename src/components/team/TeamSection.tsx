import { useEffect, useState } from 'react';
import type { TeamMember } from '../../types';
import { siteConfig } from '../../data/site';
import { teamMembers } from '../../data/team';
import { buildMemberVCardQrPayload, resolveMemberQrTarget } from '../../utils/qrcode';
import { Reveal } from '../animations/Reveal';
import { QrCodeModal } from '../ui/QrCodeModal';
import { MemberProfileModal } from './MemberProfileModal';
import { TeamCard } from './TeamCard';

export function TeamSection() {
  const [selectedProfile, setSelectedProfile] = useState<TeamMember | null>(null);
  const [qrMember, setQrMember] = useState<TeamMember | null>(null);

  useEffect(() => {
    const syncFromHash = () => {
      const hash = window.location.hash;
      if (!hash.startsWith('#member-')) return;
      const memberId = hash.replace('#member-', '');
      const matched = teamMembers.find((m) => m.id === memberId);
      if (matched) {
        const el = document.getElementById(`member-${matched.id}`);
        el?.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
    };

    syncFromHash();
    window.addEventListener('hashchange', syncFromHash);
    return () => window.removeEventListener('hashchange', syncFromHash);
  }, []);

  const qrResolution = qrMember ? resolveMemberQrTarget(qrMember, siteConfig.siteUrl) : null;

  return (
    <section
      id="team"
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
              Interactive Digital Business Cards
            </p>
            <h2
              className="font-display mt-2 text-3xl font-bold sm:text-4xl"
              style={{ color: 'var(--text-primary)' }}
            >
              Meet the Minds Behind the Innovation
            </h2>
            <p
              className="mt-3 text-base leading-relaxed"
              style={{ color: 'var(--text-secondary)' }}
            >
              Three developers united by curiosity, engineering and a shared passion for building
              impactful technology.
            </p>
          </div>
        </Reveal>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {teamMembers.map((member, index) => (
            <TeamCard
              key={member.id}
              member={member}
              index={index}
              onOpenProfile={setSelectedProfile}
              onOpenQr={setQrMember}
            />
          ))}
        </div>
      </div>

      <MemberProfileModal member={selectedProfile} onClose={() => setSelectedProfile(null)} />

      {qrMember && (
        <QrCodeModal
          isOpen={Boolean(qrMember)}
          onClose={() => setQrMember(null)}
          title={`${qrMember.name} — Profile QR`}
          subtitle={`${qrMember.role} • ${siteConfig.teamName}`}
          payload={qrResolution?.configured ? qrResolution.url : null}
          displayUrl={qrResolution?.configured ? qrResolution.url : null}
          downloadFilename={`${qrMember.name.replace(/\s+/g, '-')}-QR.png`}
          unconfiguredReason={qrResolution?.reason}
          fallbackVCardPayload={buildMemberVCardQrPayload(qrMember, siteConfig.contactVisibility)}
          fallbackLabel="vCard Contact QR"
          qrMember={qrMember}
        />
      )}
    </section>
  );
}
