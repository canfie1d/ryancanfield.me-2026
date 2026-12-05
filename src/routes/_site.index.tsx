import { createFileRoute } from "@tanstack/react-router";
import { loadHome } from "~/site/cms/home";
import { pageHead } from "~/site/meta";
import { HomePage } from "~/site/pages/HomePage";

export const Route = createFileRoute("/_site/")({
  head: () => pageHead({ path: "/" }),
  loader: () => loadHome(),
  component: function Home() {
    return <HomePage {...Route.useLoaderData()} />;
  },
});
