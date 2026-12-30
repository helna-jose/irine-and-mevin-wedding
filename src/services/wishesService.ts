import { weddingConfig } from '../config/weddingConfig';

export interface WishPayload {
  name: string;
  message: string;
}

export interface WishResult {
  ok: boolean;
  /** True when the Google Apps Script Web App URL has not been added yet. */
  isPreviewOnly: boolean;
  feedback: string;
  wish: WishPayload;
}

interface SheetScriptResponse {
  ok?: boolean;
  error?: string;
}

/**
 * Set `wishes.googleSheetScriptUrl` in `src/config/weddingConfig.ts`
 * (or `VITE_GOOGLE_SHEET_URL` in Vercel Environment Variables) to the
 * deployed Google Apps Script Web App URL ending in `/exec`.
 */
const ENV_URL = import.meta.env.VITE_GOOGLE_SHEET_URL?.trim() || '';
const CONFIG_URL = weddingConfig.wishes.googleSheetScriptUrl?.trim() || '';
const SHEET_SCRIPT_URL = ENV_URL || CONFIG_URL;

export function isGoogleSheetConfigured(): boolean {
  return SHEET_SCRIPT_URL.length > 0;
}

export async function sendWish(wish: WishPayload): Promise<WishResult> {
  if (!isGoogleSheetConfigured()) {
    await new Promise((resolve) => setTimeout(resolve, 450));
    return {
      ok: true,
      isPreviewOnly: true,
      feedback:
        'Your wish looks lovely! The Google Sheet link is not connected yet, so this message was not saved.',
      wish,
    };
  }

  let response: Response;
  try {
    // Use text/plain so browsers skip CORS preflight OPTIONS requests,
    // which Google Apps Script Web Apps do not handle directly.
    response = await fetch(SHEET_SCRIPT_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'text/plain;charset=utf-8',
      },
      body: JSON.stringify({
        name: wish.name,
        message: wish.message,
      }),
    });
  } catch {
    throw new Error(
      'Unable to save your wish right now. Please check your connection and try again.'
    );
  }

  if (!response.ok) {
    throw new Error(
      'We could not save your wish right now. Please try again in a moment.'
    );
  }

  let payload: SheetScriptResponse | null = null;
  try {
    payload = (await response.json()) as SheetScriptResponse;
  } catch {
    payload = null;
  }

  if (payload && payload.ok === false) {
    throw new Error(
      payload.error || 'We could not save your wish right now. Please try again.'
    );
  }

  return {
    ok: true,
    isPreviewOnly: false,
    feedback:
      'Your heartfelt wish has been saved for Irine & Mevin. Thank you for blessing their new journey!',
    wish,
  };
}
