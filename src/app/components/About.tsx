import { motion } from "motion/react";
import { type Lang, translations } from "../i18n";
import { reveal } from "./reveal";

export function About({ lang }: { lang: Lang }) {
  const t = translations[lang].about;
  return (
    <section id="about" className="section shell">
      <div className="about-grid">
        <motion.h2 {...reveal()}>{t.headline1}<br /><em>{t.headline2}</em></motion.h2>
        <motion.div className="about-copy" {...reveal(0.1)}>
          <p>{t.p1}</p><p>{t.p2}</p><p>{t.p3}</p>
        </motion.div>
      </div>
      <motion.dl className="facts" {...reveal(0.1)}>
        {t.stats.map((stat) => <div key={stat.label}><dt>{stat.label}</dt><dd>{stat.value}</dd></div>)}
      </motion.dl>
    </section>
  );
}
