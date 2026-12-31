// Client-side GitHub service with caching, in-flight deduplication,
// real contribution data, and a grounded snapshot fallback so the UI never
// collapses to empty zeros when GitHub rate-limits (60 req/hr per IP) or offline.

const GITHUB_API = "https://api.github.com";
const CONTRIBUTIONS_API = "https://github-contributions-api.jogruber.de/v4";
const CACHE_TTL_MS = 30 * 60 * 1000; // 30 minutes
const CACHE_PREFIX = "vsb_github_cache_v1_";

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
    // Ignore storage quota or private browsing errors
  }
}

function isFresh(entry) {
  return Boolean(entry && Date.now() - entry.timestamp < CACHE_TTL_MS);
}

async function safeFetch(url, headers = {}) {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 8000);
  try {
    const res = await fetch(url, { headers, signal: controller.signal });
    if (!res.ok) {
      throw new Error(`Request failed (${res.status})`);
    }
    return await res.json();
  } finally {
    clearTimeout(timeout);
  }
}

function dedupe(key, fn) {
  if (inFlight.has(key)) return inFlight.get(key);
  const promise = fn().finally(() => inFlight.delete(key));
  inFlight.set(key, promise);
  return promise;
}

export async function fetchGitHubProfile(username) {
  return safeFetch(`${GITHUB_API}/users/${encodeURIComponent(username)}`, {
    Accept: "application/vnd.github+json",
  });
}

export async function fetchGitHubRepos(username, { perPage = 100 } = {}) {
  const repos = await safeFetch(
    `${GITHUB_API}/users/${encodeURIComponent(username)}/repos?sort=updated&direction=desc&per_page=${perPage}`,
    { Accept: "application/vnd.github+json" }
  );
  return repos
    .filter((repo) => !repo.fork)
    .map((repo) => ({
      id: repo.id,
      name: repo.name,
      description: repo.description,
      stars: repo.stargazers_count,
      forks: repo.forks_count,
      language: repo.language,
      updatedAt: repo.updated_at,
      url: repo.html_url,
      homepage: repo.homepage || "",
    }));
}

export async function fetchGitHubContributions(username) {
  const payload = await safeFetch(
    `${CONTRIBUTIONS_API}/${encodeURIComponent(username)}?y=last`
  );
  const contributions = Array.isArray(payload?.contributions)
    ? payload.contributions
    : [];
  const total =
    typeof payload?.total?.lastYear === "number"
      ? payload.total.lastYear
      : contributions.reduce((sum, d) => sum + (d.count || 0), 0);
  return { contributions, total };
}

// Active days snapshot fetched from GitHub contributions API so the graph
// renders real historical activity even when offline or rate-limited.
const FALLBACK_ACTIVE_DAYS = {
  "2026-02-01": { count: 2, level: 2 },
  "2026-02-03": { count: 3, level: 2 },
  "2026-02-06": { count: 3, level: 2 },
  "2026-03-09": { count: 3, level: 2 },
  "2026-03-31": { count: 7, level: 4 },
  "2026-04-01": { count: 2, level: 2 },
  "2026-04-05": { count: 4, level: 3 },
  "2026-04-06": { count: 1, level: 1 },
  "2026-08-03": { count: 1, level: 1 },
  "2026-08-04": { count: 6, level: 4 },
  "2026-08-07": { count: 3, level: 2 },
  "2026-08-08": { count: 1, level: 1 },
  "2026-08-21": { count: 4, level: 3 },
  "2026-08-24": { count: 4, level: 3 },
  "2026-09-03": { count: 2, level: 2 },
  "2026-09-04": { count: 5, level: 4 },
  "2026-09-06": { count: 1, level: 1 },
  "2026-09-10": { count: 4, level: 3 },
  "2026-09-19": { count: 1, level: 1 },
  "2026-10-21": { count: 3, level: 2 },
  "2026-10-24": { count: 2, level: 2 },
  "2026-10-25": { count: 2, level: 2 },
  "2026-10-27": { count: 3, level: 2 },
  "2026-10-28": { count: 1, level: 1 },
};

function buildFallbackContributions() {
  const end = new Date("2026-12-31T00:00:00Z");
  const days = [];
  for (let i = 364; i >= 0; i--) {
    const d = new Date(end);
    d.setUTCDate(end.getUTCDate() - i);
    const date = d.toISOString().slice(0, 10);
    const hit = FALLBACK_ACTIVE_DAYS[date];
    days.push({
      date,
      count: hit ? hit.count : 0,
      level: hit ? hit.level : 0,
    });
  }
  return days;
}

