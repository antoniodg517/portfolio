import { useEffect, useState } from "react";
import { MotionConfig, motion, useScroll, useTransform } from "motion/react";
import { type Lang } from "./i18n";
import { Nav } from "./components/Nav";
import { Hero } from "./components/Hero";
import { About } from "./components/About";
import { Projects } from "./components/Projects";
import { Experience } from "./components/Experience";
import { Skills } from "./components/Skills";
import { Certifications } from "./components/Certifications";
import { Hobby } from "./components/Hobby";
import { Contact } from "./components/Contact";
import { Footer } from "./components/Footer";

const sectionIds = ["hero", "about", "projects", "experience", "skills", "certifications", "hobby", "contact"];

export default function App() {
  const [lang, setLang] = useState<Lang>("it");
  const [active, setActive] = useState("hero");
  const { scrollYProgress } = useScroll();
  // The hero sun keeps travelling down the page as a soft light, until Contact.
  const lightY = useTransform(scrollYProgress, [0, 1], ["-10vh", "62vh"]);
  const lightOpacity = useTransform(scrollYProgress, [0.04, 0.12], [0, 1]);

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  useEffect(() => {
    // A thin band at 35% of the viewport: exactly one section crosses it at a time.
    const observer = new IntersectionObserver((entries) => {
      const current = entries.find((entry) => entry.isIntersecting);
      if (current) setActive(current.target.id);
    }, { rootMargin: "-35% 0px -64% 0px" });
    sectionIds.forEach((id) => { const section = document.getElementById(id); if (section) observer.observe(section); });
    return () => observer.disconnect();
  }, []);

  const go = (id: string) => {
    const target = document.getElementById(id);
    if (!target) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const far = Math.abs(target.getBoundingClientRect().top) > window.innerHeight * 2.5;
    target.scrollIntoView({ behavior: reduce || far ? "instant" : "smooth", block: "start" });
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="site-shell">
        <a className="skip-link" href="#main-content">{lang === "it" ? "Vai al contenuto" : "Skip to content"}</a>
        <motion.div className="page-light" style={{ y: lightY, opacity: lightOpacity }} aria-hidden="true" />
        <Nav lang={lang} onLangChange={setLang} active={active} onNavigate={go} />
        <main id="main-content">
          <Hero lang={lang} onNavigate={go} />
          <About lang={lang} />
          <Projects lang={lang} />
          <Experience lang={lang} />
          <Skills lang={lang} />
          <Certifications lang={lang} />
          <Hobby lang={lang} />
          <Contact lang={lang} />
        </main>
        <Footer lang={lang} onNavigate={go} />
      </div>
    </MotionConfig>
  );
}
