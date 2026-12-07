import { lazy } from "react";
import { createFileRoute } from "@tanstack/react-router";

const Writing = lazy(() => import("~/pages/portfolio/Writing"));

export const Route = createFileRoute("/play/the-codex")({
  component: Writing,
});
