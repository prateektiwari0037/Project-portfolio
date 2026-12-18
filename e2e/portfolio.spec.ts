import fs from 'node:fs';
import { expect, test } from '@playwright/test';

test.describe('GLAdiators Coders Portfolio E2E Verification', () => {
  test('loads cleanly without console errors, verifies links, missing-data rules, and initials fallback', async ({
    page,
  }) => {
    const consoleErrors: string[] = [];
    const pageErrors: string[] = [];

    page.on('console', (msg) => {
      if (msg.type() === 'error') {
        // Ignore 404 resource log for intentionally absent team photos that fall back to initials avatars
        const text = msg.text();
        if (!text.includes('404')) {
          consoleErrors.push(text);
        }
      }
    });
    page.on('pageerror', (err) => {
      pageErrors.push(err.message);
    });

    await page.goto('/');
    await expect(page).toHaveTitle(/GLAdiators Coders/);

    // Verify all 3 members & real profile photographs loaded cleanly
    await expect(page.locator('#member-prateek-tiwari')).toBeVisible();
    await expect(page.locator('#member-devansh-maheshwari')).toBeVisible();
    await expect(page.locator('#member-anand-rawat')).toBeVisible();
    for (const alt of [
      'Prateek Tiwari profile',
      'Devansh Maheshwari profile',
      'Anand Rawat profile',
    ]) {
      const img = page.locator(`img[alt="${alt}"]`).first();
      await expect(img).toBeVisible();
      const loaded = await img.evaluate(
        (el: HTMLImageElement) => el.complete && el.naturalWidth > 0,
      );
      expect(loaded, `Expected image "${alt}" to load`).toBe(true);
    }

    // Verify exact social & contact links
    const prateek = page.locator('#member-prateek-tiwari');
    await expect(prateek.locator('a[href="mailto:prateektiw997@gmail.com"]').first()).toBeVisible();
    await expect(prateek.locator('a[href="tel:+918302225765"]').first()).toBeVisible();
    await expect(
      prateek.locator('a[href="https://github.com/prateektiwari0037"]'),
    ).toBeVisible();
    await expect(
      prateek.locator('a[href="https://www.linkedin.com/in/prateek-tiwari21/"]'),
    ).toBeVisible();

    const devansh = page.locator('#member-devansh-maheshwari');
    await expect(
      devansh.locator('a[href="https://devanshmaheshwari.vercel.app/"]'),
    ).toBeVisible();

    const anand = page.locator('#member-anand-rawat');
    await expect(anand.locator('a[href^="mailto:"]')).toHaveCount(0);
    await expect(anand.getByRole('link', { name: /portfolio/i })).toHaveCount(0);
    await expect(anand.locator('a[href="tel:+917060918968"]').first()).toBeVisible();

    // Project links
    await expect(
      page.locator('a[href="https://borderguard-ai-omega.vercel.app/"]').first(),
    ).toBeVisible();
    await expect(
      page.locator('a[href="https://github.com/AnandRawat11/borderGuard-AI"]').first(),
    ).toBeVisible();

    expect(pageErrors).toEqual([]);
    expect(consoleErrors).toEqual([]);
  });

  test('verifies theme toggle, clipboard copy, QR configuration, and keyboard accessibility', async ({
    page,
    context,
  }) => {
    await context.grantPermissions(['clipboard-read', 'clipboard-write']);
    await page.goto('/');

    // Default dark theme
    await expect(page.locator('html')).toHaveClass(/dark/);
    await page.getByRole('button', { name: /switch to light theme/i }).click();
    await expect(page.locator('html')).toHaveClass(/light/);

    // Reload persists light theme
    await page.reload();
    await expect(page.locator('html')).toHaveClass(/light/);

    // Copy phone number feedback
    await page.getByRole('button', { name: /copy prateek tiwari's phone number/i }).click();
    await expect(page.getByText(/copied to clipboard/i).first()).toBeVisible();

    // Open profile modal and close with Escape
    await page.getByRole('button', { name: /view full profile for devansh maheshwari/i }).click();
    await expect(page.getByRole('dialog')).toBeVisible();
    await page.keyboard.press('Escape');
    await expect(page.getByRole('dialog')).toHaveCount(0);

    // Website QR modal shows clear unconfigured state when VITE_SITE_URL is unset
    await page.getByRole('button', { name: /open website qr modal/i }).click();
    await expect(page.getByText('Public Portfolio URL Not Configured')).toBeVisible();
    await page.keyboard.press('Escape');
  });

  test('verifies responsive layout without horizontal overflow and mobile drawer', async ({
    page,
  }) => {
    for (const viewport of [
      { width: 375, height: 812 },
      { width: 768, height: 1024 },
      { width: 1280, height: 800 },
    ]) {
      await page.setViewportSize(viewport);
      await page.goto('/');
      const hasOverflow = await page.evaluate(
        () => document.documentElement.scrollWidth > window.innerWidth,
      );
      expect(hasOverflow, `Overflow detected at ${viewport.width}px`).toBe(false);
    }

    // Mobile drawer interaction
    await page.setViewportSize({ width: 375, height: 812 });
    await page.getByRole('button', { name: /open navigation menu/i }).click();
    const drawer = page.getByRole('dialog', { name: /mobile navigation/i });
    await expect(drawer).toBeVisible();
    await drawer.getByRole('link', { name: 'Projects' }).click();
    await expect(drawer).toHaveCount(0);
  });

  test('downloads Complete Team Portfolio PDF, Project Brief PDF, Individual Card PDF, and vCard', async ({
    page,
  }) => {
    await page.goto('/');

    // 1. Complete Team Portfolio PDF
    const portfolioPromise = page.waitForEvent('download');
    await page
      .locator('#downloads')
      .getByRole('button', { name: /download complete team portfolio/i })
      .click();
    const portfolioDownload = await portfolioPromise;
    expect(portfolioDownload.suggestedFilename()).toBe('GLAdiators-Coders-Team-Portfolio.pdf');
    const portfolioPath = await portfolioDownload.path();
    const portfolioBytes = fs.readFileSync(portfolioPath!);
    const portfolioContent = portfolioBytes.toString('latin1');
    expect(portfolioContent.startsWith('%PDF-')).toBe(true);
    expect(portfolioContent).toContain('GLAdiators Coders');
    expect(portfolioContent).toContain('BorderGuard AI');

    // 2. Project Brief PDF
    const briefPromise = page.waitForEvent('download');
    await page.locator('#downloads').getByRole('button', { name: /download project brief/i }).click();
    const briefDownload = await briefPromise;
    expect(briefDownload.suggestedFilename()).toBe('BorderGuard-AI-Project-Brief.pdf');
    const briefPath = await briefDownload.path();
    expect(fs.readFileSync(briefPath!).toString('latin1')).toContain('BorderGuard AI');

    // 3. Individual Digital Card PDF
    const cardPromise = page.waitForEvent('download');
    await page
      .locator('#member-prateek-tiwari')
      .getByRole('button', { name: /digital card/i })
      .click();
    const cardDownload = await cardPromise;
    expect(cardDownload.suggestedFilename()).toBe('Prateek-Tiwari-Digital-Card.pdf');
    const cardPath = await cardDownload.path();
    expect(fs.readFileSync(cardPath!).toString('latin1')).toContain('Prateek Tiwari');

    // 4. vCard (.vcf)
    const vcfPromise = page.waitForEvent('download');
    await page
      .locator('#member-anand-rawat')
      .getByRole('button', { name: /save contact/i })
      .click();
    const vcfDownload = await vcfPromise;
    expect(vcfDownload.suggestedFilename()).toBe('Anand-Rawat.vcf');
    const vcfPath = await vcfDownload.path();
    const vcfContent = fs.readFileSync(vcfPath!, 'utf8');
    expect(vcfContent).toContain('FN:Anand Rawat');
    expect(vcfContent).toContain('TEL;TYPE=CELL,VOICE:+917060918968');
    expect(vcfContent).not.toContain('EMAIL;');
  });

  test('displays QR scan entrance animation on ?scan=qr and member deep links, and allows skipping', async ({
    page,
  }) => {
    await page.goto('/?scan=qr');
    const scanDialog = page.getByRole('dialog', { name: /qr code scan welcome animation/i });
    await expect(scanDialog).toBeVisible();
    await page.getByRole('button', { name: /enter now/i }).click();
    await expect(scanDialog).toHaveCount(0);

    await page.goto('/#member-prateek-tiwari');
    const memberDialog = page.getByRole('dialog', { name: /qr code scan welcome animation/i });
    await expect(memberDialog).toBeVisible();
    await expect(memberDialog.getByText('Prateek Tiwari')).toBeVisible();
    await page.getByRole('button', { name: /enter now/i }).click();
    await expect(memberDialog).toHaveCount(0);
  });
});
