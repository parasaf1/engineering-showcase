import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
type PageProps = { params: Promise<{ slug: string[] }> };
type Entry = { title: string; lead: string; role: string; points: string[]; decisions: string[]; caseHref: string | null };
const pages: Record<string, Entry> = {
  "frontend": {
    "title": "Frontend-Entwicklung",
    "lead": "Produktnahe Oberflächen mit stabiler API-Integration und verständlichen Fehlerzuständen.",
    "role": "Frontend-Entwicklung und Integration von Flutter-Clients mit Backend-Diensten.",
    "points": [
      "Flutter und Dart",
      "Authentifizierte REST-Anbindungen",
      "Onboarding und Lernabläufe in LearnAva",
      "Debugging zwischen Client und Service"
    ],
    "decisions": [
      "Benutzerführung und Fehlerszenarien als Teil der Produktqualität behandeln.",
      "Technische Entscheidungen an Wartbarkeit und Nutzerwert ausrichten."
    ],
    "caseHref": "/de/projects/lernava"
  },
  "backend": {
    "title": "Backend / Full-Stack",
    "lead": "Zuverlässige APIs, kontrollierte Berechtigungen und nachvollziehbare Zustandsübergänge.",
    "role": "Python-Services implementieren, Schnittstellen prüfen und Workflows testen.",
    "points": [
      "Python und FastAPI",
      "Authentifizierung und Zugriffskontrolle",
      "Persistente Aufgaben und Freigaben in Extera",
      "Geschützte Medienbereitstellung in LearnAva"
    ],
    "decisions": [
      "Sicherheitsgrenzen im Service durchsetzen.",
      "Fehlversuche, Wiederholungen und Zustandsänderungen explizit modellieren."
    ],
    "caseHref": "/de/projects/ai-company"
  },
  "ai": {
    "title": "KI-Systeme",
    "lead": "Agenten und KI-Modelle unter klaren Regeln, Freigaben und nachvollziehbarer Ausführung.",
    "role": "Architektur, Routing und Verifikation von KI-Workflows.",
    "points": [
      "Multi-Agenten-Architektur und Modell-Routing",
      "Freigabeabhängige Ausführung und Mandantenisolierung",
      "Getestete lokale persische Spracherkennung",
      "Reale, explizit freigegebene kostenlose Modellinferenz"
    ],
    "decisions": [
      "Eine Sprachäußerung ersetzt niemals Anmeldung oder Freigabe.",
      "Produktionsreife nur nach realen End-to-End-Tests behaupten."
    ],
    "caseHref": "/de/projects/ai-company"
  },
  "product": {
    "title": "Technische Produktentwicklung",
    "lead": "Von Anforderungen und Entscheidungen zu funktionierenden, testbaren Produkten.",
    "role": "Produktziele in umsetzbare technische Meilensteine übersetzen und koordinieren.",
    "points": [
      "Anforderungsanalyse und Priorisierung",
      "Koordination von Frontend, Backend und KI",
      "Testorientierte Auslieferung",
      "Architekturentscheidungen und Fehleranalyse"
    ],
    "decisions": [
      "Wichtige Geschäftsabläufe vor optionaler Optimierung prüfen.",
      "Verantwortung und Qualitätsabnahme bleiben beim Menschen."
    ],
    "caseHref": "/de/projects/lernava"
  },
  "projects/ai-company": {
    "title": "Extera AI Company / SEVERUS",
    "lead": "Kontrollierte KI-Agentenplattform mit einer persönlichen Assistenz und lokalem Spracheingang.",
    "role": "Systemdesign, Implementierung, Sicherheitsgrenzen und reale Windows-Validierung.",
    "points": [
      "Kontrollierte Ausführung, Freigaben und Modell-Routing",
      "Ein tatsächlicher kostenloser Modellaufruf lieferte eine persische Antwort.",
      "Lokale Mikrofonaufnahme und persisches Speech-to-Text wurden auf Windows getestet.",
      "1.315 Offline-Regressionstests und Windows-Integrationsprüfungen im Entwicklungszweig erfolgreich."
    ],
    "decisions": [
      "Private Prompts, Quellcode, Schlüssel und Geschäftsdaten werden nicht veröffentlicht.",
      "Phase 14 ist noch nicht abgeschlossen: gesprochene Antwort, authentische Agentenmissionen und Betrieb bleiben offene Kriterien.",
      "Lokale Spracherkennung hat auf CPU noch deutliche Antwortverzögerungen."
    ],
    "caseHref": null
  },
  "projects/lernava": {
    "title": "LearnAva",
    "lead": "Sprachlern- und Prüfungsvorbereitungsprodukt mit Flutter, FastAPI und KI-gestützten Abläufen.",
    "role": "Produktentwicklung von Client, Backend und Audio-Funktionen.",
    "points": [
      "Flutter und Dart mit Python und FastAPI",
      "Geschützte Medien für berechtigte Lernende",
      "Prüfungsvorbereitung und Sprechübungen",
      "Automatisierte Qualitäts- und Zugriffstests"
    ],
    "decisions": [
      "Lernmedien vor der Auslieferung überprüfen.",
      "Zugriff und Benutzerkontext auch bei KI-Inhalten schützen."
    ],
    "caseHref": null
  }
};
export function generateStaticParams() {
  return Object.keys(pages).map((route) => ({ slug: route.split("/") }));
}
export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const suffix = (await params).slug.join("/");
  const page = pages[suffix];
  if (!page) return {};
  return { title: page.title + " – Engineering-Portfolio", description: page.lead,
    alternates: { canonical: "/de/" + suffix, languages: { de: "/de/" + suffix, en: "/" + suffix } } };
}
export default async function GermanDetail({ params }: PageProps) {
  const suffix = (await params).slug.join("/");
  const page = pages[suffix];
  if (!page) notFound();
  return <main lang="de">
    <section className="page-hero shell"><p className="eyebrow">{suffix.startsWith("projects/") ? "Technische Fallstudie" : "Fachgebiet"}</p>
      <h1>{page.title}</h1><p className="lede">{page.lead}</p></section>
    <div className="case-layout shell">
      <aside aria-label="Zusammenfassung"><p className="section-label">Meine Rolle</p><p>{page.role}</p></aside>
      <article className="case-body">
        <section className="case-section"><h2>Nachweise und Kompetenzen</h2><ul>{page.points.map((x) => <li key={x}>{x}</li>)}</ul></section>
        <section className="case-section"><h2>Technische Entscheidungen und Grenzen</h2><ul>{page.decisions.map((x) => <li key={x}>{x}</li>)}</ul></section>
        <section className="case-section ip-note"><h2>Vertraulichkeit</h2><p>Private Implementierungen, Schlüssel, Prompts und personenbezogene Daten werden nicht veröffentlicht. Die Angaben beschreiben geprüfte, freigegebene Engineering-Ergebnisse.</p></section>
        <p><Link className="text-link" href={page.caseHref ?? "/de"}>{page.caseHref ? "Zugehörige Fallstudie →" : "Zur deutschen Startseite →"}</Link></p>
      </article>
    </div>
  </main>;
}
