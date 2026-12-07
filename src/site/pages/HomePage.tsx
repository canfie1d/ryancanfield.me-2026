import type { HomeContent } from "~/site/cms/home";
import {
  Band,
  Broll,
  LeadCards,
  siteTheme,
  Statement,
  themeVars,
} from "~/site/components/design";
import { Prose } from "~/site/components/Prose";
import { broll } from "~/site/content/broll";
import { WorkTypes } from "~/site/components/WorkTypes";
import {
  clientTypes,
  milestones,
  personalTypes,
  portrait,
  RESUME_URL,
} from "~/site/content/home";

const LINKEDIN_RECOMMENDATIONS =
  "https://www.linkedin.com/in/ryanmcanfield/details/recommendations/";

export function HomePage({
  hero,
  clientWork,
  howIWork,
  projects,
  leadership,
  testimonials,
  about,
  closing,
}: HomeContent) {
  return (
    <>
      <Band
        className="home-hero"
        aside={
          <div className="hero-photos">
            <figure className="hero-photo main">
              <img
                src={hero.image.src}
                srcSet={hero.image.srcSet}
                sizes="(max-width: 820px) 90vw, 40vw"
                alt={hero.image.alt}
                width={1600}
                height={1066}
                fetchPriority="high"
              />
            </figure>
            <figure className="hero-photo back" aria-hidden="true">
              <img src={broll.office.back} alt="" />
            </figure>
            <figure className="hero-photo inset" aria-hidden="true">
              <img src={broll.office.inset} alt="" />
            </figure>
          </div>
        }
      >
        <h1 className="h1-hero">{hero.title}</h1>
        <p className="band-lede">{hero.lede}</p>
        <p className="band-lede">{hero.location}</p>
        <div className="actions">
          <a className="btn" href="#work">
            See the work
          </a>
          <a className="btn ghost" href={RESUME_URL}>
            Resume (PDF)
          </a>
        </div>
      </Band>

      <section id="about" className="about wrap" aria-labelledby="about-title">
        <figure className="about-photo reveal">
          <img
            src={portrait.src}
            srcSet={portrait.srcSet}
            sizes="(max-width: 820px) 100vw, 40vw"
            alt={portrait.alt}
            width={1200}
            height={800}
            loading="lazy"
          />
        </figure>
        <div className="about-text">
          <h2 id="about-title" className="section-head">
            Background
          </h2>
          {about.body.length ? (
            <Prose value={about.body.slice(0, 3)} />
          ) : (
            <p>{hero.lede}</p>
          )}
        </div>
      </section>

      {about.body.length > 3 && (
        <Statement id="outside-title" title="Outside of work" tone="soft">
          <div className="outside-text">
            <Prose value={about.body.slice(3)} />
          </div>
        </Statement>
      )}

      <LeadCards
        id="principles-title"
        title="How I work"
        items={about.principles.map((item) => ({
          key: item._key,
          lead: item.title,
          body: <p>{item.body}</p>,
        }))}
      />

      <div className="wrap talk-strip">
        <Broll images={[...broll.speaking]} />
      </div>

      <Statement
        id="ai-title"
        title={howIWork.title}
        tone="soft"
        aside={<Broll images={[broll.whiteboard]} variant="side" />}
      >
        <p>{howIWork.quote}</p>
        <p className="statement-body">{howIWork.body}</p>
        {howIWork.essayHref && (
          <p className="statement-link">
            <a href={howIWork.essayHref}>Read the full essay →</a>
          </p>
        )}
      </Statement>

      <WorkTypes
        id="work"
        title="Client work"
        types={clientTypes}
        items={clientWork.map((c) => ({
          slug: c.slug,
          name: c.title,
          href: c.href,
        }))}
        allHref="/work?show=client"
        allLabel="See all client work"
      />

      <WorkTypes
        id="projects"
        title="Personal projects"
        types={personalTypes}
        items={projects.map((p) => ({
          slug: p.slug,
          name: p.name,
          href: p.href,
        }))}
        allHref="/work?show=personal"
        allLabel="See all projects"
      />

      <section
        id="leadership"
        className="wrap section leadership with-broll"
        aria-labelledby="leadership-title"
      >
        <Broll images={[broll.meeting]} variant="side" />
        <h2 id="leadership-title" className="section-head">
          {leadership.title}
        </h2>
        {leadership.paragraphs.slice(0, 3).map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
      </section>

      {leadership.paragraphs.length > 3 && (
        <Statement id="guilds-title" title="Working groups" tone="soft">
          <div className="outside-text">
            {leadership.paragraphs.slice(3).map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </Statement>
      )}

      <section
        className="wrap section milestones-section"
        aria-labelledby="milestones-title"
      >
        <h2 id="milestones-title" className="section-head">
          Milestones
        </h2>
        <ol className="milestones">
          {milestones.map((m) => (
            <li key={m.year} className="reveal">
              <span className="m-year">{m.year}</span>
              <ul>
                {m.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </li>
          ))}
        </ol>
      </section>

      {testimonials.length > 0 && (
        <section
          className="wrap section tone tone-soft"
          aria-labelledby="testimonials-title"
        >
          <h2 id="testimonials-title" className="section-head">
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

      <section
        className="band-cta"
        aria-labelledby="cta-title"
        style={themeVars(siteTheme)}
      >
        <div className="wrap">
          <h2 id="cta-title">{closing.title}</h2>
          <div className="actions">
            <a className="btn accent-btn" href={closing.contactHref}>
              Get in touch
            </a>
            <a className="btn ghost" href={closing.linkedin}>
              LinkedIn
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
