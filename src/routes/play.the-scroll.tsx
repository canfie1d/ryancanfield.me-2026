import { lazy } from "react";
import { createFileRoute } from "@tanstack/react-router";

const About = lazy(() => import("~/pages/portfolio/About"));

export const Route = createFileRoute("/play/the-scroll")({
  component: About,
});
