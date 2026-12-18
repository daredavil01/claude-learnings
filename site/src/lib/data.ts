// Every fact on the site is read from the skill's own files at build time.
// Nothing here is typed in by hand: if the skill changes, the site changes.
import { existsSync, readFileSync, readdirSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
// One parser, many readers: the harvest script's own entry parser.
import { parseEntries } from "../../../skills/claude-learnings/scripts/harvest.mjs";

function findRoot(): string {
  let dir = process.cwd();
  for (let i = 0; i < 6; i++) {
    if (existsSync(join(dir, "skills/claude-learnings/SKILL.md"))) return dir;
    dir = dirname(dir);
  }
  throw new Error("Could not find the claude-learnings repo root above " + process.cwd());
}

export const ROOT = findRoot();
const read = (p: string) => readFileSync(join(ROOT, p), "utf8").replace(/\r\n/g, "\n");

const SKILL = read("skills/claude-learnings/SKILL.md");
const README = read("README.md");
const HARVEST_FILE = "docs/sources/2026-12-18-lessons-harvest.md";
const HARVEST = read(HARVEST_FILE);
const LEDGER = read("docs/sources/2026-11-02-build-lessons-ledger.md");
const PLUGIN = JSON.parse(read(".claude-plugin/plugin.json"));
const REPOS_MD = read("skills/claude-learnings/references/repos.md");

export const REPO_URL: string = PLUGIN.repository;
export const VERSION: string = PLUGIN.version;

/** Text of one "## Heading" section, up to the next "## ". */
function section(md: string, heading: string): string {
  const start = md.indexOf(`\n## ${heading}`);
  if (start === -1) throw new Error(`Missing section "## ${heading}"`);
  const rest = md.slice(start + 1);
  const next = rest.indexOf("\n## ", 3);
  return next === -1 ? rest : rest.slice(0, next);
}

/** Markdown table rows (cells trimmed), skipping header and divider. */
function tableRows(md: string): string[][] {
  return md
    .split("\n")
    .filter((l) => l.startsWith("|"))
    .slice(2)
    .map((l) =>
      l
        .replace(/\\\|/g, "\u0000")
        .split("|")
        .slice(1, -1)
        .map((c) => c.replace(/\u0000/g, "|").trim()),
    );
}

/** Numbered list items ("1. text" with indented continuation lines). */
function numbered(md: string): string[] {
  const items: string[] = [];
  for (const line of md.split("\n")) {
    const m = line.match(/^\d+\.\s+(.*)$/);
    if (m) items.push(m[1]);
    else if (items.length && items[items.length - 1] !== "\u0000" && /^\s{2,}\S/.test(line))
      items[items.length - 1] += " " + line.trim();
    else if (items.length && line.trim() === "") items.push("\u0000");
  }
  return items.filter((i) => i !== "\u0000");
}

/** Split "**Bold lead.** rest [CODES]" into parts. */
function splitRule(text: string) {
  const m = text.match(/^\*\*(.+?)\*\*\s*(.*)$/);
  const lead = m ? m[1] : text;
  let rest = m ? m[2] : "";
  const codes = [...rest.matchAll(/\[([A-Z0-9][A-Z0-9 ,/×]*)\]/g)].flatMap((x) =>
    x[1].split(/[ ,/]+/).filter((c) => /^[A-Z0-9]{2,4}$/.test(c)),
  );
  rest = rest.replace(/\s*\[[A-Z0-9][A-Z0-9 ,/×]*\]/g, "").trim();
  return { lead, rest, codes: [...new Set(codes)] };
}

// ---------- SKILL.md ----------

export const description: string = (SKILL.match(/^description:\s*(.+)$/m) || ["", ""])[1];

export const coreRules = numbered(section(SKILL, "Core rules")).map(splitRule);

export const sessionStart = numbered(section(SKILL, "Session start")).map((t) =>
  t.replace(/\s*\[[A-Z0-9 ,/×]+\]\s*$/, ""),
);

/** "YF ×2, LH, RF ×3" -> 6 */
function times(seen: string): number {
  return seen
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean)
    .reduce((n, s) => n + (Number((s.match(/×\s*(\d+)/) || [])[1]) || 1), 0);
}

export const traps = tableRows(section(SKILL, "Traps already paid for twice"))
  .map(([trap, fix, seen]) => ({ trap, fix, seen, times: times(seen) }))
  .sort((a, b) => b.times - a.times);

export const checklist = section(SKILL, "Before you call it done")
  .split("\n- [ ] ")
  .slice(1)
  .map((t) => t.split("\n\n")[0].replace(/\s*\n\s*/g, " ").trim());

