import { useRef } from "react";
import { motion, useMotionTemplate, useReducedMotion, useScroll, useTransform } from "motion/react";
import { ArrowUpRight, Download, Github, Linkedin } from "lucide-react";
import { type Lang, translations } from "../i18n";
import { reveal } from "./reveal";

const hrefs = ["https://www.linkedin.com/in/antonio-del-giudice-1a7069387/", "https://github.com/antoniodg517", "/Antonio_Del_Giudice_CV.pdf"];

export function Contact({ lang }: { lang: Lang }) {
  const t = translations[lang].contact;
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  // The warm light rises as a dome and fills the section before its text reaches reading height.
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "start 0.4"] });
  const radius = useTransform(scrollYProgress, [0, 1], [44, 90]);
  const clipPath = useMotionTemplate`circle(${radius}% at 50% 60%)`;

  return (
    <section id="contact" className="contact" ref={ref}>
      <motion.div className="contact-sun" style={{ clipPath: reduce ? "none" : clipPath }} aria-hidden="true" />
      <div className="shell contact-inner">
        <motion.div {...reveal()}>
          <h2>{t.headline1}<br />{t.headline2}</h2>
          <p>{t.sub}</p>
        </motion.div>
        <motion.a className="contact-email" href="mailto:antoniodg517@gmail.com" {...reveal(0.08)}><span>antoniodg517@gmail.com</span><ArrowUpRight /></motion.a>
        <div className="contact-links">
          {t.links.map((link, index) => {
            const Icon = [Linkedin, Github, Download][index];
            const external = hrefs[index].startsWith("http");
            return <a key={link.label} href={hrefs[index]} target={external ? "_blank" : undefined} rel={external ? "noreferrer" : undefined} download={external ? undefined : true}><Icon /><span><strong>{link.label}</strong><small>{link.sub}</small></span></a>;
          })}
        </div>
      </div>
    </section>
  );
}
