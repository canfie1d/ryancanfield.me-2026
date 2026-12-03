import { lazy } from "react";
import { createFileRoute } from "@tanstack/react-router";

const Contact = lazy(() => import("~/pages/portfolio/Contact"));

export const Route = createFileRoute("/play/the-signet")({
  component: Contact,
});
