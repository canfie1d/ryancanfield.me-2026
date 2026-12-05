import { createFileRoute } from "@tanstack/react-router";
import { closing } from "~/site/content/home";
import { pageHead } from "~/site/meta";
import { ContactPage } from "~/site/pages/ContactPage";

export const Route = createFileRoute("/_site/contact/")({
  head: () => pageHead({ title: "Contact", path: "/contact" }),
  component: () => <ContactPage linkedin={closing.linkedin} />,
});
