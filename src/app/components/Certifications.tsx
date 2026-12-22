import { useMemo, useState } from "react";
import { motion } from "motion/react";
import { ChevronDown, Search } from "lucide-react";
import { type Lang, translations } from "../i18n";
import { ease, reveal } from "./reveal";

const learnn = [
  ["AI e ChatGPT", "30/09/2025", "13h", "109"], ["Email Marketing", "15/11/2025", "9h", "65"], ["Python", "22/09/2025", "3h", "63"], ["Graphic Design con Canva", "17/10/2025", "5h", "63"], ["JavaScript", "19/09/2025", "4h", "49"], ["Slide e Presentazioni", "18/02/2025", "4h", "35"], ["Remote Working", "20/10/2025", "4h", "38"], ["Canva Avanzato", "17/12/2025", "4h", "34"], ["Web Design con Webflow", "18/10/2025", "4h", "25"], ["Cybersecurity", "25/09/2025", "3h", "51"], ["Brand Management", "15/10/2025", "3h", "27"], ["Project Management", "14/10/2025", "2h", "47"], ["E-Commerce Operations", "13/10/2025", "2h", "20"], ["Figma Basics", "16/10/2025", "1h", "16"], ["Business English", "09/12/2025", "1h", "10"],
];
const anthropic = ["Claude 101", "Claude Code 101", "Claude Code in Action", "Claude Platform 101", "Introduction to Claude Cowork", "Introduction to Agent Skills", "Introduction to Subagents", "Introduction to Model Context Protocol", "Model Context Protocol: Advanced Topics", "Building with the Claude API", "Claude with Amazon Bedrock", "Claude with Google Vertex AI", "AI Fluency: Framework & Foundations", "AI Fluency: AI Capabilities & Limitations", "AI Fluency for Nonprofits", "AI Fluency for Small Businesses", "AI Fluency for Educators", "AI Fluency for Students", "AI Fluency for Builders", "Teaching the AI Fluency Framework"];

type Provider = "Anthropic" | "Learnn";
const rows = [
  ...anthropic.map((name) => ({ provider: "Anthropic" as Provider, name, date: "2026", length: "" })),
  ...learnn.map(([name, date, hours, lessons]) => ({ provider: "Learnn" as Provider, name, date, length: `${hours}, ${lessons}` })),
];
// The certificates closest to the work shown on this page.
const highlights: Record<Provider, string[]> = {
  Anthropic: ["Building with the Claude API", "Claude Code in Action", "Model Context Protocol: Advanced Topics", "Introduction to Agent Skills", "AI Fluency: Framework & Foundations"],
  Learnn: ["Python", "JavaScript", "Cybersecurity", "AI e ChatGPT", "Web Design con Webflow"],
};
const providers: Provider[] = ["Anthropic", "Learnn"];
const count = (provider: Provider) => rows.filter((row) => row.provider === provider).length;

export function Certifications({ lang }: { lang: Lang }) {
  const t = translations[lang].certifications;
  const [query, setQuery] = useState("");
  const [provider, setProvider] = useState<"all" | Provider>("all");
  const [expanded, setExpanded] = useState(false);
  const filtered = useMemo(
    () => rows.filter((row) => (provider === "all" || row.provider === provider) && `${row.provider} ${row.name}`.toLowerCase().includes(query.trim().toLowerCase())),
    [provider, query],
  );
  const toggleArchive = () => {
    if (expanded) { setQuery(""); setProvider("all"); }
    setExpanded((value) => !value);
  };

  return (
    <section id="certifications" className="section shell">
      <motion.div className="section-head" {...reveal()}>
        <h2>{t.headline}</h2>
        <p>{lang === "it" ? "Formazione continua su intelligenza artificiale, sviluppo, design e gestione dei progetti." : "Continuous learning across artificial intelligence, development, design and project management."}</p>
      </motion.div>

      <motion.div className="cert-panel" {...reveal(0.1)}>
        {expanded ? (
          <motion.div id="cert-archive" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.4, ease }}>
            <div className="cert-controls">
              <label className="cert-search"><Search /><input type="search" value={query} onChange={(event) => setQuery(event.target.value)} aria-label={lang === "it" ? "Cerca una certificazione" : "Search a certification"} placeholder={lang === "it" ? "Cerca una certificazione" : "Search a certification"} /></label>
              <div className="provider-filters" role="group" aria-label={lang === "it" ? "Filtra per ente" : "Filter by provider"}>
                {(["all", ...providers] as const).map((item) => <button key={item} className={provider === item ? "is-active" : ""} aria-pressed={provider === item} onClick={() => setProvider(item)}>{item === "all" ? (lang === "it" ? "Tutte" : "All") : item} <span>{item === "all" ? rows.length : count(item)}</span></button>)}
              </div>
            </div>
            <ul className="cert-list">
              {filtered.map((row) => <li key={`${row.provider}-${row.name}`}><strong>{row.name}</strong><span>{row.provider}</span><span>{row.date}</span><span>{row.length && `${row.length} ${t.lessons}`}</span></li>)}
              {filtered.length === 0 && <li className="cert-empty">{lang === "it" ? "Nessuna certificazione con questo nome. Prova con un'altra parola." : "No certification with that name. Try another word."}</li>}
            </ul>
          </motion.div>
        ) : (
          <div className="cert-groups">
            {providers.map((item) => (
              <div key={item}>
                <h3>{item}<span>{count(item)}</span></h3>
                <ul>{highlights[item].map((name) => <li key={name}>{name}</li>)}</ul>
              </div>
            ))}
          </div>
        )}
        <button className="show-more" onClick={toggleArchive} aria-expanded={expanded}>{expanded ? (lang === "it" ? "Chiudi l’archivio" : "Close the archive") : (lang === "it" ? `Vedi tutte le ${rows.length}` : `See all ${rows.length}`)}<ChevronDown className={expanded ? "is-open" : ""} /></button>
      </motion.div>
    </section>
  );
}
