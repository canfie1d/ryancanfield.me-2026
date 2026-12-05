import type { Role } from "~/site/cms/client";
import { Prose } from "~/site/components/Prose";

export function ExperiencePage({ roles }: { roles: Role[] }) {
  return (
    <div className="wrap section reading">
      <h1>Experience</h1>
      {roles.length === 0 && <p className="muted">This page is on its way.</p>}
      {roles.map((role) => (
        <section className="part" key={role._id}>
          <h2>{role.employer}</h2>
          {role.when && <p className="muted">{role.when}</p>}
          {role.titles?.map((title) => (
            <p className="tag" key={title._key}>
              {title.title}
              {title.when ? `, ${title.when}` : ""}
            </p>
          ))}
          <Prose value={role.body} />
        </section>
      ))}
    </div>
  );
}