export const githubFallback = {
  profile: {
    login: "viveksinghbhandari12",
    name: "Vivek Singh Bhandari",
    bio: "Frontend Developer | React • JavaScript • CSS. Building responsive web apps & continuously learning. Open to internships and developer opportunities.",
    followers: 1,
    following: 2,
    public_repos: 18,
    avatar_url: "https://avatars.githubusercontent.com/u/211337713?v=4",
    html_url: "https://github.com/viveksinghbhandari12",
  },
  repos: [
    {
      id: 1428182357,
      name: "Pandavas",
      description:
        "PANDAYAS (PD) is an exclusive, high-performance executive fitness sanctuary communicating strength, discipline, and architectural sophistication.",
      stars: 0,
      forks: 0,
      language: "JavaScript",
      updatedAt: "2026-12-21T16:34:23Z",
      url: "https://github.com/viveksinghbhandari12/Pandavas",
      homepage: "https://pandavas.vercel.app",
    },
    {
      id: 1432482683,
      name: "Lens-Light",
      description:
        "A Full-Stack project: Lens & Light Studio is an authentic, luxury editorial portfolio website for a dedicated two-photographer team based in Bhopal, MP.",
      stars: 0,
      forks: 0,
      language: "JavaScript",
      updatedAt: "2026-12-21T16:32:59Z",
      url: "https://github.com/viveksinghbhandari12/Lens-Light",
      homepage: "https://lens-light-iota.vercel.app",
    },
    {
      id: 1435598717,
      name: "MobileFix",
      description: null,
      stars: 0,
      forks: 0,
      language: null,
      updatedAt: "2026-10-27T10:51:35Z",
      url: "https://github.com/viveksinghbhandari12/MobileFix",
      homepage: "",
    },
    {
      id: 1432508118,
      name: "lens3light",
      description: null,
      stars: 0,
      forks: 0,
      language: "JavaScript",
      updatedAt: "2026-10-24T19:07:58Z",
      url: "https://github.com/viveksinghbhandari12/lens3light",
      homepage: "",
    },
    {
      id: 1363914830,
      name: "VivekSinghBhandari",
      description:
        "A personal portfolio showcasing my skills, projects, experience, and journey as a Computer Science graduate and Full Stack Developer.",
      stars: 0,
      forks: 0,
      language: "JavaScript",
      updatedAt: "2026-09-18T18:52:51Z",
      url: "https://github.com/viveksinghbhandari12/VivekSinghBhandari",
      homepage: "",
    },
    {
      id: 1198279835,
      name: "SmartDOC_CONVERTER",
      description:
        "SMARTDOC CONVERTER is a full-stack web application that enables users to easily convert documents between multiple formats such as PDF, Word, and Images.",
      stars: 1,
      forks: 0,
      language: "JavaScript",
      updatedAt: "2026-09-13T19:29:40Z",
      url: "https://github.com/viveksinghbhandari12/SmartDOC_CONVERTER",
      homepage: "https://smartdocconverterai.vercel.app/",
    },
    {
      id: 1356279472,
      name: "break_drip",
      description:
        "A full-stack e-commerce platform for online shopping, featuring product browsing, user authentication, cart management, and a seamless checkout experience.",
      stars: 0,
      forks: 0,
      language: "JavaScript",
      updatedAt: "2026-09-10T10:51:31Z",
      url: "https://github.com/viveksinghbhandari12/break_drip",
      homepage: "https://break-drip.vercel.app",
    },
    {
      id: 1363909798,
      name: "Portfolio1",
      description:
        "A personal portfolio showcasing my skills, projects, experience, and journey as a Computer Science graduate and Full Stack Developer.",
      stars: 0,
      forks: 0,
      language: null,
      updatedAt: "2026-09-10T10:21:34Z",
      url: "https://github.com/viveksinghbhandari12/Portfolio1",
      homepage: "",
    },
    {
      id: 1202198784,
      name: "Hire-Craft",
      description:
        "HIRECRAT is a web-based platform that helps users create high-quality, professional resumes and cover letters with ease.",
      stars: 1,
      forks: 0,
      language: "JavaScript",
      updatedAt: "2026-09-06T17:52:19Z",
      url: "https://github.com/viveksinghbhandari12/Hire-Craft",
      homepage: "",
    },
    {
      id: 1344872082,
      name: "Login_App",
      description: null,
      stars: 0,
      forks: 0,
      language: "JavaScript",
      updatedAt: "2026-08-24T16:26:47Z",
      url: "https://github.com/viveksinghbhandari12/Login_App",
      homepage: "",
    },
    {
      id: 1326691305,
      name: "Portfolio",
      description:
        "A modern, responsive developer portfolio built with React, Vite, and Framer Motion, showcasing my projects, technical skills, and GitHub profile.",
      stars: 0,
      forks: 0,
      language: "JavaScript",
      updatedAt: "2026-08-21T16:26:02Z",
      url: "https://github.com/viveksinghbhandari12/Portfolio",
      homepage: "https://portfolio-dusky-two-q6ly8s6wmq.vercel.app",
    },
    {
      id: 1341685276,
      name: "Shop-Sphere",
      description:
        "ShopSphere — A full-stack e-commerce web application built with React, Node.js, Express.js, and MySQL, featuring authentication, product management, cart, orders, and REST APIs.",
      stars: 1,
      forks: 0,
      language: "JavaScript",
      updatedAt: "2026-08-21T10:40:02Z",
      url: "https://github.com/viveksinghbhandari12/Shop-Sphere",
      homepage: "",
    },
    {
      id: 1322693290,
      name: "Utility-Suite",
      description:
        "A modern React-based Utility Suite featuring a Calculator, BMI Calculator, Age Calculator, and Weather App with real-time weather data using the OpenWeather API.",
      stars: 0,
      forks: 0,
      language: "JavaScript",
      updatedAt: "2026-08-04T09:13:29Z",
      url: "https://github.com/viveksinghbhandari12/Utility-Suite",
      homepage: "https://utility-suite-hu1i.vercel.app/",
    },
    {
      id: 1176590388,
      name: "Neon-Highway-Rush",
      description:
        "A browser-based neon racing game built with React, Canvas, Node.js, and MySQL featuring traffic AI, nitro boost, and an online leaderboard.",
      stars: 1,
      forks: 0,
      language: "JavaScript",
      updatedAt: "2026-04-05T18:43:27Z",
      url: "https://github.com/viveksinghbhandari12/Neon-Highway-Rush",
      homepage: "",
    },
    {
      id: 1197445137,
      name: "Password-Generator",
      description:
        "The Password Generator is a web-based application built using React that allows users to create strong, secure, and customizable passwords instantly.",
      stars: 1,
      forks: 0,
      language: "JavaScript",
      updatedAt: "2026-03-31T16:10:01Z",
      url: "https://github.com/viveksinghbhandari12/Password-Generator",
      homepage: "",
    },
    {
      id: 1151223037,
      name: "TO-DO-LIST",
      description:
        "A simple and interactive To-Do List web application built using HTML, CSS, and JavaScript with Local Storage persistence.",
      stars: 1,
      forks: 0,
      language: "JavaScript",
      updatedAt: "2026-03-09T09:03:48Z",
      url: "https://github.com/viveksinghbhandari12/TO-DO-LIST",
      homepage: "https://jazzy-sprite-ded4cf.netlify.app/",
    },
    {
      id: 1149037897,
      name: "Thrifted",
      description:
        "A premium clothing website showcasing modern design, high-quality fashion collections, and a seamless user experience.",
      stars: 1,
      forks: 0,
      language: "HTML",
      updatedAt: "2026-03-09T07:05:21Z",
      url: "https://github.com/viveksinghbhandari12/Thrifted",
      homepage: "http://stately-snickerdoodle-1f10ca.netlify.app/",
    },
    {
      id: 1147089834,
      name: "Random_Photo",
      description: null,
      stars: 1,
      forks: 0,
      language: "HTML",
      updatedAt: "2026-02-01T07:18:02Z",
      url: "https://github.com/viveksinghbhandari12/Random_Photo",
      homepage: "",
    },
  ],
  contributions: buildFallbackContributions(),
  totalContributions: 68,
};

