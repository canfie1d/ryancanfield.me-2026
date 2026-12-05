import { createFileRoute, notFound } from "@tanstack/react-router";
import { cms } from "~/site/cms/client";
import { SiteMessage } from "~/site/components/SiteMessage";
import { pageHead } from "~/site/meta";
import { ProjectPage } from "~/site/pages/ProjectPage";

export const Route = createFileRoute("/_site/projects/$slug")({
  loader: async ({ params }) => {
    const project = await cms.project(params.slug);
    if (!project) throw notFound();
    return project;
  },
  head: ({ loaderData, params }) =>
    pageHead({
      title: loaderData?.title,
      description: loaderData?.cardSummary,
      path: `/projects/${params.slug}`,
    }),
  notFoundComponent: () => (
    <SiteMessage
      title="Page not found"
      message="That page does not exist, or it has moved."
    />
  ),
  component: function Project() {
    return <ProjectPage project={Route.useLoaderData()} />;
  },
});
