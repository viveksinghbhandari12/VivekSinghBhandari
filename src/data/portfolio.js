// Central configuration for the whole site.
// Update this file (and the other files in src/data) to change site content —
// no need to touch any component.

export const portfolio = {
  name: "Vivek Singh Bhandari",
  shortName: "Vivek Bhandari",
  initials: "VB",
  role: "Full-Stack Developer",
  location: "India",
  tagline: "I build modern web applications from interface to backend.",
  summary:
    "Recently graduated in Computer Applications. I design and ship full-stack products with React, Node.js, Express and MySQL.",
  availability: "Open to full-stack roles",
  email: import.meta.env.VITE_EMAIL || "viveksinghbhandari12@gmail.com",
  github: import.meta.env.VITE_GITHUB_URL || "https://github.com/viveksinghbhandari12",
  githubUsername: import.meta.env.VITE_GITHUB_USERNAME || "viveksinghbhandari12",
  linkedin:
    import.meta.env.VITE_LINKEDIN_URL ||
    "https://www.linkedin.com/in/vivek-bhandari-4b24592b2/",
  leetcode:
    import.meta.env.VITE_LEETCODE_URL ||
    "https://leetcode.com/u/vivek_bhandari_05/",
  leetcodeUsername: import.meta.env.VITE_LEETCODE_USERNAME || "vivek_bhandari_05",
  resume: import.meta.env.VITE_RESUME_URL || "",
};

export const navLinks = [
  { label: "Work", href: "#projects", index: "01" },
  { label: "About", href: "#about", index: "02" },
  { label: "Skills", href: "#skills", index: "03" },
  { label: "Experience", href: "#work-experience", index: "04" },
  { label: "Notes", href: "#certificates", index: "05" },
  { label: "GitHub", href: "#github", index: "06" },
  { label: "Contact", href: "#contact", index: "07" },
];

export const about = {
  intro:
    "BCA graduate. Full-stack developer. I like building products that have a real checkout, a real database, and a UI someone can actually use.",
  paragraphs: [
    "I started by taking apart the websites I used every day. That turned into a degree, then into shipping complete applications — storefronts, document tools, and hiring products — instead of isolated tutorials.",
    "I care about code the next person can read. Clear names, small surfaces, and solving the boring reliability problems: auth, payments, file handling, inventory.",
    "Football captain in college. Same habits I bring to a team: show up prepared, talk clearly, finish the match.",
  ],
  goals:
    "Looking for a full-stack or backend-leaning role where I can keep shipping products and keep getting sharper at DSA.",
  achievements: [
    {
      title: "Captain, college football team",
      description:
        "Match strategy, training, and morale — the same discipline I use when shipping with other people.",
    },
  ],
  focusAreas: [
    {
      title: "Product engineering",
      description: "React interfaces, Node/Express APIs, MySQL underneath.",
    },
    {
      title: "Problem solving",
      description: "Daily DSA — arrays through graphs and dynamic programming.",
    },
  ],
};
