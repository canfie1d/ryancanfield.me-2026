import { createFileRoute, notFound, redirect } from "@tanstack/react-router";
import { legacyGameRedirect } from "~/play/paths";

/** Unknown URLs: send old game links to the playground, and show "not found" for the rest. */
export const Route = createFileRoute("/$")({
  beforeLoad: ({ location }) => {
    const target = legacyGameRedirect(location.pathname);
    if (target) throw redirect({ href: target, statusCode: 301 });
    throw notFound();
  },
});
