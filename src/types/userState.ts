import type { VineArea } from "~/stores/game";
import type { InventoryItemId } from "~/data/inventory";
import type { PlacedItems } from "~/stores/page-sockets";

export type UserStateBlob = {
  inventory: { items: InventoryItemId[]; codeObtainedWithoutCodeParam: boolean };
  gameProgress: {
    vineCut: Record<VineArea, boolean>;
    hadVinesCutBeforeSwitch: boolean;
  };
  placedItems: PlacedItems;
  signetMessage: string;
  journeyAbandoned: boolean;
  contentDiscovery: {
    viewedCaseStudyIds: string[];
    viewedArticleIds: string[];
  };
};