const readWhen = new Map(
  tableRows(section(SKILL, "Where to read what")).map(([when, file]) => [
    file.replace(/`/g, "").replace("references/", "").replace(".md", ""),
    when,
  ]),
);

// ---------- README.md (pack tiers) ----------

const tiers = new Map(
  tableRows(section(README, "Reference packs")).map(([pack, tier]) => [
    (pack.match(/`([^`]+)\.md`/) || [])[1],
    tier,
  ]),
);
const newPacks = new Set(
  tableRows(section(README, "Reference packs"))
    .filter((r) => /new in \d/.test(r[2] || ""))
    .map((r) => (r[0].match(/`([^`]+)\.md`/) || [])[1]),
);

/** README "Why it exists": the findings that motivated the skill. */
export const why = numbered(section(README, "Why it exists")).map(splitRule);

// ---------- references/*.md ----------

export type Pack = {
  slug: string;
  title: string;
  intro: string;
  tier: string;
  when: string;
  rules: number;
  added: number;
  codes: string[];
  tags: string[];
  headlines: string[];
  isNew: boolean;
};

const REF_DIR = join(ROOT, "skills/claude-learnings/references");
const NOT_PACKS = new Set(["repos", "disagreements"]);

export const packs: Pack[] = readdirSync(REF_DIR)
  .filter((f) => f.endsWith(".md"))
  .map((f) => {
    const slug = f.replace(/\.md$/, "");
    const md = readFileSync(join(REF_DIR, f), "utf8").replace(/\r\n/g, "\n");
    const title = (md.match(/^# (.+)$/m) || ["", slug])[1];
    const intro = (md.split("\n\n")[1] || "").replace(/\s*\n\s*/g, " ").trim();
    const rules = numbered(md).filter((t) => t.startsWith("**")).map(splitRule);
    const addedAt = md.indexOf("## Added in v0.2.0");
    const added = addedAt === -1 ? 0 : numbered(md.slice(addedAt)).filter((t) => t.startsWith("**")).length;
    const codes = [...new Set(rules.flatMap((r) => r.codes))].sort();
    const tags = [...((md.match(/^Tags:(.*)$/m) || ["", ""])[1].matchAll(/`([^`]+)`/g))].map((m) => m[1]);
    return {
      slug,
      title,
      intro,
      tier: tiers.get(slug) || (NOT_PACKS.has(slug) ? "Reference" : "Domain"),
      when: readWhen.get(slug) || "",
      rules: rules.length,
      added,
      codes,
      tags,
      headlines: rules.slice(0, 3).map((r) => r.lead),
      isNew: newPacks.has(slug),
    };
  })
  .sort((a, b) => {
    const order = ["Core", "Stack", "Domain", "Reference", "—"];
    return order.indexOf(a.tier) - order.indexOf(b.tier) || b.rules - a.rules;
  });

export const rulePacks = packs.filter((p) => !NOT_PACKS.has(p.slug));

// ---------- repos.md ----------

export const repos = tableRows(REPOS_MD.split("## Repos without")[0]).map(([code, repoWhat, file]) => {
  const [repo, ...what] = repoWhat.split(" · ");
  return {
    code,
    repo,
    what: what.join(" · ").replace(/\s*\(new since 2 Nov\)/, ""),
    isNew: /new since 2 Nov/.test(repoWhat),
    hasFile: !/^none|^template/.test(file),
  };
});

// ---------- the ledgers ----------

export type Lesson = {
  id: string;
  date: string;
  title: string;
  section: string;
  repos: string[];
  trigger: string;
  learning: string;
  rule: string;
  tags: string[];
  promoted: string;
};

