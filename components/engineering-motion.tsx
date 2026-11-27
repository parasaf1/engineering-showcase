import Image from "next/image";

const studies = [
  { name: "LearnAva", image: "/brand/learnava-flow.gif", slug: "lernava" },
  { name: "Extera / SEVERUS", image: "/brand/extera-flow.gif", slug: "ai-company" },
];

export function EngineeringMotion({ german = false }: { german?: boolean }) {
  const prefix = german ? "/de" : "";
  return <section className="section shell engineering-motion" id="motion">
    <p className="section-label">{german ? "Engineering in Bewegung" : "Engineering in motion"}</p>
    <div className="section-heading"><h2>{german ? "Systeme verstehen" : "How the systems fit together"}</h2><p>{german ? "Konzeptionelle Animationen, keine Aufnahmen der laufenden Produkte." : "Conceptual motion studies, not recordings of live product interfaces."}</p></div>
    <div className="motion-grid">{studies.map(study => <article key={study.slug}>
      <Image src={study.image} alt={german ? study.name + " – konzeptioneller Ablauf" : study.name + " conceptual workflow"} width={360} height={124} unoptimized />
      <div className="motion-caption"><b>{study.name}</b><a href={prefix + "/projects/" + study.slug}>{german ? "Fallstudie ansehen" : "Read case study"} →</a></div>
    </article>)}</div>
    <a className="button secondary" href="https://github.com/parasaf1">{german ? "GitHub-Profil und Aktivität ansehen" : "Explore GitHub profile and activity"}</a>
  </section>;
}
