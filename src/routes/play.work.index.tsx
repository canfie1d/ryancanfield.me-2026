import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/play/work/")({
  component: WorkIndex,
});

function WorkIndex() {
  return null;
}
