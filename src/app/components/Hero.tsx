import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { ArrowUpRight, Download } from "lucide-react";
import { type Lang, translations } from "../i18n";
import { ease } from "./reveal";

export function Hero({ lang, onNavigate }: { lang: Lang; onNavigate: (id: string) => void }) {
  const t = translations[lang].hero;
  const job = translations[lang].experience.items[0];
  const reduce = useReducedMotion();
  const summary = lang === "it"
    ? "Sviluppo prodotti web e software assistito dall'AI, con metodo tecnico e attenzione alle persone."
    : "I build web products and AI-assisted software with technical rigor and a human focus.";

  // The photo scrolls slightly slower than the text.
  const { scrollY } = useScroll();
  const photoY = useTransform(scrollY, [0, 900], [0, reduce ? 0 : 70]);

  return (
    <section id="hero" className="hero">
      <div className="hero-frame">
        <div className="hero-bar">
          <span className="hero-tab"><i />portfolio.tsx</span>
          <span className="hero-path">src / antonio / index</span>
        </div>

        <div className="hero-body">
          <div className="hero-copy">
            <motion.p className="hero-role" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.8, delay: 0.5 }}>{t.subtitle}</motion.p>
            <h1 className="hero-title" aria-label={`${t.title1} ${t.title2}`}>
              {[t.title1, t.title2].map((line, index) => (
                <span className="hero-line" key={line} aria-hidden="true">
                  <motion.span initial={{ y: "105%" }} animate={{ y: 0 }} transition={{ duration: 1.1, delay: 0.1 + index * 0.09, ease }}>{line}</motion.span>
                </span>
              ))}
            </h1>
            <motion.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.55, ease }}>
              <p className="hero-summary">{summary}</p>
              <div className="hero-actions">
                <button className="button" onClick={() => onNavigate("projects")}>{t.viewProjects}<ArrowUpRight /></button>
                <a className="text-link" href="/Antonio_Del_Giudice_CV.pdf" download>{t.downloadCV}<Download /></a>
              </div>
            </motion.div>
          </div>

          <motion.div className="hero-photo" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1.4, delay: 0.15 }}>
            <motion.img src="/profile.jpg" width={1080} height={1350} alt="Antonio Del Giudice" style={{ y: photoY }} initial={{ scale: 1.08 }} animate={{ scale: 1.02 }} transition={{ duration: 2, ease }} />
          </motion.div>
        </div>

        <div className="hero-status">
          <span className="hero-now"><i aria-hidden="true" />{lang === "it" ? "Ora" : "Now"}: {job.role}, {job.org.split(" - ")[0]}</span>
          <span>Poggiomarino (NA), Italia</span>
        </div>
      </div>
    </section>
  );
}
