import { createFileRoute, redirect } from "@tanstack/react-router";

export const Route = createFileRoute("/december-drop")({
  beforeLoad: () => {
    throw redirect({
      to: "/collections/$handle",
      params: { handle: "december-drop" },
      replace: true,
    });
  },
});
