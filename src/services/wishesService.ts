import { weddingConfig } from '../config/weddingConfig';

export interface WishPayload {
  name: string;
  message: string;
}

export interface WishResult {
  ok: boolean;
  /** True when no live email endpoint is configured yet (preview mode). */
  isPreviewOnly: boolean;
  feedback: string;
  wish: WishPayload;
}

/**
 * Email delivery endpoint (Formspree recommended — e.g. https://formspree.io/f/xxxxxxxx).
 * Set `VITE_WISHES_ENDPOINT` in `.env` / Vercel Environment Variables, OR paste the
 * Formspree URL directly into `weddingConfig.wishes.endpoint`.
 */
const ENV_ENDPOINT = import.meta.env.VITE_WISHES_ENDPOINT?.trim() || '';
const CONFIG_ENDPOINT = weddingConfig.wishes.endpoint?.trim() || '';
const WISHES_ENDPOINT = ENV_ENDPOINT || CONFIG_ENDPOINT;

export function isWishesEmailConfigured(): boolean {
  return WISHES_ENDPOINT.length > 0;
}

/** Builds a clean mailto fallback link addressed to both couple email IDs */
export function buildMailtoFallbackUrl(wish: WishPayload): string {
  const recipients = [
    weddingConfig.wishes.primaryEmail?.trim(),
    weddingConfig.wishes.ccEmail?.trim(),
  ]
    .filter(Boolean)
    .join(',');

  const subject = encodeURIComponent(
    `Wedding Wish from ${wish.name || 'a Guest'} — Irine & Mevin`
  );
  const body = encodeURIComponent(
    `Dear Irine & Mevin,\n\n${wish.message}\n\nWith love,\n${wish.name}`
  );

  return `mailto:${recipients}?subject=${subject}&body=${body}`;
}

export async function sendWish(wish: WishPayload): Promise<WishResult> {
  if (!isWishesEmailConfigured()) {
    await new Promise((resolve) => setTimeout(resolve, 450));
    return {
      ok: true,
      isPreviewOnly: true,
      feedback:
        'Your wish looks lovely! Direct email delivery needs a Formspree link to send automatically—you can also tap "Send via Email App" below.',
      wish,
    };
  }

  let response: Response;
  try {
    response = await fetch(WISHES_ENDPOINT, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify({
        name: wish.name,
        message: wish.message,
        _subject: `Wedding Wish from ${wish.name} — Irine & Mevin`,
      }),
    });
  } catch {
    throw new Error(
      'Unable to reach the mail service right now. Please try again in a moment, or tap "Send via Email App" below.'
    );
  }

  if (!response.ok) {
    throw new Error(
      'We could not deliver your wish right now. Please try again in a moment, or tap "Send via Email App" below.'
    );
  }

  return {
    ok: true,
    isPreviewOnly: false,
    feedback:
      'Your heartfelt wish has been sent to Irine & Mevin. Thank you for blessing their new journey!',
    wish,
  };
}
