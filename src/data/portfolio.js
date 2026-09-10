// Central configuration for the whole site.
// Update this file (and the other files in src/data) to change site content —
// no need to touch any component.

export const portfolio = {
  name: "Vivek Bhandari",
  initials: "VB",
  role: "Full Stack Developer",
  location: "India",
  tagline: "I build things for the web.",
  summary:
    "I build responsive web applications with React, Node.js and MySQL, while sharpening my problem-solving skills through DSA and LeetCode.",
  availability: "Available for opportunities",
  email: import.meta.env.VITE_EMAIL || "viveksinghbhandari12@gmail.com",
  github: import.meta.env.VITE_GITHUB_URL || "https://github.com/viveksinghbhandari12",
  githubUsername: import.meta.env.VITE_GITHUB_USERNAME || "viveksinghbhandari12",
  linkedin:
    import.meta.env.VITE_LINKEDIN_URL ||
    "https://www.linkedin.com/in/vivek-bhandari-4b24592b2/",
  leetcode:
    import.meta.env.VITE_LEETCODE_URL ||
    "https://leetcode.com/u/vicky_bhandari_2005/",
  leetcodeUsername: import.meta.env.VITE_LEETCODE_USERNAME || "vicky_bhandari_2005",
  resume: import.meta.env.VITE_RESUME_URL || "",
};

export const navLinks = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Experience", href: "#experience" },
  { label: "Certificates", href: "#certificates" },
  { label: "GitHub", href: "#github" },
  { label: "Contact", href: "#contact" },
];

export const about = {
  intro:
    "I'm a recent graduate who writes full-stack JavaScript for a living — and for fun. Most days that means shipping a React interface in the morning and untangling a MySQL query in the afternoon.",
  paragraphs: [
    "My path into development started with curiosity about how the websites I used every day were actually built. That curiosity turned into a degree, a stack of side projects, and a habit of reading source code for fun.",
    "I care about writing code that's easy for the next person (often future me) to understand. That means clear naming, small functions, and tests where they earn their keep — not process for its own sake.",
    "Outside of feature work, I spend time on data structures and algorithms. It's the part of the job that feels the most like solving a puzzle, and it's made me a noticeably better engineer at everything else.",
  ],
  goals:
    "Right now I'm looking for a full-stack or backend-leaning role where I can keep building real products and keep getting sharper at DSA alongside people who'll push me.",
  achievements: [
    {
      title: "Captain, college football team",
      description:
        "Led the team through match strategy, training, and morale — the same discipline and teamwork I bring to shipping code with others.",
    },
  ],
  focusAreas: [
    {
      title: "Full-stack development",
      description: "React on the front end, Node/Express on the back, MySQL underneath.",
    },
    {
      title: "Problem solving",
      description: "Daily DSA practice — arrays to graphs to dynamic programming.",
    },
    {
      title: "Clean interfaces",
      description: "Accessible, responsive UI that holds up on a 6-inch screen and a 27-inch monitor.",
    },
    {
      title: "Continuous learning",
      description: "Reading source, shipping small tools, and revisiting fundamentals often.",
    },
  ],
};
