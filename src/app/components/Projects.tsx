import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { type Lang, translations } from "../i18n";
import { ease, reveal } from "./reveal";

const projectMeta = [
  {
    slug: "merengue-vault",
    image: "/project-assets/merengue-vault-hall.jpg",
    href: "https://adg-merengue-vault.vercel.app/",
    tags: ["Vanilla JS", "Vite", "Supabase", "Vercel Functions", "Resend"],
  },
  {
    slug: "the-postural-interview",
    image: "/project-assets/furhat.jpg",
    href: "https://github.com/antoniodg517/the-postural-interview",
    tags: ["Kotlin", "Java", "LLMs", "Furhat", "sEMG"],
  },
  {
    slug: "kore-studio",
    image: "/project-assets/kore-studio.jpg",
    href: "https://korestudioadv.it/",
    tags: ["Next.js", "React", "UI Design", "Motion", "Responsive"],
  },
  {
    slug: "dimesport",
    image: "/project-assets/dimesport.jpg",
    href: "https://dimesport.it/",
    tags: ["WordPress", "Custom Theme", "PHP", "Editorial UX", "Responsive"],
  },
];

export function Projects({ lang }: { lang: Lang }) {
  const t = translations[lang].projects;
  const [active, setActive] = useState(0);
  const item = t.items[active];
  const meta = projectMeta[active];

  useEffect(() => {
    // Preload so switching project never flashes an empty frame.
    projectMeta.forEach(({ image }) => { new Image().src = image; });
  }, []);

  return (
    <section id="projects" className="section shell">
      <motion.div className="section-head" {...reveal()}>
        <h2>{lang === "it" ? "Lavori selezionati." : "Selected work."}</h2>
        <p>{lang === "it" ? "Quattro progetti diversi, dalla ricerca con un robot sociale ai siti per i clienti." : "Four different projects, from research with a social robot to client websites."}</p>
      </motion.div>

      <motion.div className="showcase" {...reveal(0.1)}>
        <div className="project-rail" role="tablist" aria-label={t.label}>
          {t.items.map((project, index) => (
            <button
              key={project.title}
              id={`tab-${projectMeta[index].slug}`}
              role="tab"
              aria-selected={active === index}
              aria-controls="active-project"
              className={active === index ? "is-active" : ""}
              onClick={() => setActive(index)}
              onMouseEnter={() => setActive(index)}
              onFocus={() => setActive(index)}
            >
              <strong>{project.title}</strong>
              <small>{project.status}, {project.year}</small>
            </button>
          ))}
        </div>

        <article id="active-project" className="project-stage" role="tabpanel" aria-labelledby={`tab-${meta.slug}`}>
          <div className="project-screen">
            <AnimatePresence initial={false}>
              <motion.img className="project-glow" key={`${meta.slug}-glow`} src={meta.image} alt="" aria-hidden="true" initial={{ opacity: 0 }} animate={{ opacity: 0.5 }} exit={{ opacity: 0 }} transition={{ duration: 0.9 }} />
            </AnimatePresence>
            <a className="project-image" href={meta.href} target="_blank" rel="noreferrer" aria-label={`${lang === "it" ? "Apri" : "Open"} ${item.title}`}>
              <AnimatePresence initial={false}>
                <motion.img
                  key={meta.slug}
                  src={meta.image}
                  width={1600}
                  height={1000}
                  alt={lang === "it" ? `Anteprima del progetto ${item.title}` : `${item.title} project preview`}
                  initial={{ opacity: 0, scale: 1.05 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.7, ease }}
                />
              </AnimatePresence>
            </a>
          </div>
          <motion.div className="project-copy" key={`${meta.slug}-${lang}`} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, ease }}>
            <div>
              <h3>{item.title}</h3>
              <a className="text-link" href={meta.href} target="_blank" rel="noreferrer">{lang === "it" ? "Apri progetto" : "Open project"}<ArrowUpRight /></a>
            </div>
            <div>
              <p>{item.description}</p>
              <ul className="tags">{meta.tags.map((tag) => <li key={tag}>{tag}</li>)}</ul>
            </div>
          </motion.div>
        </article>
      </motion.div>
    </section>
  );
}
