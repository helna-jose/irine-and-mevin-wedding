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

interface FormSubmitResponse {
  success?: boolean | string;
  message?: string;
}

/**
 * Defaults to FormSubmit using the couple's emails in `weddingConfig.wishes`.
 * Can also be overridden anytime via `VITE_WISHES_ENDPOINT` (e.g. Formspree).
 */
const ENV_ENDPOINT = import.meta.env.VITE_WISHES_ENDPOINT?.trim() || '';
const PRIMARY_EMAIL = weddingConfig.wishes.primaryEmail?.trim() || '';
const CC_EMAIL = weddingConfig.wishes.ccEmail?.trim() || '';

const WISHES_ENDPOINT =
  ENV_ENDPOINT ||
  (PRIMARY_EMAIL
    ? `https://formsubmit.co/ajax/${encodeURIComponent(PRIMARY_EMAIL)}`
    : '');

const IS_FORMSUBMIT = !ENV_ENDPOINT && WISHES_ENDPOINT.includes('formsubmit.co');

export function isWishesEmailConfigured(): boolean {
  return WISHES_ENDPOINT.length > 0;
}

export async function sendWish(wish: WishPayload): Promise<WishResult> {
  if (!isWishesEmailConfigured()) {
    await new Promise((resolve) => setTimeout(resolve, 600));
    return {
      ok: true,
      isPreviewOnly: true,
      feedback:
        'Your wish looks wonderful! Email delivery is not connected yet, so this message was not emailed.',
      wish,
    };
  }

  const body: Record<string, string> = {
    Name: wish.name,
    'Wish / Prayer': wish.message,
    _subject: `Wedding Wish from ${wish.name} — Irine & Mevin`,
  };

  if (IS_FORMSUBMIT) {
    if (CC_EMAIL) {
      body._cc = CC_EMAIL;
    }
    body._template = 'table';
    body._captcha = 'false';
  }

  const response = await fetch(WISHES_ENDPOINT, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Accept: 'application/json',
    },
    body: JSON.stringify(body),
  });

  let payload: FormSubmitResponse | null = null;
  try {
    payload = (await response.json()) as FormSubmitResponse;
  } catch {
    payload = null;
  }

  const explicitlyFailed =
    payload !== null &&
    (payload.success === false || payload.success === 'false');

  if (!response.ok || explicitlyFailed) {
    const serverMsg = payload?.message?.toLowerCase() || '';
    if (serverMsg.includes('activat')) {
      throw new Error(
        'Email delivery needs one-time activation. Please check Irine’s inbox and click "Activate Form" from FormSubmit, then try again.'
      );
    }
    throw new Error(
      'We could not deliver your wish right now. Please try again in a moment.'
    );
  }

  return {
    ok: true,
    isPreviewOnly: false,
    feedback:
      'Your heartfelt wish has been sent to Irine & Mevin’s inbox. Thank you for blessing their new journey!',
    wish,
  };
}
