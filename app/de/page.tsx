import { EngineeringMotion } from "@/components/engineering-motion";
import type { Metadata } from "next";
import Link from "next/link";
import { loadProjectData } from "@/lib/projects";

export const metadata: Metadata = {
  title: "Portfolio auf Deutsch | Parsa Afshar Fard",
  description: "Softwareentwicklung, Backend, KI-Systeme und Produktumsetzung – das technische Portfolio von Parsa Afshar Fard.",
  alternates: { canonical: "/de", languages: { de: "/de", en: "/" } },
  openGraph: { type: "website", url: "/de", title: "Parsa Afshar Fard – Engineering-Portfolio",
    description: "Frontend, Backend, KI-Systeme und Produktentwicklung mit überprüfbaren Projektergebnissen." },
};
const rollen = [
  { href: "/de/frontend", name: "Frontend-Entwicklung", detail: "Benutzerfreundliche Oberflächen, API-Integration und Fehlersuche." },
  { href: "/de/backend", name: "Backend / Full-Stack", detail: "Python, FastAPI, Authentifizierung und persistente Workflows." },
  { href: "/de/ai", name: "KI-Systeme", detail: "Agentenarchitektur, Modell-Routing, Berechtigungen und Validierung." },
  { href: "/de/product", name: "Produktentwicklung", detail: "Anforderungen, Umsetzung, Qualitätssicherung und technische Koordination." },
];

export default function GermanHome() {
  const extera = loadProjectData("ai-company");
  return <main lang="de">
    <section className="hero shell">
      <p className="eyebrow">Parsa Afshar Fard · Umzug nach Wien geplant</p>
      <h1>Produktentwickler <span>&amp; Software Engineer</span></h1>
      <p className="hero-copy">Ich entwickle digitale Produkte von der Idee bis zu überprüfbaren Funktionen: Frontend, Backend, KI-Systeme und technische Koordination.</p>
      <p><b>Deutsch:</b> B2 (Selbsteinschätzung) · <b>Geplanter Standort:</b> Wien, Österreich</p>
      <div className="hero-actions"><a className="button" href="#projekte">Projekte ansehen</a><a className="button secondary" href="mailto:afsharparsa725@gmail.com">Kontakt aufnehmen</a><a className="button secondary" href="https://github.com/parasaf1">GitHub-Profil</a></div>
      <div className="role-strip"><span>Frontend</span><span>Backend</span><span>KI-Systeme</span><span>Produktumsetzung</span></div>
    </section>
    <section className="section shell"><p className="section-label">Kompetenzfelder</p>
      <div className="section-heading"><h2>Was ich einbringen kann</h2><p>Vier Bereiche, eine praktische Engineering-Grundlage.</p></div>
      <div className="track-grid">{rollen.map((rolle, index) => <Link className="track-card" href={rolle.href} key={rolle.href}><span>0{index + 1}</span><h3>{rolle.name}</h3><p>{rolle.detail}</p><b>Mehr erfahren →</b></Link>)}</div>
    </section>
    <section className="section project-section" id="projekte"><div className="shell">
      <p className="section-label">Ausgewählte Projekte</p>
      <div className="section-heading"><h2>Technik mit überprüfbaren Ergebnissen</h2><p>Öffentliche Fallstudien; der proprietäre Quellcode bleibt privat.</p></div>
      <div className="projects-grid">
        <article className="project-card"><p className="eyebrow">KI-Plattform und persönliche Assistenz</p><h3>Extera AI Company / SEVERUS</h3>
          <p>Kontrollierte Multi-Agenten-Architektur, Modell-Routing, Freigaben und lokale Sprachverarbeitung.</p>
          <p><b>Projektstatus:</b> {extera.current_milestone.match(/Phase\s+\d+[A-Z]?/i)?.[0] ?? "Extera"} – in Entwicklung</p>
          <p>Live-Tests mit einem kostenlosen KI-Modell und lokaler persischer Spracherkennung; die vollständige Betriebsfreigabe steht noch aus.</p>
          <Link className="text-link" href="/de/projects/ai-company">Fallstudie lesen →</Link>
        </article>
        <article className="project-card"><p className="eyebrow">Sprachenlernen und Prüfungsvorbereitung</p><h3>LearnAva</h3>
          <p>Flutter-Anwendung und FastAPI-Backend mit geschützten Lerninhalten, Audio-Workflows und KI-gestütztem Lernen.</p>
          <p><b>Projektstatus:</b> Aktive Entwicklung · geprüfte Audio- und Prüfungsabläufe</p>
          <Link className="text-link" href="/de/projects/lernava">Fallstudie lesen →</Link>
        </article>
      </div>
    </div></section>
    <EngineeringMotion german />
    <section className="section shell"><p className="section-label">Meine Arbeitsweise</p><h2>KI-unterstützt, menschlich geprüft</h2>
      <div className="approach-list"><p><b>Praxisorientiert.</b> Entwicklung anhand echter Produktanforderungen.</p>
        <p><b>Nachvollziehbar.</b> Sicherheit, Berechtigungen und Fehlerbehandlung mitdenken.</p>
        <p><b>Geprüft.</b> Tests und reale Integrationen statt unbelegter Versprechen.</p></div>
    </section>
    <section className="contact-section" id="kontakt"><div className="shell contact-grid">
      <div><p className="section-label">Kontakt</p><h2>Interesse an einer Zusammenarbeit in Softwareentwicklung oder KI?</h2></div>
      <div><a href="mailto:afsharparsa725@gmail.com">afsharparsa725@gmail.com</a><a href="https://github.com/parasaf1" rel="noreferrer">GitHub / parasaf1</a></div>
    </div></section>
  </main>;
}
