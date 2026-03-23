import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";
import { getSSRSafeStorage } from "~/lib/ssrStorage";

/**
 * Cursor state for Eryndor game mode.
 * - codeSnippetCursorActive: TEXT SELECT cursor until code snippet is used on book
 */
type CursorState = {
  codeSnippetCursorActive: boolean;
  setCodeSnippetCursorActive: (active: boolean) => void;
};

export type CursorInputs = {
  eryndorActive: boolean;
  hasSword: boolean;
  /** When true, sword cursor shows (except on chest where key cursor overrides) */
  hasKey: boolean;
  hasSwordGem: boolean;
  codeSnippetCursorActive: boolean;
  /** Elder Key cursor — active outside Eryndor mode once the item is in inventory */
  hasTarnishedKey2: boolean;
};

/** Cursor class names in priority order (later overrides earlier in CSS). */
export const CURSOR_CLASSES = [
  "eryndorThemeActive",
  "swordCursorActive",
  "keyCursorActive",
  "swordGemCursorActive",
  "codeSnippetCursorActive",
  "tarnishedKey2CursorActive",
] as const;

/**
 * Returns cursor class names to apply based on Eryndor state and inventory.
 *
 * Eryndor cursors (require eryndorActive):
 *   Priority: codeSnippet > swordGem > sword > eryndor base
 *   Key cursor is applied only on the chest button when hovering (see Eryndor.tsx).
 *
 * Elder Key cursor (requires !eryndorActive):
 *   Active when hasTarnishedKey2 and NOT in Eryndor mode/page.
 *   Sword cursor only applies once the sword is in inventory.
 */
export function getCursorClasses(inputs: CursorInputs): string[] {
  const {
    eryndorActive,
    hasSword,
    hasKey,
    hasSwordGem,
    codeSnippetCursorActive,
    hasTarnishedKey2,
  } = inputs;

  if (!eryndorActive) {
    return hasTarnishedKey2 ? ["tarnishedKey2CursorActive"] : [];
  }

  return [
    "eryndorThemeActive",
    (hasSword || hasKey) && "swordCursorActive",
    hasSwordGem && "swordGemCursorActive",
    codeSnippetCursorActive && "codeSnippetCursorActive",
  ].filter(Boolean) as string[];
}

export const useCursorStore = create<CursorState>()(
  persist(
    (set) => ({
      codeSnippetCursorActive: false,
      setCodeSnippetCursorActive: (active) =>
        set({ codeSnippetCursorActive: active }),
    }),
    {
      name: "cursor-storage",
      storage: createJSONStorage(getSSRSafeStorage),
      partialize: (state) => ({
        codeSnippetCursorActive: state.codeSnippetCursorActive,
      }),
    }
  )
);
