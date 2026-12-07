# TODO

## Netlify Identity / login

Login is **Netlify Identity** (GoTrue) against `/.netlify/identity` on the deployed site.

- Client: `gotrue-js` in `src/contexts/IdentityContext.tsx`.
- Base URL defaults to `https://ryancanfield.netlify.app`, or override via Sanity **site settings** field `identityUrl`.
- `loginProvider(provider)` uses Netlify Identity **external OAuth** (`loginExternalUrl`) — providers are whatever is enabled in the Netlify project (e.g. GitHub, Google).

`IdentityProvider` wraps the app in `src/routes/__root.tsx`. `useIdentityContext` is only referenced from `LogInButton.tsx`, and **LogInButton is not imported anywhere** yet — wire it up if end-user login should appear in the UI.

## Inventory

Canonical behavior is defined in [`GAMEPLAY.md`](GAMEPLAY.md).

### Wired and working

- **Store:** `src/stores/game/inventory.ts` — persisted items, `codeObtainedWithoutCodeParam`, server sync via `syncUserState`.
- **Satchel / inventory:** `InventoryModal` is the single inventory UI, opened from the header satchel icon (`PageHeader`) — grid, inspect view, delete-progress toggle.
- **Acquisition:** Items unlock via lore flow, Eryndor book/chest, portfolio pages, secret route (`wayfarers-compass`), achievements (`tarnished-key-2` at 75%), and page-socket placement (sword).
- **Sanity override:** `InventoryItemsProvider` syncs CMS `inventoryItem` docs into `getInventoryItemsLookup()` (allowlist now matches `INVENTORY_DISPLAY_ORDER` in `src/data/inventory.ts`).
- **Sanity seed:** `seedInventoryItems()` derives every CMS item document from `INVENTORY_DISPLAY_ORDER` and `INVENTORY_ITEMS`.
- **Tests:** `src/__tests__/inventory.spec.ts`, `e2e/unlock-flows.spec.ts`, `e2e/modals.spec.ts`.
