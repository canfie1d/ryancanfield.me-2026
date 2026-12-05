import { createFileRoute, notFound } from "@tanstack/react-router";
import { cms } from "~/site/cms/client";
import { SiteMessage } from "~/site/components/SiteMessage";
import { pageHead } from "~/site/meta";
import { CaseStudyPage } from "~/site/pages/CaseStudyPage";

export const Route = createFileRoute("/_site/work/$slug")({
  loader: async ({ params }) => {
    const study = await cms.caseStudy(params.slug);
    if (!study) throw notFound();
    return study;
  },
  head: ({ loaderData, params }) =>
    pageHead({
      title: loaderData?.title,
      description: loaderData?.cardSummary,
      path: `/work/${params.slug}`,
    }),
  notFoundComponent: () => (
    <SiteMessage
      title="Page not found"
      message="That page does not exist, or it has moved."
    />
  ),
  component: function CaseStudy() {
    return <CaseStudyPage study={Route.useLoaderData()} />;
  },
});
