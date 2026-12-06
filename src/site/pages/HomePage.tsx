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
import { CaseStudyRow, ProjectTile } from "~/site/components/WorkTiles";
import { projectMedia } from "~/site/content/projectMedia";
import { RESUME_URL } from "~/site/content/home";

const LINKEDIN_RECOMMENDATIONS =
  "https://www.linkedin.com/in/ryanmcanfield/details/recommendations/";

/** One screen from each of three products, for the hero. */
const heroScreens = [
  projectMedia.offset?.screens[0],
  projectMedia.panside?.screens[0],
  projectMedia["pause-reset"]?.screens[1],
].filter((screen) => screen !== undefined);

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
              <img src={broll.team[1]} alt="" loading="lazy" />
            </figure>
            {heroScreens[0] && (
              <div className="hero-photo screen-card" aria-hidden="true">
                <img src={heroScreens[0].src} alt="" loading="lazy" />
              </div>
            )}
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

      <section id="work" className="wrap section" aria-labelledby="work-title">
        <h2 id="work-title" className="section-head">
          Client work
        </h2>
        <div className="work-rows">
          {clientWork.map((card, i) => (
            <CaseStudyRow
              key={card.slug}
              slug={card.slug}
              tag={card.tag}
              title={card.title}
              summary={card.summary}
              href={card.href}
              flip={i % 2 === 1}
            />
          ))}
        </div>
      </section>

      <div className="wrap">
        <Broll images={[...broll.team]} />
      </div>

      <Statement id="ai-title" title={howIWork.title} tone="soft">
        <p>{howIWork.quote}</p>
        <p className="statement-body">{howIWork.body}</p>
        {howIWork.essayHref && (
          <p className="statement-link">
            <a href={howIWork.essayHref}>Read the full essay →</a>
          </p>
        )}
      </Statement>

      <section
        id="projects"
        className="wrap section"
        aria-labelledby="projects-title"
      >
        <h2 id="projects-title" className="section-head">
          Personal projects
        </h2>
        <div className="tiles">
          {projects.map((project) => (
            <ProjectTile
              key={project.slug}
              slug={project.slug}
              name={project.name}
              summary={project.summary}
              status={project.status}
              href={project.href}
            />
          ))}
        </div>
      </section>

      <section id="about" className="about wrap" aria-labelledby="about-title">
        <figure className="about-photo reveal">
          <img
            src={howIWork.image.src}
            srcSet={howIWork.image.srcSet}
            sizes="(max-width: 820px) 100vw, 40vw"
            alt={howIWork.image.alt}
            width={1600}
            height={1066}
            loading="lazy"
          />
        </figure>
        <div className="about-text">
          <h2 id="about-title" className="section-head">
            About
          </h2>
          {about.body.length ? (
            <Prose value={about.body} />
          ) : (
            <p>{hero.lede}</p>
          )}
        </div>
      </section>

      <LeadCards
        id="principles-title"
        title="How I work"
        items={about.principles.map((item) => ({
          key: item._key,
          lead: item.title,
          body: <p>{item.body}</p>,
        }))}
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
        {leadership.paragraphs.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
        <h3 className="list-head">Credentials</h3>
        <ul className="line-list">
          {leadership.credentials.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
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
