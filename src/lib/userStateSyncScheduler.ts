const SYNC_DELAY_MS = 100;

let pendingSync: ReturnType<typeof setTimeout> | null = null;
let syncHandler: () => Promise<void> = async () => {};

export function setUserStateSyncHandler(handler: () => Promise<void>): void {
  syncHandler = handler;
}

export function scheduleUserStateSync(): void {
  if (pendingSync) clearTimeout(pendingSync);
  pendingSync = setTimeout(() => {
    pendingSync = null;
    void syncHandler();
  }, SYNC_DELAY_MS);
}

export async function flushUserStateSync(): Promise<void> {
  if (pendingSync) {
    clearTimeout(pendingSync);
    pendingSync = null;
  }
  await syncHandler();
}

export function cancelScheduledUserStateSync(): void {
  if (!pendingSync) return;
  clearTimeout(pendingSync);
  pendingSync = null;
}
