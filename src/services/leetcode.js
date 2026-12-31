import { dsaStats } from "../data/dsa";

// Lightweight client-side LeetCode fetcher using a CORS-friendly public API
// with 60-min caching and a grounded snapshot fallback so rate limits (429)
// or Render cold starts never reset stats back to zero.
const LEETCODE_API = "https://alfa-leetcode-api.onrender.com";
const CACHE_TTL_MS = 60 * 60 * 1000;
const CACHE_PREFIX = "vsb_leetcode_cache_v1_";

const inFlight = new Map();

function readCache(key) {
  try {
    const raw = window.localStorage.getItem(CACHE_PREFIX + key);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed.timestamp !== "number") return null;
    return parsed;
  } catch {
    return null;
  }
}

function writeCache(key, data) {
  try {
    window.localStorage.setItem(
      CACHE_PREFIX + key,
      JSON.stringify({ timestamp: Date.now(), data })
    );
  } catch {
    // Ignore storage quota or private mode errors
  }
}

function isFresh(entry) {
  return Boolean(entry && Date.now() - entry.timestamp < CACHE_TTL_MS);
}

export async function fetchLeetCodeStats(username, { force = false } = {}) {
  const key = username.toLowerCase();
  const cached = readCache(key);

  if (!force && isFresh(cached)) {
    return { stats: cached.data, source: "cache" };
  }

  if (inFlight.has(key)) return inFlight.get(key);

  const req = (async () => {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 8000);
    try {
      const res = await fetch(`${LEETCODE_API}/${encodeURIComponent(username)}/solved`, {
        signal: controller.signal,
      });
      if (!res.ok) throw new Error(`LeetCode API error ${res.status}`);
      const json = await res.json();

      if (typeof json?.solvedProblem !== "number") {
        throw new Error("Unexpected LeetCode API response");
      }

      const acAll = json.acSubmissionNum?.find((x) => x.difficulty === "All")?.submissions;
      const totAll = json.totalSubmissionNum?.find((x) => x.difficulty === "All")?.submissions;

      const stats = {
        ...dsaStats,
        totalSolved: json.solvedProblem,
        easy: json.easySolved ?? dsaStats.easy,
        medium: json.mediumSolved ?? dsaStats.medium,
        hard: json.hardSolved ?? dsaStats.hard,
        acceptedSubmissions: acAll ?? dsaStats.acceptedSubmissions,
        totalSubmissions: totAll ?? dsaStats.totalSubmissions,
      };

      writeCache(key, stats);
      return { stats, source: "live" };
    } catch {
      if (cached?.data) return { stats: cached.data, source: "cache" };
      return { stats: dsaStats, source: "snapshot" };
    } finally {
      clearTimeout(timeout);
      inFlight.delete(key);
    }
  })();

  inFlight.set(key, req);
  return req;
}
