import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { beforeEach, describe, expect, it } from 'vitest';
import { App } from '../App';

describe('GLAdiators Coders Portfolio UI', () => {
  beforeEach(() => {
    window.localStorage.clear();
    document.documentElement.className = 'dark';
  });

  it('renders navigation, hero highlights, all 3 developers, and BorderGuard AI sections', () => {
    render(<App />);

    expect(screen.getAllByText('GLAdiators Coders').length).toBeGreaterThan(0);
    expect(
      screen.getByRole('heading', { level: 1, name: /Three Minds\. One Vision\./i }),
    ).toBeInTheDocument();
    expect(screen.getByText('Developers')).toBeInTheDocument();
    expect(screen.getByText('Featured Project')).toBeInTheDocument();
    expect(screen.getByText('Shared Vision')).toBeInTheDocument();

    // All three team cards exist
    const prateekCard = document.getElementById('member-prateek-tiwari')!;
    const devanshCard = document.getElementById('member-devansh-maheshwari')!;
    const anandCard = document.getElementById('member-anand-rawat')!;

    expect(prateekCard).toBeInTheDocument();
    expect(devanshCard).toBeInTheDocument();
    expect(anandCard).toBeInTheDocument();

    // Missing email and portfolio actions are hidden for Anand Rawat
    expect(within(anandCard).queryByRole('link', { name: /send email/i })).not.toBeInTheDocument();
    expect(within(anandCard).queryByRole('link', { name: /portfolio/i })).not.toBeInTheDocument();

    // Portfolio link is visible only for Devansh Maheshwari
    expect(
      within(devanshCard).getByRole('link', {
        name: /open devansh maheshwari's personal portfolio/i,
      }),
    ).toHaveAttribute('href', 'https://devanshmaheshwari.vercel.app/');
    expect(within(prateekCard).queryByRole('link', { name: /portfolio/i })).not.toBeInTheDocument();

    // Project demo and repo links
    expect(screen.getByRole('link', { name: /launch live demo/i })).toHaveAttribute(
      'href',
      'https://borderguard-ai-omega.vercel.app/',
    );
    expect(screen.getByRole('link', { name: /view source code/i })).toHaveAttribute(
      'href',
      'https://github.com/AnandRawat11/borderGuard-AI',
    );
  });

  it('toggles dark/light theme and persists selection in localStorage', async () => {
    const user = userEvent.setup();
    render(<App />);

    const toggleBtn = screen.getByRole('button', { name: /switch to light theme/i });
    await user.click(toggleBtn);

    expect(document.documentElement.classList.contains('light')).toBe(true);
    expect(window.localStorage.getItem('gladiators-theme')).toBe('light');

    const backToDarkBtn = screen.getByRole('button', { name: /switch to dark theme/i });
    await user.click(backToDarkBtn);
    expect(document.documentElement.classList.contains('dark')).toBe(true);
    expect(window.localStorage.getItem('gladiators-theme')).toBe('dark');
  });

  it('filters BorderGuard AI technology cards by category and toggles details', async () => {
    const user = userEvent.setup();
    render(<App />);

    const techSection = within(document.getElementById('technologies')!);
    const aiTab = techSection.getByRole('tab', { name: 'AI & Vision' });
    await user.click(aiTab);
    expect(techSection.getByText('YOLOv8, ONNX Runtime')).toBeInTheDocument();
    expect(techSection.queryByText('Supabase PostgreSQL')).not.toBeInTheDocument();

    const allTab = techSection.getByRole('tab', { name: 'All' });
    await user.click(allTab);
    expect(techSection.getByText('Supabase PostgreSQL')).toBeInTheDocument();
  });

  it('opens and closes accessible member profile modal with Escape key', async () => {
    const user = userEvent.setup();
    render(<App />);

    const viewProfileBtn = screen.getByRole('button', {
      name: /view full profile for prateek tiwari/i,
    });
    await user.click(viewProfileBtn);

    const dialog = await screen.findByRole('dialog');
    expect(within(dialog).getByText('Prateek Tiwari')).toBeInTheDocument();
    expect(within(dialog).getByText('Save Contact (.vcf)')).toBeInTheDocument();

    await user.keyboard('{Escape}');
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
  });

  it('opens and closes mobile navigation drawer', async () => {
    const user = userEvent.setup();
    render(<App />);

    const menuBtn = screen.getByRole('button', { name: /open navigation menu/i });
    await user.click(menuBtn);

    const drawer = await screen.findByRole('dialog', { name: /mobile navigation/i });
    expect(within(drawer).getByText('Download Portfolio PDF')).toBeInTheDocument();

    await user.click(within(drawer).getByRole('button', { name: /close navigation menu/i }));
    expect(screen.queryByRole('dialog', { name: /mobile navigation/i })).not.toBeInTheDocument();
  });
});
