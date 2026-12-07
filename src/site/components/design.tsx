/**
 * The building blocks every portfolio page is made from, so the pages share one
 * design: color bands, screen collages, large statements, pinned columns with
 * content scrolling past, lead-sentence cards and a "next" band.
 */
import { Link, type LinkProps } from "@tanstack/react-router";
import {
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type ReactNode,
} from "react";
import type { Prose as ProseValue } from "~/site/cms/client";
import { Prose } from "~/site/components/Prose";
import { responsive } from "~/site/content/broll";
import type { Screen, Theme } from "~/site/content/projectMedia";

/** The site's own band: near-black with the cobalt accent. */
export const siteTheme: Theme = {
  bg: "#151a22",
  ink: "#e8ecf1",
  accent: "#9aabff",
  soft: "#1e242e",
  onAccent: "#10131a",
  accentText: "#2f4bc9",
};

export const themeVars = (theme: Theme) =>
  ({
    "--p-bg": theme.bg,
    "--p-ink": theme.ink,
    "--p-accent": theme.accent,
    "--p-soft": theme.soft,
    "--p-on-accent": theme.onAccent ?? "#fff",
    "--p-accent-text": theme.accentText ?? theme.accent,
  }) as CSSProperties;

export function Shot({ screen, eager }: { screen: Screen; eager?: boolean }) {
  return (
    <img
      className={`screen${screen.phone ? " phone" : ""}${screen.window ? " window" : ""}`}
      src={screen.src}
      alt={screen.alt}
      loading={eager ? "eager" : "lazy"}
      fetchPriority={eager ? undefined : "low"}
      decoding="async"
    />
  );
}

/** Up to three screens, overlapping, drifting apart as the page scrolls. */
export function Collage({
  screens,
  eager,
}: {
  screens: Screen[];
  eager?: boolean;
}) {
  const shown = screens.slice(0, 3);
  if (!shown.length) return null;
  return (
    <div className={`collage n${shown.length}`}>
      {shown.map((screen, i) => (
        <div key={screen.src} className={`collage-item c${i}`}>
          <Shot screen={screen} eager={eager && i === 0} />
        </div>
      ))}
    </div>
  );
}

/** A full-width color band. The first one on a page holds the h1. */
export function Band({
  theme = siteTheme,
  aside,
  children,
  compact,
  className = "",
  below,
}: {
  theme?: Theme;
  aside?: ReactNode;
  children: ReactNode;
  compact?: boolean;
  className?: string;
  /** Full-width content along the bottom of the band. */
  below?: ReactNode;
}) {
  return (
    <header
      className={`band${compact ? " compact" : ""}${aside ? "" : " solo"} ${className}`}
      style={themeVars(theme)}
    >
      <div className="wrap band-grid">
        <div className="band-text">{children}</div>
        {aside && <div className="band-aside">{aside}</div>}
      </div>
      {below && <div className="wrap band-below">{below}</div>}
    </header>
  );
}

/** One idea, set large. */
/** "soft" and "dark" give a section a full-width background to set it apart. */
export type Tone = "soft" | "dark";

const toneClass = (tone?: Tone) => (tone ? ` tone tone-${tone}` : "");

export function Statement({
  id,
  title,
  children,
  tone,
  aside,
}: {
  id: string;
  title: string;
  children: ReactNode;
  tone?: Tone;
  /** A supporting photo beside the statement. */
  aside?: ReactNode;
}) {
  return (
    <section
      className={`statement wrap${toneClass(tone)}${aside ? " with-broll" : ""}`}
      aria-labelledby={id}
    >
      <h2 id={id}>{title}</h2>
      <div className="statement-text reveal">{children}</div>
      {aside}
    </section>
  );
}

export type PinnedItem = { key: string; label: string; content: ReactNode };

/**
 * A short list stays pinned on one side while the content scrolls past on the
 * other. The label for the item in view is marked.
 */
export function Pinned({
  id,
  title,
  intro,
  items,
}: {
  id: string;
  title: string;
  intro?: ReactNode;
  items: PinnedItem[];
}) {
  const [active, setActive] = useState(0);
  const refs = useRef<(HTMLElement | null)[]>([]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActive(Number((entry.target as HTMLElement).dataset.index));
          }
        }
      },
      { rootMargin: "-45% 0px -45% 0px" },
    );
    for (const el of refs.current) if (el) observer.observe(el);
    return () => observer.disconnect();
  }, [items]);

  return (
    <section className="pinned wrap" aria-labelledby={id}>
      <div className="pinned-side">
        <h2 id={id}>{title}</h2>
        {intro}
        <ul>
          {items.map((item, i) => (
            <li key={item.key} className={i === active ? "on" : undefined}>
              {item.label}
            </li>
          ))}
        </ul>
      </div>
      <div className="pinned-main">
        {items.map((item, i) => (
          <div
            key={item.key}
            className="pinned-item"
            data-index={i}
            ref={(el) => {
              refs.current[i] = el;
            }}
          >
            {item.content}
          </div>
        ))}
      </div>
    </section>
  );
}

