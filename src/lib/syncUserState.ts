import { INVENTORY_DISPLAY_ORDER, type InventoryItemId } from "~/data/inventory";
import { syncGameModeFromPlacedItems } from "~/lib/sync-game-mode";
import { setUserStateSyncHandler } from "~/lib/userStateSyncScheduler";
import { useContentDiscoveryStore } from "~/stores/content-discovery";
import { useGameStore } from "~/stores/game";
import { useInventoryStore } from "~/stores/inventory";
import { usePageSocketStore } from "~/stores/page-sockets";
import { useUserStore } from "~/stores/user";
import type { UserStateBlob } from "~/types/userState";

const INVENTORY_ITEM_IDS = new Set<InventoryItemId>(INVENTORY_DISPLAY_ORDER);

function buildUserStateBlob(): UserStateBlob {
  const inventory = useInventoryStore.getState();
  const game = useGameStore.getState();
  const pageSockets = usePageSocketStore.getState();
  const user = useUserStore.getState();
  const discovery = useContentDiscoveryStore.getState();

  return {
    inventory: {
      items: inventory.items,
      codeObtainedWithoutCodeParam: inventory.codeObtainedWithoutCodeParam,
    },
    gameProgress: {
      vineCut: game.vineCut,
      hadVinesCutBeforeSwitch: game.hadVinesCutBeforeSwitch,
    },
    placedItems: pageSockets.placedItems,
    signetMessage: user.signetMessage,
    journeyAbandoned: user.journeyAbandoned,
    contentDiscovery: {
      viewedCaseStudyIds: discovery.viewedCaseStudyIds,
      viewedArticleIds: discovery.viewedArticleIds,
    },
  };
}

function hasLocalProgress(): boolean {
  const { items, codeObtainedWithoutCodeParam } = useInventoryStore.getState();
  const { placedItems } = usePageSocketStore.getState();
  const { vineCut, hadVinesCutBeforeSwitch } = useGameStore.getState();
  const { signetMessage, journeyAbandoned } = useUserStore.getState();
  const { viewedArticleIds, viewedCaseStudyIds } = useContentDiscoveryStore.getState();

  return (
    items.length > 0 ||
    codeObtainedWithoutCodeParam ||
    Object.keys(placedItems).length > 0 ||
    Object.values(vineCut).some(Boolean) ||
    hadVinesCutBeforeSwitch ||
    Boolean(signetMessage) ||
    journeyAbandoned ||
    viewedArticleIds.length > 0 ||
    viewedCaseStudyIds.length > 0
  );
}

function sanitizeInventory(data: UserStateBlob): InventoryItemId[] {
  const placedIds = new Set<InventoryItemId>(Object.values(data.placedItems ?? {}));
  return Array.from(
    new Set(
      (data.inventory.items ?? []).filter(
        (id): id is InventoryItemId => INVENTORY_ITEM_IDS.has(id) && !placedIds.has(id),
      ),
    ),
  );
}

export async function syncUserStateToServer(): Promise<void> {
  const username = useUserStore.getState().username;
  if (!username) return;

  try {
    const response = await fetch("/api/save-user-state", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ username, ...buildUserStateBlob() }),
    });
    if (!response.ok) throw new Error(`Save failed: ${response.status}`);
  } catch {
    // Local state is authoritative when remote persistence is unavailable.
  }
}

/**
 * Loads remote progress only when this browser has no gameplay progress.
 * Local state is primary; the remote blob is recovery data for a fresh browser.
 */
export async function loadUserState(): Promise<void> {
  const username = useUserStore.getState().username;
  if (!username || hasLocalProgress()) return;

  try {
    const response = await fetch(`/api/get-user-state?user=${encodeURIComponent(username)}`);
    if (!response.ok) return;

    const data = (await response.json()) as UserStateBlob;
    if (!data.inventory || !data.gameProgress) return;

    useInventoryStore.setState({
      items: sanitizeInventory(data),
      codeObtainedWithoutCodeParam: data.inventory.codeObtainedWithoutCodeParam ?? false,
    });
    useGameStore.setState({
      vineCut: data.gameProgress.vineCut ?? {},
      hadVinesCutBeforeSwitch: data.gameProgress.hadVinesCutBeforeSwitch ?? false,
    });
    usePageSocketStore.setState({ placedItems: data.placedItems ?? {} });
    useUserStore.setState({
      signetMessage: data.signetMessage ?? "",
      journeyAbandoned: data.journeyAbandoned ?? false,
    });
    useContentDiscoveryStore.setState({
      viewedCaseStudyIds: data.contentDiscovery?.viewedCaseStudyIds ?? [],
      viewedArticleIds: data.contentDiscovery?.viewedArticleIds ?? [],
    });
    syncGameModeFromPlacedItems(data.placedItems ?? {});
  } catch {
    // Keep local state when lookup fails.
  }
}

setUserStateSyncHandler(syncUserStateToServer);
