import { createFileRoute } from "@tanstack/react-router";
import { cms } from "~/site/cms/client";
import { pageHead } from "~/site/meta";
import { ExperiencePage } from "~/site/pages/ExperiencePage";

export const Route = createFileRoute("/_site/experience")({
  loader: () => cms.roles(),
  head: () => pageHead({ title: "Experience", path: "/experience" }),
  component: function Experience() {
    return <ExperiencePage roles={Route.useLoaderData()} />;
  },
});