/** A screen on a soft stage, with its caption under it on small screens. */
export function Stage({ screen }: { screen: Screen }) {
  return (
    <figure className="stage">
      <Shot screen={screen} />
      <figcaption>{screen.caption}</figcaption>
    </figure>
  );
}

/** Splits "First sentence. The rest." so the first sentence can lead. */
export function leadSentence(text: string): [string, string] {
  const match = text.match(/^(.+?[.?!])(\s+[\s\S]*)?$/);
  if (!match) return [text, ""];
  return [match[1]!, (match[2] ?? "").trim()];
}

const blockText = (block: NonNullable<ProseValue>[number]) =>
  (block.children ?? []).map((span) => span.text ?? "").join("");

/** Cards that lead with a bold first sentence. No numbering. */
export function LeadCards({
  id,
  title,
  items,
  tone,
}: {
  tone?: Tone;
  id: string;
  title: string;
  items: { key: string; lead: string; body?: ReactNode }[];
}) {
  if (!items.length) return null;
  return (
    <section
      className={`lead-cards wrap${toneClass(tone)}`}
      aria-labelledby={id}
    >
      <h2 id={id}>{title}</h2>
      <ul>
        {items.map((item) => (
          <li key={item.key} className="reveal">
            <h3>{item.lead}</h3>
            {item.body}
          </li>
        ))}
      </ul>
    </section>
  );
}

/** Portable text list items as lead cards. */
export function proseToCards(value: ProseValue) {
  return (value ?? []).map((block) => {
    const [lead, rest] = leadSentence(blockText(block));
    return { key: block._key, lead, body: rest ? <p>{rest}</p> : undefined };
  });
}

export function Tags({
  id,
  title,
  items,
}: {
  id: string;
  title: string;
  items: string[];
}) {
  if (!items.length) return null;
  return (
    <section className="tags wrap" aria-labelledby={id}>
      <h2 id={id}>{title}</h2>
      <ul>
        {items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </section>
  );
}

/** "A, B and C." becomes ["A", "B", "C"]. */
export const listItems = (text: string) =>
  text.replace(/\.$/, "").split(/,\s*/).filter(Boolean);

/** A full-width link to what comes next, in that page's colors. */
export function NextBand({
  label,
  title,
  summary,
  theme = siteTheme,
  image,
  link,
}: {
  label: string;
  title: string;
  summary?: string;
  theme?: Theme;
  image?: string;
  link: LinkProps;
}) {
  return (
    <nav className="next-band" aria-label={label} style={themeVars(theme)}>
      <Link {...link} className="wrap next-grid">
        <span>
          <span className="next-label">{label}</span>
          <span className="next-title">{title}</span>
          {summary && <span className="next-summary">{summary}</span>}
        </span>
        {image && (
          <img className="next-shot" src={image} alt="" loading="lazy" />
        )}
      </Link>
    </nav>
  );
}

/** Plain prose inside a statement or pinned item. */
export function Text({ value }: { value: ProseValue }) {
  return <Prose value={value} />;
}

/** Sections whose headings stay pinned beside their text while it scrolls. */
export function SideHeadings({
  sections,
  tone,
}: {
  tone?: Tone;
  sections: { key: string; title: string; content: ReactNode }[];
}) {
  if (!sections.length) return null;
  return (
    <div className={`side-headings wrap${toneClass(tone)}`}>
      {sections.map((section) => (
        <section
          key={section.key}
          className="sh-section"
          aria-labelledby={`sh-${section.key}`}
        >
          <h2 id={`sh-${section.key}`}>{section.title}</h2>
          <div className="sh-body">{section.content}</div>
        </section>
      ))}
    </div>
  );
}

/** A wide visual on a stage of its own, with a short title. */
export function Showcase({
  id,
  title,
  children,
}: {
  id: string;
  title: string;
  children: ReactNode;
}) {
  return (
    <section className="showcase wrap" aria-labelledby={id}>
      <h2 id={id} className="section-head">
        {title}
      </h2>
      <div className="showcase-stage reveal">{children}</div>
    </section>
  );
}

/** Large figures, for the side of a band. */
export function BigStats({
  stats,
}: {
  stats: { _key: string; value: string; label: string }[];
}) {
  if (!stats.length) return null;
  return (
    <ul className="big-stats">
      {stats.map((stat) => (
        <li key={stat._key}>
          <b>{stat.value}</b>
          <span>{stat.label}</span>
        </li>
      ))}
    </ul>
  );
}

/**
 * Supporting photos: softened into the page so they add texture without
 * competing with the text. Decorative, so they carry no alt text.
 */
export function Broll({
  images,
  variant = "strip",
}: {
  images: string[];
  variant?: "strip" | "side";
}) {
  if (!images.length) return null;
  return (
    <div className={`broll broll-${variant}`} aria-hidden="true">
      {images.map((src) => (
        <div className="broll-item" key={src}>
          <img
            {...responsive(
              src,
              variant === "side"
                ? "(max-width: 820px) 90vw, 36vw"
                : "(max-width: 820px) 45vw, 30vw",
            )}
            alt=""
            loading="lazy"
            fetchPriority="low"
            decoding="async"
          />
        </div>
      ))}
    </div>
  );
}
