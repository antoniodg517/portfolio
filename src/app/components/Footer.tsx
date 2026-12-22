import { ArrowUp } from "lucide-react";
import { type Lang } from "../i18n";

export function Footer({ lang, onNavigate }: { lang: Lang; onNavigate: (id: string) => void }) {
  return (
    <footer className="site-footer">
      <div className="shell">
        <p>© 2026 Antonio Del Giudice. {lang === "it" ? "Progettato e sviluppato con cura." : "Designed and developed with care."}</p>
        <button onClick={() => onNavigate("hero")}>{lang === "it" ? "Torna su" : "Back to top"}<ArrowUp /></button>
      </div>
    </footer>
  );
}
