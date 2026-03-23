import { lazy } from "react";
import { createFileRoute } from "@tanstack/react-router";

const Eryndor = lazy(() => import("~/pages/game/Eryndor"));

export const Route = createFileRoute("/(game)/_app/eryndor")({
  component: Eryndor,
});
