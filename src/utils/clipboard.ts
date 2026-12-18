export interface CopyResult {
  ok: boolean;
  error?: string;
}

export async function copyToClipboard(text: string): Promise<CopyResult> {
  if (!text) {
    return { ok: false, error: 'Nothing to copy.' };
  }

  try {
    if (typeof navigator !== 'undefined' && navigator.clipboard?.writeText) {
      await navigator.clipboard.writeText(text);
      return { ok: true };
    }
  } catch {
    // Fall through to execCommand fallback
  }

  try {
    if (typeof document !== 'undefined') {
      const textarea = document.createElement('textarea');
      textarea.value = text;
      textarea.setAttribute('readonly', 'true');
      textarea.style.position = 'fixed';
      textarea.style.left = '-9999px';
      textarea.style.top = '0';
      document.body.appendChild(textarea);
      textarea.focus();
      textarea.select();
      const copied = document.execCommand('copy');
      document.body.removeChild(textarea);
      if (copied) {
        return { ok: true };
      }
    }
  } catch {
    // Ignore fallback failure
  }

  return { ok: false, error: 'Clipboard access unavailable in this browser.' };
}
