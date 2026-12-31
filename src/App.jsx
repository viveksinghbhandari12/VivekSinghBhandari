import { useTheme } from "./hooks/useTheme";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import WorkExperience from "./components/WorkExperience";
import Experience from "./components/Experience";
import Certificates from "./components/Certificates";
import GitHubSection from "./components/GitHubSection";
import LeetCode from "./components/LeetCode";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import CommandPalette from "./components/CommandPalette";
import { ScrollProgress, BackToTop } from "./components/ScrollUtilities";

export default function App() {
  const { theme, toggleTheme } = useTheme();

  return (
    <div className="relative min-h-screen bg-bg text-ink">
      <a href="#projects" className="skip-link">
        Skip to work
      </a>
      <ScrollProgress />
      <Navbar theme={theme} toggleTheme={toggleTheme} />
      <main>
        <Hero />
        <Projects />
        <About />
        <Skills />
        <WorkExperience />
        <Experience />
        <LeetCode />
        <Certificates />
        <GitHubSection />
        <Contact />
      </main>
      <Footer />
      <BackToTop />
      <CommandPalette toggleTheme={toggleTheme} />
    </div>
  );
}
