"use client";

import { usePathname } from "next/navigation";

export function SiteFooter() {
  const german = (usePathname() || "").startsWith("/de");
  return <footer className="site-footer" lang={german ? "de" : "en"}><div className="shell footer-grid">
    <div><b>Parsa Afshar Fard</b><p>{german ? "Produktentwickler & Software Engineer" : "Product Builder & Software Engineer"}</p></div>
    <div className="footer-links"><a href="mailto:afsharparsa725@gmail.com">afsharparsa725@gmail.com</a><a href="https://github.com/parasaf1" rel="noreferrer">github.com/parasaf1</a><a href="https://github.com/parasaf1/engineering-showcase" rel="noreferrer">{german ? "Öffentliche Projektnachweise" : "Public engineering evidence"}</a></div>
  </div></footer>;
}
