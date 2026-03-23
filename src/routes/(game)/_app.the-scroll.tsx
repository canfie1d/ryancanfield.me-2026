import { lazy } from "react";
import { createFileRoute } from "@tanstack/react-router";

const About = lazy(() => import("~/pages/portfolio/About"));

export const Route = createFileRoute("/(game)/_app/the-scroll")({
  component: About,
});
