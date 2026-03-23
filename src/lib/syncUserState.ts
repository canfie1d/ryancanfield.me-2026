import { useUserStore } from "~/stores/user";
import { useInventoryStore } from "~/stores/inventory";
import { useGameStore } from "~/stores/game";
import { usePageSocketStore } from "~/stores/page-sockets";
import { syncGameModeFromPlacedItems } from "~/lib/sync-game-mode";
import type { UserStateBlob } from "~/types/userState";

export async function syncUserStateToServer(): Promise<void> {
  const username = useUserStore.getState().username;
  if (!username) return;

  const inventory = useInventoryStore.getState();
  const game = useGameStore.getState();
  const pageSockets = usePageSocketStore.getState();
  const signetMessage = useUserStore.getState().signetMessage;

  const payload: UserStateBlob = {
    inventory: {
      items: inventory.items,
      codeObtainedWithoutCodeParam: inventory.codeObtainedWithoutCodeParam,
    },
    gameProgress: {
      vineCut: game.vineCut,
      hadVinesCutBeforeSwitch: game.hadVinesCutBeforeSwitch,
    },
    placedItems: pageSockets.placedItems,
    signetMessage,
  };

  try {
    const res = await fetch("/api/save-user-state", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ username, ...payload }),
    });
    if (!res.ok) throw new Error(`Save failed: ${res.status}`);
  } catch {
    // Fail silently – local state is primary
  }
}

export async function loadUserState(): Promise<void> {
  const username = useUserStore.getState().username;
  if (!username) return;

  try {
    const res = await fetch(`/api/get-user-state?user=${encodeURIComponent(username)}`);
    if (!res.ok) return;

    const data = (await res.json()) as UserStateBlob;
    if (!data.inventory || !data.gameProgress) return;

    useInventoryStore.setState({
      items: data.inventory.items ?? [],
      codeObtainedWithoutCodeParam: data.inventory.codeObtainedWithoutCodeParam ?? false,
    });
    useGameStore.setState({
      vineCut: data.gameProgress.vineCut ?? {},
      hadVinesCutBeforeSwitch: data.gameProgress.hadVinesCutBeforeSwitch ?? false,
    });
    usePageSocketStore.setState({
      placedItems: data.placedItems ?? {},
    });
    useUserStore.setState({
      signetMessage: data.signetMessage ?? "",
    });

    if (data.placedItems && Object.keys(data.placedItems).length > 0) {
      syncGameModeFromPlacedItems(data.placedItems);
    }
  } catch {
    // Fail silently – keep local state
  }
}
