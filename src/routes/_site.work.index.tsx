import { createFileRoute } from "@tanstack/react-router";
import { cms } from "~/site/cms/client";
import { pageHead } from "~/site/meta";
import { WorkPage } from "~/site/pages/WorkPage";

export const Route = createFileRoute("/_site/work/")({
  loader: async () => {
    const [caseStudies, projects] = await Promise.all([
      cms.caseStudies(),
      cms.projects(),
    ]);
    return { caseStudies, projects };
  },
  head: () => pageHead({ title: "Work", path: "/work" }),
  component: function Work() {
    const data = Route.useLoaderData();
    return <WorkPage {...data} />;
  },
});