const slugify = (s: string) =>
  s.toLowerCase().replace(/`/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 70);

export const lessons: Lesson[] = (parseEntries(HARVEST) as any[]).map((e) => ({
  id: `${e.date}-${slugify(e.title)}`,
  date: e.date,
  title: e.title,
  section: e.section.replace(/\s*\(ledger only\)$/, ""),
  repos: [...new Set<string>((e.Repo.match(/\b[A-Z0-9]{2,4}\b/g) || []) as string[])],
  trigger: e.Trigger,
  learning: e.Learning,
  rule: e.Rule,
  tags: e.tags,
  promoted: e.Promoted,
}));

export const lessonSections = [...new Set(lessons.map((l) => l.section))];

/** "What the harvest shows": numbered findings with a bold lead. */
export const harvestFindings = numbered(section(HARVEST, "What the harvest shows")).map(splitRule);

/** The November ledger states its own entry count ("~360 recorded entries"). */
export const novemberEntries = Number(
  (LEDGER.match(/\*\*\\?~?(\d+)\*\*\s+recorded entries/) || [])[1] || NaN,
);
if (!Number.isFinite(novemberEntries)) throw new Error("Could not read the November entry count");

export const stats = {
  repos: repos.length,
  entries: novemberEntries + lessons.length,
  lessonsSince: lessons.length,
  packs: rulePacks.length,
  coreRules: coreRules.length,
  traps: traps.length,
};

export const harvestPath = HARVEST_FILE;

/** Format "2026-12-18" as "18 December 2026" (never through a UTC Date string). */
export function longDate(iso: string): string {
  const [y, m, d] = iso.split("-").map(Number);
  const months = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
  return `${d} ${months[m - 1]} ${y}`;
}

/** Inline markdown -> HTML for short strings (code, bold, links). Input is our own repo text. */
export function inline(md: string): string {
  const esc = md.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  return esc
    .replace(/`([^`]+)`/g, "<code>$1</code>")
    .replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>")
    .replace(/(^|[^*])\*([^*\s][^*]*)\*/g, "$1<em>$2</em>");
}

export const harvestDate = longDate((HARVEST_FILE.match(/(\d{4}-\d{2}-\d{2})/) || ["", "2026-12-18"])[1]);

// ---------- interactive models (derived, keyword-matched against the skill's own text) ----------

/** Total times the traps were paid for, from the "Seen in" column. */
export const totalPaid = traps.reduce((n, t) => n + t.times, 0);

const packBySlug = new Map(packs.map((p) => [p.slug, p]));

/** Which traps belong to which concern; matched against the trap's own wording. */
const TRAP_RE: Record<string, RegExp> = {
  "stack-cloudflare": /cloudflare|worker|wrangler|200 that|trailing slash|npm 11/i,
  "stack-supabase": /postgrest|pgrst|supabase|migration|capped list/i,
  "stack-astro": /astro|typescript 7|`dist\/`/i,
  dependencies: /npm|lockfile|typescript|`dist\/`/i,
  "agent-environment": /heredoc|pkill|crlf|cp1252/i,
  verification: /health check|gate|test/i,
  "layout-css-a11y": /overflow|stylesheet|layout shift|font/i,
  "data-and-sources": /snippet|capped list|failed query|third-party host/i,
  fetching: /third-party host|snippet|200 that/i,
  "dates-and-languages": /utc|language or script/i,
  "ai-features": /model/i,
  "design-handoffs": /design export|designsync/i,
  "lessons-loop": /claude\.md/i,
  seo: /trailing slash|200 that/i,
};
const trapsFor = (slug: string) => (TRAP_RE[slug] ? traps.filter((t) => TRAP_RE[slug].test(t.trap)) : []);

/** "When you are… → read" rows from SKILL.md become runnable tasks in the session simulator. */
export const tasks = [...readWhen.entries()]
  .filter(([slug]) => packBySlug.has(slug) && !["repos", "disagreements"].includes(slug))
  .map(([slug, when]) => {
    const p = packBySlug.get(slug)!;
    return {
      slug,
      when: when.replace(/`/g, ""),
      title: p.title,
      rules: p.rules,
      headlines: p.headlines.map((h) => h.replace(/[`*]/g, "")),
      traps: trapsFor(slug).map((t) => ({ trap: t.trap.replace(/`/g, ""), times: t.times, fix: t.fix.replace(/`/g, "") })),
    };
  });

/** Stack builder: each choice adds packs; core packs always apply. */
const STACKS = [
  { id: "astro", label: "Astro", packs: ["stack-astro"] },
  { id: "cloudflare", label: "Cloudflare", packs: ["stack-cloudflare"] },
  { id: "d1", label: "D1", packs: ["stack-d1"] },
  { id: "supabase", label: "Supabase", packs: ["stack-supabase"] },
  { id: "ai", label: "AI features", packs: ["ai-features"] },
  { id: "story", label: "Data stories", packs: ["storytelling", "fetching"] },
  { id: "india", label: "Readers in India", packs: ["dates-and-languages"] },
  { id: "seo", label: "SEO", packs: ["seo"] },
  { id: "design", label: "Design exports", packs: ["design-handoffs"] },
];
export const stacks = STACKS.map((s) => ({
  ...s,
  packs: s.packs.filter((p) => packBySlug.has(p)).map((slug) => ({ slug, title: packBySlug.get(slug)!.title, rules: packBySlug.get(slug)!.rules })),
  traps: [...new Set(s.packs.flatMap((p) => trapsFor(p).map((t) => t.trap.replace(/`/g, ""))))],
}));
export const corePacks = rulePacks
  .filter((p) => p.tier === "Core")
  .map((p) => ({ slug: p.slug, title: p.title, rules: p.rules, traps: trapsFor(p.slug).map((t) => t.trap.replace(/`/g, "")) }));
export const trapTimes = Object.fromEntries(traps.map((t) => [t.trap.replace(/`/g, ""), t.times]));
