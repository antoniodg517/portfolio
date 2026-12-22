import { motion } from "motion/react";
import { Download } from "lucide-react";
import { type Lang, translations } from "../i18n";
import { reveal } from "./reveal";

export function Experience({ lang }: { lang: Lang }) {
  const t = translations[lang].experience;
  const groups = [
    { label: lang === "it" ? "Lavoro" : "Work", items: t.items.filter((item) => !("education" in item) && !("other" in item)) },
    { label: lang === "it" ? "Altra esperienza" : "Other experience", items: t.items.filter((item) => "other" in item) },
    { label: lang === "it" ? "Formazione" : "Education", items: t.items.filter((item) => "education" in item) },
  ];
  return (
    <section id="experience" className="section shell experience-layout">
      <motion.div className="experience-intro" {...reveal()}>
        <h2>{t.headline}</h2>
        <p>{lang === "it" ? "Esperienze professionali e formazione che hanno costruito il mio modo di lavorare." : "Professional experiences and education that shaped how I work."}</p>
        <a className="text-link" href="/Antonio_Del_Giudice_CV.pdf" download>{lang === "it" ? "Scarica il CV completo" : "Download full résumé"}<Download /></a>
      </motion.div>
      <div>
        {groups.map((group) => (
          <div className="timeline" key={group.label}>
            <h3 className="timeline-label">{group.label}</h3>
            {group.items.map((entry) => (
              <motion.article key={entry.role} {...reveal()}>
                <time>{entry.period}</time>
                <div>
                  <h4>{entry.role}</h4>
                  <strong>{entry.org}</strong>
                  <p>{entry.description}</p>
                  {"tech" in entry && entry.tech && <ul className="tags">{entry.tech.map((item) => <li key={item}>{item}</li>)}</ul>}
                </div>
              </motion.article>
            ))}
          </div>
        ))}
      </div>
    </section>
  );
}
