type SiteMessageProps = { title: string; message: string };

/** Plain full-page message for errors and missing pages. Uses no app state on purpose. */
export function SiteMessage({ title, message }: SiteMessageProps) {
  return (
    <main
      style={{ maxWidth: "40rem", margin: "0 auto", padding: "4rem 1.5rem" }}
    >
      <h1>{title}</h1>
      <p>{message}</p>
      <p>
        <a href="/">Go to the home page</a>
      </p>
    </main>
  );
}
