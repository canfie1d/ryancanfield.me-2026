import { lazy } from "react";
import { createFileRoute } from "@tanstack/react-router";

const Work = lazy(() => import("~/pages/portfolio/Work"));

export const Route = createFileRoute("/_app/work")({
  component: Work,
});
