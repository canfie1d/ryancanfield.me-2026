import { createFileRoute, notFound } from "@tanstack/react-router";
import { cms } from "~/site/cms/client";
import { SiteMessage } from "~/site/components/SiteMessage";
import { pageHead } from "~/site/meta";
import { CaseStudyPage } from "~/site/pages/CaseStudyPage";

export const Route = createFileRoute("/_site/work/$slug")({
  loader: async ({ params }) => {
    const [study, all] = await Promise.all([
      cms.caseStudy(params.slug),
      cms.caseStudies(),
    ]);
    if (!study) throw notFound();
    const at = all.findIndex((s) => s.slug === study.slug);
    const next = all.length > 1 ? all[(at + 1) % all.length] : undefined;
    return {
      study,
      next: next && {
        slug: next.slug,
        title: next.title,
        cardSummary: next.cardSummary,
      },
    };
  },
  head: ({ loaderData, params }) =>
    pageHead({
      title: loaderData?.study.title,
      description: loaderData?.study.cardSummary,
      path: `/work/${params.slug}`,
    }),
  notFoundComponent: () => (
    <SiteMessage
      title="Page not found"
      message="That page does not exist, or it has moved."
    />
  ),
  component: function CaseStudy() {
    return <CaseStudyPage {...Route.useLoaderData()} />;
  },
});
