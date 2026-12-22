import { motion } from "motion/react";
import { type Lang, translations } from "../i18n";
import { reveal } from "./reveal";

const images = [
  ["/hobby-assets/barbell.webp", "/hobby-assets/running-shoe.webp"],
  ["/hobby-assets/psa-ronaldo-front.webp"],
  ["/hobby-assets/jersey.webp"],
  ["/hobby-assets/backpack-north.webp"],
];

export function Hobby({ lang }: { lang: Lang }) {
  const t = translations[lang].hobby;
  return (
    <section id="hobby" className="section shell">
      <motion.div className="section-head" {...reveal()}><h2>{t.headline}</h2><p>{t.intro}</p></motion.div>
      <ul className="hobby-list">
        {t.items.map((item, index) => (
          <motion.li key={images[index][0]} {...reveal(index * 0.08)}>
            <div className={`hobby-object ${images[index].length > 1 ? "is-pair" : ""}`}>
              {images[index].map((src) => <img key={src} src={src} alt="" loading="lazy" />)}
            </div>
            <div>
              <h3>{item.title}</h3>
              <p>{item.description}</p>
            </div>
          </motion.li>
        ))}
      </ul>
    </section>
  );
}