export async function fetchGitHubDashboard(username, { force = false } = {}) {
  const cacheKey = username.toLowerCase();
  const cached = readCache(cacheKey);

  if (!force && isFresh(cached)) {
    return {
      ...cached.data,
      source: "cache",
      fetchedAt: cached.timestamp,
    };
  }

  return dedupe(cacheKey, async () => {
    const [profileRes, reposRes, contribRes] = await Promise.allSettled([
      fetchGitHubProfile(username),
      fetchGitHubRepos(username),
      fetchGitHubContributions(username),
    ]);

    const prev = cached?.data || githubFallback;
    const anyLive =
      profileRes.status === "fulfilled" ||
      reposRes.status === "fulfilled" ||
      contribRes.status === "fulfilled";

    const profile =
      profileRes.status === "fulfilled" ? profileRes.value : prev.profile;
    const repos =
      reposRes.status === "fulfilled" ? reposRes.value : prev.repos;
    const contributions =
      contribRes.status === "fulfilled"
        ? contribRes.value.contributions
        : prev.contributions;
    const totalContributions =
      contribRes.status === "fulfilled"
        ? contribRes.value.total
        : prev.totalContributions;

    const allLive =
      profileRes.status === "fulfilled" &&
      reposRes.status === "fulfilled" &&
      contribRes.status === "fulfilled";

    const data = { profile, repos, contributions, totalContributions };

    if (anyLive) {
      writeCache(cacheKey, data);
    }

    return {
      ...data,
      source: allLive ? "live" : anyLive ? "partial" : cached ? "cache" : "snapshot",
      fetchedAt: anyLive ? Date.now() : cached?.timestamp || null,
    };
  });
}
