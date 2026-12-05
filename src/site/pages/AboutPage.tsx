import type { Profile } from "~/site/cms/client";
import { Prose } from "~/site/components/Prose";

export function AboutPage({ profile }: { profile: Profile | null }) {
  return (
    <div className="wrap section reading">
      <h1>About</h1>
      {profile?.about?.length ? (
        <Prose value={profile.about} />
      ) : (
        <p className="muted">This page is on its way.</p>
      )}
      {profile?.principles && profile.principles.length > 0 && (
        <section className="part">
          <h2>How I work</h2>
          {profile.principles.map((item) => (
            <div key={item._key}>
              <h3>{item.title}</h3>
              <p>{item.body}</p>
            </div>
          ))}
        </section>
      )}
    </div>
  );
}
