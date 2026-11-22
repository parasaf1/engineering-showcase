"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect } from "react";

export function SiteHeader() {
  const pathname = usePathname() || "/";
  const german = pathname === "/de" || pathname.startsWith("/de/");
  const localPath = german ? (pathname.slice(3) || "/") : pathname;
  const enPath = localPath;
  const dePath = localPath === "/" ? "/de" : "/de" + localPath;
  const links = german
    ? [["Projekte", "/de#projekte"], ["Frontend", "/de/frontend"], ["Backend", "/de/backend"], ["KI-Systeme", "/de/ai"], ["Produkt", "/de/product"], ["Kontakt", "/de#kontakt"]]
    : [["Work", "/#projects"], ["Frontend", "/frontend"], ["Backend", "/backend"], ["AI Systems", "/ai"], ["Product", "/product"], ["Contact", "/#contact"]];
  useEffect(() => { document.documentElement.lang = german ? "de" : "en"; }, [german]);
  return <header className="site-header" lang={german ? "de" : "en"}><div className="shell nav-wrap">
    <Link className="brand" href={german ? "/de" : "/"} aria-label={german ? "Startseite" : "Home"}><span>PA</span><b>Parsa Afshar Fard</b></Link>
    <nav aria-label={german ? "Hauptnavigation" : "Primary navigation"}>
      {links.map(([label, href]) => <Link key={href} href={href}>{label}</Link>)}
      <div className="language-switch" role="group" aria-label={german ? "Sprache auswählen" : "Select language"}>
        <Link href={enPath} hrefLang="en" lang="en" aria-label="English" aria-current={!german ? "page" : undefined}>EN</Link>
        <Link href={dePath} hrefLang="de" lang="de" aria-label="Deutsch" aria-current={german ? "page" : undefined}>DE</Link>
      </div>
    </nav>
  </div></header>;
}
