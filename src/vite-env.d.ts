/// <reference types="vite/client" />

interface ImportMetaEnv {
  /** Formspree / email form endpoint URL, e.g. https://formspree.io/f/your-id */
  readonly VITE_WISHES_ENDPOINT?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
