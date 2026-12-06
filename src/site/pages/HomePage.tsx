import type { HomeContent } from "~/site/cms/home";
import { RESUME_URL } from "~/site/content/home";

const LINKEDIN_RECOMMENDATIONS =
  "https://www.linkedin.com/in/ryanmcanfield/details/recommendations/";

export function HomePage({
  hero,
  stats,
  clientWork,
  howIWork,
  projects,
  leadership,
  testimonials,
  closing,
}: HomeContent) {
  return (
    <>
      <section className="hero wrap" aria-labelledby="hero-title">
        <div className="hero-text">
          <h1 id="hero-title">{hero.title}</h1>
          <p className="lede">{hero.lede}</p>
          <p className="lede">{hero.location}</p>
          <div className="actions">
            <a className="btn" href="#work">
              See the work
            </a>
            <a className="btn ghost" href={closing.contactHref}>
              Get in touch
            </a>
            <a className="btn ghost" href={RESUME_URL}>
              Resume (PDF)
            </a>
          </div>
        </div>
        <figure className="hero-img">
          <img
            src={hero.image.src}
            srcSet={hero.image.srcSet}
            sizes="(max-width: 820px) 100vw, 40vw"
            alt={hero.image.alt}
            width={1600}
            height={1066}
            fetchPriority="high"
          />
        </figure>
      </section>

      <section className="proof wrap" aria-label="Results">
        {stats.map((stat) => (
          <p className="stat" key={stat.value}>
            <b>{stat.value}</b>
            <span>{stat.label}</span>
          </p>
        ))}
      </section>

      <section id="work" className="wrap section" aria-labelledby="work-title">
        <h2 id="work-title" className="kicker">
          Client work
        </h2>
        <div className="cards">
          {clientWork.map((card) => (
            <article
              className={card.featured ? "card big reveal" : "card reveal"}
              key={card.title}
            >
              {card.featured && (
                <div className="gates" aria-hidden="true">
                  <i />
                  <i />
                  <i />
                  <i />
                </div>
              )}
              <p className="tag">{card.tag}</p>
              <h3>
                {card.href ? (
                  <a className="card-link" href={card.href}>
                    {card.title}
                  </a>
                ) : (
                  card.title
                )}
              </h3>
              <p>{card.summary}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="split wrap section" aria-labelledby="ai-title">
        <figure className="reveal">
          <img
            src={howIWork.image.src}
            srcSet={howIWork.image.srcSet}
            sizes="(max-width: 820px) 100vw, 50vw"
            alt={howIWork.image.alt}
            width={1600}
            height={1066}
            loading="lazy"
          />
        </figure>
        <div>
          <h2 id="ai-title" className="kicker">
            {howIWork.title}
          </h2>
          <p className="big-quote">{howIWork.quote}</p>
          <p>{howIWork.body}</p>
        </div>
      </section>

      <section
        id="projects"
        className="wrap section"
        aria-labelledby="projects-title"
      >
        <h2 id="projects-title" className="kicker">
          Personal projects
        </h2>
        <ul className="list">
          {projects.map((project) => (
            <li className="reveal" key={project.name}>
              <h3>
                {project.href ? (
                  <a href={project.href}>{project.name}</a>
                ) : (
                  project.name
                )}
              </h3>
              <p>{project.summary}</p>
              {project.status && <span className="pill">{project.status}</span>}
            </li>
          ))}
        </ul>
      </section>

      <section
        id="leadership"
        className="wrap section narrow"
        aria-labelledby="leadership-title"
      >
        <h2 id="leadership-title" className="kicker">
          {leadership.title}
        </h2>
        {leadership.paragraphs.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
        <p className="muted">{leadership.credentials}</p>
      </section>

      {testimonials.length > 0 && (
        <section className="wrap section" aria-labelledby="testimonials-title">
          <h2 id="testimonials-title" className="kicker">
            From people I’ve worked with
          </h2>
          <div className="testimonials">
            {testimonials.map((t) => (
              <figure key={t._id} className="testimonial">
                <p>{t.paraphrase}</p>
                <figcaption>
                  <strong>{t.name}</strong>
                  {[t.position, t.company].filter(Boolean).join(", ")}
                  <span className="muted">
                    Paraphrased from a{" "}
                    <a href={LINKEDIN_RECOMMENDATIONS}>
                      LinkedIn recommendation
                    </a>
                  </span>
                </figcaption>
              </figure>
            ))}
          </div>
        </section>
      )}

      <section className="cta wrap section" aria-labelledby="cta-title">
        <h2 id="cta-title">{closing.title}</h2>
        <div className="actions">
          <a className="btn" href={closing.contactHref}>
            Get in touch
          </a>
        </div>
      </section>
    </>
  );
}
