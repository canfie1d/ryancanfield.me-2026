# Gameplay Contract

This document is the source of truth for the playground game's (`/play`) user-visible behavior.
Code, content, persistence, and tests must agree with it.

## Identity and progress

- A username is a lookup key for saved progress, not a security boundary.
- Anyone who knows a username may load that progress. This is acceptable for this application.
- Only this site may save, add to, or delete progress. Write endpoints refuse other origins,
  usernames outside `[A-Za-z0-9_-]{1,64}`, and bodies over 16 KB (`src/server/gameWrites.ts`).
- Local progress remains usable when remote persistence is unavailable.
- Loading saved progress must not silently replace newer local progress with an older snapshot.

## Inventory and satchel

- “Satchel” and “inventory” name the same feature.
- `InventoryModal` is the canonical inventory UI.
- A collected page item is in exactly one location: the inventory or its page socket.
- Placing an item moves it from inventory to its socket.
- Removing an item moves it back to inventory.
- Empty visual slots are presentation only; they are not separate inventory state.

## Journey rewards

- `reward_determination` means the journey code was entered successfully.
- `eryndor_mode` means the chest was completed and the Eryndor theme was unlocked.
- Filling all four page sockets permanently earns `wield` and the sword.
- Earned inventory rewards and achievements are not revoked when a socket is later emptied.
- The Elder Key milestone requires Eryndor completion, not merely entering the journey code.

## Routes

- Game routes are intentionally discoverable.
- A visitor who guesses or enters a game URL directly may view it.
- Inventory, socket state, and achievements do not guard game-route access.
- Progress prerequisites may still control interactions and rewards within a route.

## Reset

- Deleting progress clears every gameplay state that can affect a future journey.
- Resetting page sockets returns placed page items before the inventory is cleared.
- A reset is persisted as one coherent final snapshot.
- `journeyAbandoned` intentionally prevents starting the journey again for the same saved progress.

## Change discipline

Every gameplay change must update or add tests for the relevant rule above. If intended
behavior changes, update this contract first so implementation and test changes share one
explicit target.
