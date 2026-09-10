import {
  Code2,
  Palette,
  Braces,
  Atom,
  Zap,
  Wind,
  Server,
  Route,
  Plug,
  Database,
  GitBranch,
  MonitorSmartphone,
  Send,
  Network,
  Sigma,
  Trophy,
} from "lucide-react";
import { FaGithub } from "react-icons/fa";

const iconMap = {
  html: Code2,
  css: Palette,
  javascript: Braces,
  react: Atom,
  vite: Zap,
  tailwind: Wind,
  node: Server,
  express: Route,
  api: Plug,
  mysql: Database,
  git: GitBranch,
  github: FaGithub,
  vscode: MonitorSmartphone,
  postman: Send,
  dsa: Network,
  algorithm: Sigma,
  leetcode: Trophy,
};

// react-icons brand glyphs don't accept `strokeWidth`, so only pass it to
// lucide's stroke-based icons.
const BRAND_ICONS = new Set(["github"]);

export default function TechIcon({ name, className = "" }) {
  const Icon = iconMap[name] || Code2;
  if (BRAND_ICONS.has(name)) {
    return <Icon className={className} />;
  }
  return <Icon className={className} strokeWidth={1.75} />;
}
