import { createFileRoute, notFound } from "@tanstack/react-router";
import { cms } from "~/site/cms/client";
import { SiteMessage } from "~/site/components/SiteMessage";
import { pageHead } from "~/site/meta";
import { EssayPage } from "~/site/pages/EssayPage";

export const Route = createFileRoute("/_site/writing/$slug")({
  loader: async ({ params }) => {
    const essay = await cms.essay(params.slug);
    if (!essay) throw notFound();
    return essay;
  },
  head: ({ loaderData, params }) =>
    pageHead({
      title: loaderData?.title,
      description: loaderData?.dek,
      path: `/writing/${params.slug}`,
    }),
  notFoundComponent: () => (
    <SiteMessage
      title="Page not found"
      message="That page does not exist, or it has moved."
    />
  ),
  component: function EssayRoute() {
    return <EssayPage essay={Route.useLoaderData()} />;
  },
});
