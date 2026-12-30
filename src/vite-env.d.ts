/// <reference types="vite/client" />

interface ImportMetaEnv {
  /** Optional override for the Google Apps Script Web App URL (.../exec) */
  readonly VITE_GOOGLE_SHEET_URL?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
