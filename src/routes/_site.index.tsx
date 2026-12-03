import { createFileRoute } from "@tanstack/react-router";
import { pageHead } from "~/site/meta";
import { HomePage } from "~/site/pages/HomePage";

export const Route = createFileRoute("/_site/")({
  head: () => pageHead({ path: "/" }),
  component: HomePage,
});
