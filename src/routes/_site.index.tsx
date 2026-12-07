import { createFileRoute } from "@tanstack/react-router";
import { loadHome } from "~/site/cms/home";
import { pageHead, PERSON_JSON_LD } from "~/site/meta";
import { HomePage } from "~/site/pages/HomePage";

export const Route = createFileRoute("/_site/")({
  head: () => ({
    ...pageHead({ path: "/" }),
    scripts: [{ type: "application/ld+json", children: PERSON_JSON_LD }],
  }),
  loader: () => loadHome(),
  component: function Home() {
    return <HomePage {...Route.useLoaderData()} />;
  },
});
