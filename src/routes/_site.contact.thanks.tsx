import { createFileRoute, Link } from "@tanstack/react-router";
import { pageHead } from "~/site/meta";

export const Route = createFileRoute("/_site/contact/thanks")({
  head: () => {
    const head = pageHead({ title: "Message sent", path: "/contact/thanks" });
    return {
      ...head,
      meta: [...head.meta, { name: "robots", content: "noindex" }],
    };
  },
  component: () => (
    <div className="wrap section reading">
      <h1>Thanks, your message is on its way.</h1>
      <p className="lede">I’ll reply by email.</p>
      <p>
        <Link className="btn ghost" to="/work">
          See the work
        </Link>
      </p>
    </div>
  ),
});
