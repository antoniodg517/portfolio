import { motion } from "motion/react";
import { type Lang, translations } from "../i18n";
import { reveal } from "./reveal";

const groups = [
  { key: "languages", en: "Languages", it: "Linguaggi", skills: ["Java", "JavaScript", "TypeScript", "Python", "Kotlin", "PHP", "Ruby", "SQL", "HTML", "CSS"] },
  { key: "web", en: "Frameworks & databases", it: "Framework & database", skills: ["Ruby on Rails", "React", "Next.js", "Spring Boot", "MySQL", "PostgreSQL", "Supabase"] },
  { key: "ai", en: "AI & research", it: "AI & ricerca", skills: ["Large Language Models", "Prompt engineering", "Human-Robot Interaction", "Claude Code", "GitHub Copilot"] },
  { key: "tools", en: "Tools & platforms", it: "Strumenti & piattaforme", skills: ["Git", "Linux", "Vercel", "Netlify", "WordPress", "Elementor", "Shopify"] },
  { key: "professional", en: "How I work", it: "Come lavoro", skills: ["Problem solving", "Team working", "Cybersecurity", "Project Management"] },
];

export function Skills({ lang }: { lang: Lang }) {
  const t = translations[lang].skills;
  return (
    <section id="skills" className="section shell">
      <motion.div className="section-head" {...reveal()}>
        <h2>{t.headline}</h2>
        <p>{lang === "it" ? "Tecnologie, metodo e curiosità. Il mio stack cresce intorno ai problemi reali, non alle mode del momento." : "Technology, method and curiosity. My stack grows around real problems, not passing trends."}</p>
      </motion.div>
      <div className="skill-rows">
        {groups.map((group) => (
          <motion.div className="skill-row" key={group.key} {...reveal()}>
            <h3>{group[lang]}</h3>
            <ul>{group.skills.map((skill) => <li key={skill}>{skill}</li>)}</ul>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
