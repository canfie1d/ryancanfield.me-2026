# TODO

## Netlify Identity / login

Login is **Netlify Identity** (GoTrue) against `/.netlify/identity` on the deployed site.

- Client: `gotrue-js` in `src/contexts/IdentityContext.tsx`.
- Base URL defaults to `https://ryancanfield.netlify.app`, or override via Sanity **site settings** field `identityUrl`.
- `loginProvider(provider)` uses Netlify Identity **external OAuth** (`loginExternalUrl`) — providers are whatever is enabled in the Netlify project (e.g. GitHub, Google).

`IdentityProvider` wraps the app in `src/routes/__root.tsx`. `useIdentityContext` is only referenced from `LogInButton.tsx`, and **LogInButton is not imported anywhere** yet — wire it up if end-user login should appear in the UI.

## Inventory

### Wired and working

- **Store:** `src/stores/game/inventory.ts` — persisted items, `codeObtainedWithoutCodeParam`, server sync via `syncUserState`.
- **Modal:** `InventoryModal` in the header satchel icon (`PageHeader`) — grid, inspect view, delete-progress toggle.
- **Acquisition:** Items unlock via lore flow, Eryndor book/chest, portfolio pages, secret route (`wayfarers-compass`), achievements (`tarnished-key-2` at 75%), and page-socket placement (sword).
- **Sanity override:** `InventoryItemsProvider` syncs CMS `inventoryItem` docs into `getInventoryItemsLookup()` (allowlist now matches `INVENTORY_DISPLAY_ORDER` in `src/data/inventory.ts`).
- **Tests:** `src/__tests__/inventory.spec.ts`, `e2e/unlock-flows.spec.ts`, `e2e/modals.spec.ts`.

### Not yet implemented

- **`JourneySatchel` is orphaned** — `src/components/JourneySatchel/` exists but is never imported or rendered. Intended for the journey page when the user has a valid code; shows locked page items alongside collected items.
- **Locked page-item flow** — `useLockedItemsStore` (`addLocked`, `removeLocked`, `journeySatchelSeen`) is only touched by `DevPanel`. No production code calls `addLocked` or unlocks a locked item with the key. `JourneySatchel` hardcodes `"Locked. Use the key to unlock."` instead of a `uiStrings` field.
- **`inventoryButtonUse` unused** — Fetched from Sanity (`ui.inventoryButtonUse`, seeded as `"Inspect"`) but `InventoryModal` uses tap-to-inspect with no button; only `inventoryButtonBack` is used.
- **Locked items not in user-state blob** — `UserStateBlob` / `save-user-state` persist inventory, sockets, and vines but not `locked-items-storage`. If the satchel lock flow ships, decide whether locks sync server-side.
- **Sanity seed for inventory items** — `scripts/seed-sanity-content.ts` seeds UI strings but not `inventoryItem` documents; static fallbacks in `src/data/inventory.ts` are the source of truth until CMS docs exist.
