/** First screen only. The remaining sections arrive with the CMS content. */
export function HomePage() {
  return (
    <section
      className="hero"
      aria-labelledby="hero-title"
    >
      <h1 id="hero-title">Ryan Canfield</h1>
      <p className="hero-lead">
        Applied AI engineer building agentic systems and the products around them.
      </p>
      <p>
        I started my career as a designer, and I have written React since 2014. I have managed
        engineers since 2020 while still contributing to multiple codebases, often in parallel.
      </p>
      <p>Seattle, or remote in the US.</p>
    </section>
  );
}
