import type { Role } from "~/site/cms/client";
import { Band, Broll } from "~/site/components/design";
import { broll } from "~/site/content/broll";
import { Prose } from "~/site/components/Prose";
import { education, hero, leadership, RESUME_URL } from "~/site/content/home";

/** Experience and the resume, together. */
export function ExperiencePage({ roles }: { roles: Role[] }) {
  return (
    <>
      <Band
        compact
        aside={
          <a className="resume-card" href={RESUME_URL}>
            <img
              src="/images/resume-page-1.jpg"
              alt="The first page of Ryan's resume"
              width={1100}
              height={883}
            />
            <span className="resume-card-label">Download the PDF</span>
          </a>
        }
      >
        <h1>Experience</h1>
        <p className="band-lede">{hero.lede}</p>
        <div className="actions">
          <a className="btn" href={RESUME_URL}>
            Resume (PDF)
          </a>
          <a className="btn ghost" href="/contact">
            Get in touch
          </a>
        </div>
      </Band>

      {roles.length === 0 && (
        <p className="wrap section muted">Roles are on their way.</p>
      )}

      <ol className="timeline wrap">
        {roles.map((role) => (
          <li key={role._id} className="role">
            <div className="role-side">
              <h2>{role.employer}</h2>
              {role.when && <p className="role-when">{role.when}</p>}
              {role.titles && role.titles.length > 0 && (
                <ul className="role-titles">
                  {role.titles.map((title) => (
                    <li key={title._key}>
                      {title.title}
                      {title.when && (
                        <span className="muted"> {title.when}</span>
                      )}
                    </li>
                  ))}
                </ul>
              )}
            </div>
            <div className="role-body">
              <Prose value={role.body} />
            </div>
          </li>
        ))}
      </ol>

      <div className="wrap">
        <Broll images={[broll.team[0], broll.team[2]]} />
      </div>

      <div className="credentials wrap tone tone-soft">
        <section aria-labelledby="credentials-title">
          <h2 id="credentials-title" className="section-head">
            Credentials
          </h2>
          <ul className="line-list">
            {leadership.credentials.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </section>
        <section aria-labelledby="education-title">
          <h2 id="education-title" className="section-head">
            Education
          </h2>
          <ul className="line-list">
            {education.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </section>
      </div>
    </>
  );
}
