import { copyToClipboard } from './clipboard';

export interface SharePayload {
  title: string;
  text: string;
  url: string;
}

export interface ShareResult {
  ok: boolean;
  method: 'native' | 'clipboard' | 'failed';
  message: string;
}

export async function shareContent(payload: SharePayload): Promise<ShareResult> {
  if (typeof navigator !== 'undefined' && typeof navigator.share === 'function') {
    try {
      await navigator.share({
        title: payload.title,
        text: payload.text,
        url: payload.url,
      });
      return {
        ok: true,
        method: 'native',
        message: 'Shared successfully.',
      };
    } catch (error) {
      if (error instanceof DOMException && error.name === 'AbortError') {
        return {
          ok: false,
          method: 'native',
          message: 'Share cancelled.',
        };
      }
      // Fall back to clipboard if navigator.share rejects (e.g. desktop permissions)
    }
  }

  const copied = await copyToClipboard(payload.url);
  if (copied.ok) {
    return {
      ok: true,
      method: 'clipboard',
      message: 'Link copied to clipboard.',
    };
  }

  return {
    ok: false,
    method: 'failed',
    message: copied.error ?? 'Unable to share or copy link.',
  };
}
