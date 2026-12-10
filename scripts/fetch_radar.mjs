#!/usr/bin/env node
/**
 * Daily Spark Radar discovery & verification helper (zero external dependencies).
 *
 * Modes:
 *   1) GitHub breakout radar (deduplicated against state/seen.json):
 *        node scripts/fetch_radar.mjs --days 7 --limit 20
 *        node scripts/fetch_radar.mjs --track gamedev-3d --days 14 --limit 10
 *   2) Verify an X (Twitter) tweet via public api.fxtwitter.com:
 *        node scripts/fetch_radar.mjs --verify-tweet https://x.com/<user>/status/<id>
 */

import fs from "node:fs";
import path from "node:path";

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), "..");
const SOURCES_PATH = path.join(ROOT, "state/sources.json");
const SEEN_PATH = path.join(ROOT, "state/seen.json");

function parseArgs(argv) {
  const args = {};
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (a.startsWith("--")) {
      const k = a.slice(2);
      const next = argv[i + 1];
      if (!next || next.startsWith("--")) {
        args[k] = true;
      } else {
        args[k] = next;
        i++;
      }
    }
  }
  return args;
}

function readJson(filePath) {
  return JSON.parse(fs.readFileSync(filePath, "utf8"));
}

function ghHeaders() {
  const headers = {
    Accept: "application/vnd.github+json",
    "User-Agent": "daily-spark-radar/1.0"
  };
  const token = process.env.GH_TOKEN || process.env.GITHUB_TOKEN;
  if (token) headers.Authorization = `Bearer ${token}`;
  return headers;
}

function daysAgoIsoDate(days) {
  const d = new Date(Date.now() - days * 86400_000);
  return d.toISOString().slice(0, 10);
}

async function verifyTweet(input, seen) {
  const m = String(input).match(/(?:x\.com|twitter\.com)\/([A-Za-z0-9_]+)\/status\/(\d+)/i);
  if (!m) {
    throw new Error(`Invalid X status URL: ${input}`);
  }
  const [, handle, tweetId] = m;
  const apiUrl = `https://api.fxtwitter.com/${handle}/status/${tweetId}`;
  const res = await fetch(apiUrl, {
    headers: { "User-Agent": "daily-spark-radar/1.0" }
  });
  if (!res.ok) {
    throw new Error(`fxtwitter API returned HTTP ${res.status} for ${apiUrl}`);
  }
  const data = await res.json();
  const t = data?.tweet;
  if (!t) {
    throw new Error(`Unexpected fxtwitter payload for ${apiUrl}`);
  }
  const canonicalUrl = `https://x.com/${t.author?.screen_name || handle}/status/${t.id || tweetId}`;
  const seenIds = new Set(seen.seenTweetIds || []);
  const seenUrls = new Set(seen.seenUrls || []);

  return {
    ok: true,
    alreadySeen: seenIds.has(String(t.id || tweetId)) || seenUrls.has(canonicalUrl),
    tweet: {
      id: String(t.id || tweetId),
      url: canonicalUrl,
      authorName: t.author?.name || "",
      authorHandle: t.author?.screen_name || handle,
      createdAt: t.created_at || "",
      text: t.text || "",
      likes: t.likes ?? 0,
      retweets: t.retweets ?? 0,
      replies: t.replies ?? 0,
      bookmarks: t.bookmarks ?? 0,
      views: t.views ?? 0,
      lang: t.lang || ""
    }
  };
}

async function searchGithubRepos(query, perPage = 10) {
  const url = `https://api.github.com/search/repositories?q=${encodeURIComponent(query)}&sort=stars&order=desc&per_page=${perPage}`;
  const res = await fetch(url, { headers: ghHeaders() });
  if (!res.ok) {
    const body = await res.text().catch(() => "");
    return { ok: false, status: res.status, error: body.slice(0, 200), items: [] };
  }
  const data = await res.json();
  return { ok: true, status: res.status, items: data.items || [] };
}

async function runGithubRadar(args, sources, seen) {
  const days = Math.max(1, Number(args.days || sources.defaults?.githubWindowDays || 7));
  const limit = Math.max(1, Number(args.limit || 20));
  const targetTrack = args.track || null;
  const createdSince = daysAgoIsoDate(days);

  const seenRepos = new Set((seen.seenRepoFullNames || []).map((s) => s.toLowerCase()));
  const seenUrls = new Set((seen.seenUrls || []).map((s) => s.toLowerCase()));
  const ignorePatterns = (sources.ignoreNamePatterns || []).map((p) => new RegExp(p, "i"));

  const trackEntries = Object.entries(sources.tracks || {}).filter(
    ([key]) => !targetTrack || key === targetTrack
  );
  if (trackEntries.length === 0) {
    throw new Error(`Unknown track: ${targetTrack}`);
  }

  const dedupMap = new Map();
  const warnings = [];

  for (const [trackKey, trackCfg] of trackEntries) {
    for (const rawQuery of trackCfg.githubQueries || []) {
      const fullQuery = `${rawQuery} created:>${createdSince} archived:false fork:false`;
      const result = await searchGithubRepos(fullQuery, 10);
      if (!result.ok) {
        warnings.push({ track: trackKey, query: fullQuery, status: result.status, error: result.error });
        continue;
      }
      for (const repo of result.items) {
        const fullNameLower = String(repo.full_name || "").toLowerCase();
        const urlLower = String(repo.html_url || "").toLowerCase();
        if (seenRepos.has(fullNameLower) || seenUrls.has(urlLower)) continue;
        if (ignorePatterns.some((re) => re.test(repo.name || ""))) continue;

        const createdMs = Date.parse(repo.created_at || "");
        const ageDays = Number.isFinite(createdMs)
          ? Math.max(1, Number(((Date.now() - createdMs) / 86400_000).toFixed(1)))
          : days;
        const stars = repo.stargazers_count || 0;
        const starsPerDay = Number((stars / ageDays).toFixed(1));

        const existing = dedupMap.get(fullNameLower);
        if (existing) {
          if (!existing.tracks.includes(trackKey)) existing.tracks.push(trackKey);
          continue;
        }
        dedupMap.set(fullNameLower, {
          fullName: repo.full_name,
          url: repo.html_url,
          tracks: [trackKey],
          description: repo.description || "",
          language: repo.language || "unknown",
          stars,
          forks: repo.forks_count || 0,
          ageDays,
          starsPerDay,
          createdAt: repo.created_at,
          pushedAt: repo.pushed_at,
          topics: (repo.topics || []).slice(0, 8),
          license: repo.license?.spdx_id || null
        });
      }
    }
  }

  const candidates = [...dedupMap.values()]
    .sort((a, b) => b.starsPerDay - a.starsPerDay || b.stars - a.stars)
    .slice(0, limit);

  return {
    ok: true,
    windowDays: days,
    createdSince,
    authenticated: Boolean(process.env.GH_TOKEN || process.env.GITHUB_TOKEN),
    totalFound: dedupMap.size,
    returned: candidates.length,
    warnings,
    candidates
  };
}

const args = parseArgs(process.argv.slice(2));
const sources = readJson(SOURCES_PATH);
const seen = readJson(SEEN_PATH);

if (args["verify-tweet"]) {
  const result = await verifyTweet(args["verify-tweet"], seen);
  console.log(JSON.stringify(result, null, 2));
} else {
  const result = await runGithubRadar(args, sources, seen);
  console.log(JSON.stringify(result, null, 2));
}
