/// <reference types="vite-plugin-svgr/client" />
/// <reference types="vite/client" />

interface ImportMetaEnv {
  /** "drafts" in a staging build. See scripts/snapshot-drafts.ts. */
  readonly VITE_CMS_SNAPSHOT?: string;
}
