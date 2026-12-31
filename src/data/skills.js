// Each skill can optionally include a `level` (1-4) if you want to show a
// meaningful proficiency indicator. Omit it to hide the indicator entirely —
// don't add fake percentages.

export const skillGroups = [
  {
    id: "frontend",
    title: "Frontend",
    skills: [
      { name: "HTML", icon: "html", description: "Semantic, accessible markup." },
      { name: "CSS", icon: "css", description: "Layout, animation, responsive design." },
      { name: "JavaScript", icon: "javascript", description: "ES2022+, comfortable without a framework." },
      { name: "React", icon: "react", description: "Hooks, context, component architecture." },
      { name: "Next.js", icon: "nextjs", description: "Production React apps, CRM views, and routing." },
      { name: "Vite", icon: "vite", description: "Fast local dev and optimized builds." },
      { name: "Tailwind CSS", icon: "tailwind", description: "Utility-first styling at speed." },
      { name: "Framer Motion", icon: "motion", description: "React Library for animation and visuals" },
    ],
  },
  {
    id: "backend",
    title: "Backend",
    skills: [
      { name: "Node.js", icon: "node", description: "Server-side JavaScript runtime." },
      { name: "Express", icon: "express", description: "REST APIs and middleware." },
      { name: "REST APIs", icon: "api", description: "Designing and consuming HTTP APIs." },
    ],
  },
  {
    id: "database",
    title: "Database",
    skills: [
      { name: "MySQL", icon: "mysql", description: "Relational schema design and queries." },
      { name: "MongoDB", icon: "mongo", description: "NoSQL database design, document modeling, and data management." },
      ],
  },
  {
    id: "tools",
    title: "Tools",
    skills: [
      { name: "Git", icon: "git", description: "Branching, rebasing, resolving conflicts." },
      { name: "GitHub", icon: "github", description: "Collaboration, issues, actions." },
      { name: "VS Code", icon: "vscode", description: "Daily driver editor." },
      { name: "Postman", icon: "postman", description: "API testing and documentation." },
      { name: "Vercel", icon: "github", description: "Frontend deploys and previews." },
    ],
  },
  {
    id: "problem-solving",
    title: "Problem solving",
    skills: [
      { name: "Data Structures", icon: "dsa", description: "Arrays, trees, graphs, hash maps." },
      { name: "Algorithms", icon: "algorithm", description: "Sorting, searching, recursion, DP." },
      { name: "LeetCode", icon: "leetcode", description: "Daily practice, pattern recognition." },
    ],
  },
];
