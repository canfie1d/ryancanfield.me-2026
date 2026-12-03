import { lazy } from "react";
import { createFileRoute } from "@tanstack/react-router";

const Writing = lazy(() => import("~/pages/portfolio/Writing"));

export const Route = createFileRoute("/(game)/_app/the-codex")({
  component: Writing,
});
