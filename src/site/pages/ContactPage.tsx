/**
 * A plain HTML form that Netlify Forms receives. It works without JavaScript.
 * Field names must match public/__forms.html, which registers the form at deploy time.
 */
export const REASONS = [
  "A role I'm hiring for",
  "A project",
  "Something else",
] as const;

export function ContactPage({ linkedin }: { linkedin: string }) {
  return (
    <div className="wrap section reading">
      <h1>Get in touch</h1>
      <p className="lede">Tell me a little about the role or the project.</p>
      <form
        className="contact-form"
        name="contact"
        method="post"
        action="/contact/thanks"
        data-netlify="true"
        netlify-honeypot="bot-field"
      >
        <input type="hidden" name="form-name" value="contact" />
        <p className="visually-hidden">
          <label>
            Leave this empty:{" "}
            <input name="bot-field" tabIndex={-1} autoComplete="off" />
          </label>
        </p>
        <label>
          Name
          <input name="name" autoComplete="name" required />
        </label>
        <label>
          Email
          <input name="email" type="email" autoComplete="email" required />
        </label>
        <label>
          Company <span className="muted">(optional)</span>
          <input name="company" autoComplete="organization" />
        </label>
        <label>
          What’s it about?
          <select name="reason" required defaultValue="">
            <option value="" disabled>
              Choose one
            </option>
            {REASONS.map((reason) => (
              <option key={reason}>{reason}</option>
            ))}
          </select>
        </label>
        <label>
          Message
          <textarea name="message" rows={6} required />
        </label>
        <button className="btn" type="submit">
          Send message
        </button>
      </form>
      <p className="muted">
        Prefer LinkedIn? <a href={linkedin}>Message me there.</a>
      </p>
    </div>
  );
}
