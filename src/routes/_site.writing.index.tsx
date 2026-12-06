import { createFileRoute } from "@tanstack/react-router";
import { cms } from "~/site/cms/client";
import { pageHead } from "~/site/meta";
import { WritingPage } from "~/site/pages/WritingPage";

export const Route = createFileRoute("/_site/writing/")({
  loader: async () => ({ essays: await cms.essays() }),
  head: () => pageHead({ title: "Writing", path: "/writing" }),
  component: function Writing() {
    return <WritingPage {...Route.useLoaderData()} />;
  },
});
