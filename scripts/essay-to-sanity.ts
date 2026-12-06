/**
 * Turns a Markdown essay into a Sanity `essay` draft.
 *
 *   pnpm exec tsx scripts/essay-to-sanity.ts <essay.md> [--slug name] [--dek "..."] > essay.json
 *
 * The first `# Heading` is the title. Anything before the first `---` after it is a
 * note to the editor and is skipped. Later `---` lines are dropped.
 */
import { randomBytes } from "node:crypto";
import { readFileSync } from "node:fs";
import { pathToFileURL } from "node:url";

type Span = { _type: "span"; _key: string; text: string; marks: string[] };
type LinkDef = { _type: "link"; _key: string; href: string };
type Block = {
  _type: "block";
  _key: string;
  style: string;
  listItem?: "bullet" | "number";
  level?: number;
  markDefs: LinkDef[];
  children: Span[];
};
type Code = {
  _type: "codeBlock";
  _key: string;
  language?: string;
  code: string;
};

const key = () => randomBytes(6).toString("hex");

const INLINE = /\*\*(.+?)\*\*|\*(.+?)\*|`([^`]+)`|\[([^\]]+)\]\(([^)]+)\)/g;

/** Bold, italic, inline code and links. Nothing else is needed yet. */
export function inline(text: string): Pick<Block, "children" | "markDefs"> {
  const children: Span[] = [];
  const markDefs: LinkDef[] = [];
  const push = (t: string, marks: string[] = []) => {
    if (t) children.push({ _type: "span", _key: key(), text: t, marks });
  };
  let last = 0;
  for (const m of text.matchAll(INLINE)) {
    push(text.slice(last, m.index));
    const [, strong, em, code, label, href] = m;
    if (strong !== undefined) push(strong, ["strong"]);
    else if (em !== undefined) push(em, ["em"]);
    else if (code !== undefined) push(code, ["code"]);
    else {
      const def: LinkDef = { _type: "link", _key: key(), href: href! };
      markDefs.push(def);
      push(label!, [def._key]);
    }
    last = m.index! + m[0].length;
  }
  push(text.slice(last));
  if (children.length === 0) push(" ");
  return { children, markDefs };
}

const block = (text: string, extra: Partial<Block> = {}): Block => ({
  _type: "block",
  _key: key(),
  style: "normal",
  ...inline(text),
  ...extra,
});

export function parseEssay(markdown: string) {
  const lines = markdown.replace(/\r\n/g, "\n").split("\n");
  const titleAt = lines.findIndex((l) => l.startsWith("# "));
  if (titleAt < 0) throw new Error("No `# Title` line found");
  const title = lines[titleAt]!.slice(2).trim();

  let i = titleAt + 1;
  const ruleAt = lines.findIndex((l, n) => n > titleAt && l.trim() === "---");
  if (ruleAt > 0) i = ruleAt + 1;

  const body: (Block | Code)[] = [];
  let para: string[] = [];
  const flush = () => {
    if (para.length) body.push(block(para.join(" ")));
    para = [];
  };

  for (; i < lines.length; i++) {
    const line = lines[i]!;
    const fence = line.match(/^```(\w*)/);
    if (fence) {
      flush();
      const code: string[] = [];
      while (++i < lines.length && !lines[i]!.startsWith("```"))
        code.push(lines[i]!);
      body.push({
        _type: "codeBlock",
        _key: key(),
        ...(fence[1] ? { language: fence[1] } : {}),
        code: code.join("\n"),
      });
      continue;
    }
    let m: RegExpMatchArray | null;
    if (!line.trim() || line.trim() === "---") flush();
    else if ((m = line.match(/^(#{2,3}) (.*)/))) {
      flush();
      body.push(block(m[2]!, { style: m[1]!.length === 2 ? "h2" : "h3" }));
    } else if ((m = line.match(/^> ?(.*)/))) {
      flush();
      body.push(block(m[1]!, { style: "blockquote" }));
    } else if ((m = line.match(/^- (.*)/))) {
      flush();
      body.push(block(m[1]!, { listItem: "bullet", level: 1 }));
    } else if ((m = line.match(/^\d+\. (.*)/))) {
      flush();
      body.push(block(m[1]!, { listItem: "number", level: 1 }));
    } else para.push(line.trim());
  }
  flush();
  return { title, body };
}

const slugify = (s: string) =>
  s
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

if (import.meta.url === pathToFileURL(process.argv[1] ?? "").href) {
  const [file, ...rest] = process.argv.slice(2);
  if (!file)
    throw new Error(
      "Usage: essay-to-sanity.ts <essay.md> [--slug s] [--dek d]",
    );
  const flag = (name: string) => {
    const at = rest.indexOf(`--${name}`);
    return at >= 0 ? rest[at + 1] : undefined;
  };
  const { title, body } = parseEssay(readFileSync(file, "utf8"));
  const slug = flag("slug") ?? slugify(title);
  const dek = flag("dek");
  const doc = {
    _id: `drafts.essay-${slug}`,
    _type: "essay",
    title,
    slug: { _type: "slug", current: slug },
    ...(dek ? { dek } : {}),
    body,
  };
  process.stdout.write(JSON.stringify(doc, null, 2) + "\n");
}
