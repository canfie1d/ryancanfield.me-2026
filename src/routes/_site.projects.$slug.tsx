import { createFileRoute, notFound } from "@tanstack/react-router";
import { cms } from "~/site/cms/client";
import { SiteMessage } from "~/site/components/SiteMessage";
import { pageHead } from "~/site/meta";
import { ProjectPage } from "~/site/pages/ProjectPage";

export const Route = createFileRoute("/_site/projects/$slug")({
  loader: async ({ params }) => {
    const [project, all] = await Promise.all([
      cms.project(params.slug),
      cms.projects(),
    ]);
    if (!project) throw notFound();
    const at = all.findIndex((p) => p.slug === project.slug);
    const next = all.length > 1 ? all[(at + 1) % all.length] : undefined;
    return {
      project,
      next: next && {
        slug: next.slug,
        title: next.title,
        cardSummary: next.cardSummary,
      },
    };
  },
  head: ({ loaderData, params }) =>
    pageHead({
      title: loaderData?.project.title,
      description: loaderData?.project.cardSummary,
      path: `/projects/${params.slug}`,
    }),
  notFoundComponent: () => (
    <SiteMessage
      title="Page not found"
      message="That page does not exist, or it has moved."
    />
  ),
  component: function Project() {
    return <ProjectPage {...Route.useLoaderData()} />;
  },
});
