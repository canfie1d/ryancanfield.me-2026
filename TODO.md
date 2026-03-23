# TODO

## Netlify Identity / login

Login is **Netlify Identity** (GoTrue) against `/.netlify/identity` on the deployed site.

- Client: `gotrue-js` in `src/contexts/IdentityContext.tsx`.
- Base URL defaults to `https://ryancanfield.netlify.app`, or override via Sanity **site settings** field `identityUrl`.
- `loginProvider(provider)` uses Netlify Identity **external OAuth** (`loginExternalUrl`) — providers are whatever is enabled in the Netlify project (e.g. GitHub, Google).

`IdentityProvider` wraps the app in `src/routes/__root.tsx`. `useIdentityContext` is only referenced from `LogInButton.tsx`, and **LogInButton is not imported anywhere** yet — wire it up if end-user login should appear in the UI.
