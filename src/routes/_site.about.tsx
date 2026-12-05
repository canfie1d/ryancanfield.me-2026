import { createFileRoute } from "@tanstack/react-router";
import { cms } from "~/site/cms/client";
import { pageHead } from "~/site/meta";
import { AboutPage } from "~/site/pages/AboutPage";

export const Route = createFileRoute("/_site/about")({
  loader: () => cms.profile(),
  head: () => pageHead({ title: "About", path: "/about" }),
  component: function About() {
    return <AboutPage profile={Route.useLoaderData()} />;
  },
});
