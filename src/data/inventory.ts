/** Page items: unique items per page (scroll, shovel, quill, signet) */
export type PageItemId = "scroll" | "shovel" | "quill" | "signet";

export type InventoryItemId =
  | "note"
  | "key"
  | "code"
  | "wayfarers-compass"
  | PageItemId
  | "sword"
  | "sword-gem"
  | "tarnished-key-2";

export type InventoryItem = {
  id: InventoryItemId;
  name: string;
  description: string;
  icon: string;
  /** Content shown when the item is used/read */
  useContent: string;
  /** If set, this item is an add-on for another item (e.g. crown for sword) */
  addOnFor?: InventoryItemId;
};

export const INVENTORY_ITEMS: Record<
  InventoryItemId,
  Omit<InventoryItem, "id">
> = {
  note: {
    name: "Crumpled Note",
    description: "A weathered scrap of paper with faded handwriting.",
    icon: "icons/scrap-of-torn-paper.png",
    useContent:
      "The road winds on. Those who look find more than they expect. Type `cmd + option + j` if you want to know more.",
  },
  key: {
    name: "Tarnished Key",
    description: "An old brass key. It might unlock something.",
    icon: "icons/tarnished-key-1.png",
    useContent:
      "The key fits nothing here–but perhaps it opens a door elsewhere. The README holds secrets for the curious.",
  },
  code: {
    name: "Code Snippet",
    description: "A printout of code, perhaps from a README.",
    icon: "icons/torn-page.png",
    useContent:
      "// The source is the destination\n// https://github.com/canfie1d/ryancanfield.me-2026/blob/main/README.md",
  },
  "wayfarers-compass": {
    name: "Wayfarer's Compass",
    description: "Glass cracked, needle true—a memento for those who read the road in figures.",
    icon: "icons/broken-compass.png",
    useContent:
      "The casing shattered somewhere on a long walk, but the hand still finds north. The same count that brought you here answers when the journey asks you to speak it in the old boxes.",
  },
  scroll: {
    name: "Rolled Scroll",
    description: "A weathered scroll that reveals the path. Place it in its socket on the journey page to unlock.",
    icon: "icons/old-rolled-scroll.png",
    useContent:
      "The scroll holds the way. Place it in the About socket on the journey page to unlock the game mode.",
  },
  shovel: {
    name: "Gilded Spade",
    description: "A worn spade forged from victories. Place it in its socket on the journey page to unlock.",
    icon: "icons/golden-spade.png",
    useContent:
      "The spade remembers every triumph. Place it in the Work socket on the journey page to unlock the game mode.",
  },
  quill: {
    name: "Raven's Quill",
    description: "A feather quill from the hand of a scribe. Place it in its socket on the journey page to unlock.",
    icon: "icons/black-ravens-feather-quill.png",
    useContent:
      "The quill holds stories. Place it in the Writing socket on the journey page to unlock the game mode.",
  },
  signet: {
    name: "Red Signet",
    description: "A personal mark that bridges distances. Place it in its socket on the journey page to unlock.",
    icon: "icons/signet-ring.png",
    useContent:
      "The red signet connects those who reach out. Place it in the Contact socket on the journey page to unlock the game mode.",
  },
  sword: {
    name: "Blade of Eryndor",
    description: "A gleaming sword earned by activating all game modes. Wield it well.",
    icon: "icons/curved-blade-sword.png",
    useContent:
      "The blade hums with purpose. With all paths walked, you've proven yourself ready. Your cursor becomes your weapon.",
  },
  "sword-gem": {
    name: "Eryndor Gem",
    description: "A precious gem that adorns the Blade of Eryndor.",
    icon: "icons/large-green-gem.png",
    useContent:
      "The gem catches the light. Use it from the theme menu to return to Eryndor.",
    addOnFor: "sword",
  },
  "tarnished-key-2": {
    name: "Elder Key",
    description:
      "An ancient key worn smooth by time. Something about it feels familiar — and purposeful.",
    icon: "icons/tarnished-key-2.png",
    useContent:
      "The key hums faintly. It belongs somewhere close. Try the logo — the mark that has watched over everything.",
  },
};

/** useContent shown when Code Snippet was obtained without ?code=true in URL */
export const CODE_SNIPPET_USE_CONTENT_WITHOUT_CODE_PARAM =
  "The URL is missing something that enables the linking book. Add ?code=true and retrace your steps.\n\n// The source is the destination\n// https://github.com/canfie1d/ryancanfield.me-2026/blob/main/README.md";

/** Parchment color applied to the Rolled Scroll icon wherever it is displayed */
export const SCROLL_PARCHMENT_COLOR = "#f5e6d3";

/** Display order for inventory items (add-ons follow their parent) */
export const INVENTORY_DISPLAY_ORDER: InventoryItemId[] = [
  "note",
  "key",
  "code",
  "wayfarers-compass",
  "scroll",
  "shovel",
  "quill",
  "signet",
  "sword",
  "sword-gem",
  "tarnished-key-2",
];

export const SOCKET_PAGES = ["about", "work", "writing", "contact"] as const;
export type SocketPage = (typeof SOCKET_PAGES)[number];

export const PAGE_ITEM_FOR_SOCKET: Record<SocketPage, PageItemId> = {
  about: "scroll",
  work: "shovel",
  writing: "quill",
  contact: "signet",
};

/** Maps page item IDs to their socket for color lookup */
export const SOCKET_FOR_PAGE_ITEM: Record<PageItemId, SocketPage> = {
  scroll: "about",
  shovel: "work",
  quill: "writing",
  signet: "contact",
};
