#!/usr/bin/env node
/**
 * Deterministic GitHub repository reality probe (zero external dependencies).
 * Detects hype/PPT/empty-README repos vs genuine engineering projects before Track A scoring.
 *
 * Usage:
 *   node scripts/audit_repo.mjs owner/repo
 *   node scripts/audit_repo.mjs https://github.com/owner/repo
 */

const CODE_EXT_RE = /\.(c|cc|cpp|h|hpp|cs|go|rs|py|js|mjs|cjs|ts|tsx|jsx|java|kt|swift|m|mm|rb|php|lua|zig|nim|glsl|wgsl|hlsl|frag|vert|gd|sh|bash|zsh|sql|vue|svelte)$/i;
const DOC_EXT_RE = /\.(md|mdx|rst|txt|pdf|png|jpe?g|gif|webp|svg|mp4|mov)$/i;
const TEST_PATH_RE = /(^|\/)(test|tests|__tests__|spec|specs)\/|(\.test\.|\.spec\.|_test\.go$|_test\.py$)/i;
const MANIFEST_RE = /(^|\/)(package\.json|Cargo\.toml|pyproject\.toml|requirements\.txt|go\.mod|CMakeLists\.txt|Makefile|project\.godot|.*\.uproject|.*\.csproj|Package\.swift)$/i;
const SKILL_FILE_RE = /(^|\/)(SKILL\.md|AGENTS\.md|CLAUDE\.md)$/i;

function parseRepoSlug(input) {
  if (!input) return null;
  const cleaned = String(input).trim().replace(/\.git$/i, "").replace(/\/+$/, "");
  const mUrl = cleaned.match(/github\.com\/([A-Za-z0-9_.-]+\/[A-Za-z0-9_.-]+)/i);
  if (mUrl) return mUrl[1];
  if (/^[A-Za-z0-9_.-]+\/[A-Za-z0-9_.-]+$/.test(cleaned)) return cleaned;
  return null;
}

function ghHeaders() {
  const headers = {
    Accept: "application/vnd.github+json",
    "User-Agent": "daily-spark-radar-audit/1.0"
  };
  const token = process.env.GH_TOKEN || process.env.GITHUB_TOKEN;
  if (token) headers.Authorization = `Bearer ${token}`;
  return headers;
}

async function ghGet(apiPath) {
  const res = await fetch(`https://api.github.com${apiPath}`, { headers: ghHeaders() });
  if (!res.ok) {
    const txt = await res.text().catch(() => "");
    return { ok: false, status: res.status, error: txt.slice(0, 200) };
  }
  return { ok: true, status: res.status, data: await res.json() };
}

const slug = parseRepoSlug(process.argv[2]);
if (!slug) {
  console.error("Usage: node scripts/audit_repo.mjs <owner/repo | https://github.com/owner/repo>");
  process.exit(2);
}

const repoRes = await ghGet(`/repos/${slug}`);
if (!repoRes.ok) {
  console.error(JSON.stringify({ ok: false, slug, status: repoRes.status, error: repoRes.error }, null, 2));
  process.exit(1);
}

const repo = repoRes.data;
const defaultBranch = repo.default_branch || "main";

const [langRes, treeRes, commitsRes] = await Promise.all([
  ghGet(`/repos/${slug}/languages`),
  ghGet(`/repos/${slug}/git/trees/${encodeURIComponent(defaultBranch)}?recursive=1`),
  ghGet(`/repos/${slug}/commits?per_page=10`)
]);

const now = Date.now();
const createdMs = Date.parse(repo.created_at || "");
const pushedMs = Date.parse(repo.pushed_at || "");
const ageDays = Number.isFinite(createdMs) ? Math.max(1, Number(((now - createdMs) / 86400_000).toFixed(1))) : 1;
const daysSinceLastPush = Number.isFinite(pushedMs) ? Number(((now - pushedMs) / 86400_000).toFixed(1)) : null;
const stars = repo.stargazers_count || 0;
const starsPerDay = Number((stars / ageDays).toFixed(1));

const blobs = (treeRes.ok && Array.isArray(treeRes.data?.tree) ? treeRes.data.tree : []).filter(
  (n) => n.type === "blob"
);
const codeFiles = blobs.filter((b) => CODE_EXT_RE.test(b.path));
const docFiles = blobs.filter((b) => DOC_EXT_RE.test(b.path));
const hasTests = blobs.some((b) => TEST_PATH_RE.test(b.path));
const manifests = blobs.filter((b) => MANIFEST_RE.test(b.path)).map((b) => b.path).slice(0, 10);
const skillFiles = blobs.filter((b) => SKILL_FILE_RE.test(b.path)).map((b) => b.path).slice(0, 10);
const codeFileRatio = blobs.length ? Number((codeFiles.length / blobs.length).toFixed(2)) : 0;

const topCodeFiles = [...codeFiles]
  .sort((a, b) => (b.size || 0) - (a.size || 0))
  .slice(0, 8)
  .map((b) => ({ path: b.path, sizeBytes: b.size || 0 }));

const recentCommits = (commitsRes.ok && Array.isArray(commitsRes.data) ? commitsRes.data : [])
  .slice(0, 5)
  .map((c) => ({
    sha: String(c.sha || "").slice(0, 7),
    date: c.commit?.author?.date || "",
    message: String(c.commit?.message || "").split(/\r?\n/)[0].slice(0, 100)
  }));

const languages = langRes.ok ? langRes.data : {};
const totalCodeBytes = Object.values(languages).reduce((s, n) => s + Number(n || 0), 0);

const redFlags = [];
if (repo.archived) redFlags.push("repo-archived");
if (repo.fork) redFlags.push("repo-is-fork");
if (!repo.description || repo.description.trim().length < 10) redFlags.push("weak-or-missing-description");
if (codeFiles.length === 0 && skillFiles.length === 0) redFlags.push("no-source-code-files-possible-ppt-repo");
if (blobs.length > 0 && codeFileRatio < 0.15 && skillFiles.length === 0 && stars >= 100) {
  redFlags.push("very-low-code-ratio-possible-list-or-hype");
}
if (totalCodeBytes < 1024 && skillFiles.length === 0) redFlags.push("tiny-codebase-under-1kb");
if (stars >= 400 && (repo.forks_count || 0) < Math.max(15, stars * 0.02) && totalCodeBytes < 4096) {
  redFlags.push("suspicious-star-farm-or-malware-lure");
}
if (daysSinceLastPush !== null && daysSinceLastPush > 180) redFlags.push("stale-over-180-days");
if (!repo.license?.spdx_id) redFlags.push("no-license");

const report = {
  ok: true,
  slug: repo.full_name,
  url: repo.html_url,
  description: repo.description || "",
  defaultBranch,
  createdAt: repo.created_at,
  pushedAt: repo.pushed_at,
  metrics: {
    stars,
    forks: repo.forks_count || 0,
    openIssues: repo.open_issues_count || 0,
    ageDays,
    starsPerDay,
    daysSinceLastPush,
    license: repo.license?.spdx_id || null,
    totalFiles: blobs.length,
    treeTruncated: Boolean(treeRes.data?.truncated),
    codeFileCount: codeFiles.length,
    docFileCount: docFiles.length,
    codeFileRatio,
    totalCodeBytes,
    hasTests,
    manifests,
    skillFiles,
    languages
  },
  suggestedInspectionFiles: topCodeFiles,
  recentCommits,
  redFlags
};

console.log(JSON.stringify(report, null, 2));
