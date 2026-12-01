import type { ReactNode } from "react";
import { FOOTER_COLS, IMG } from "@/lib/content";

// Line icons on a 24px grid (Lucide / Tabler, MIT) to match the site's thin strokes.
const SOCIAL: [string, string, ReactNode][] = [
  ["Instagram", "https://www.instagram.com/boatiquecharters/", <><rect x="2" y="2" width="20" height="20" rx="5" /><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" /><path d="M17.5 6.5h.01" /></>],
  ["Facebook", "https://www.facebook.com/people/Boatique-Charters/61571767329916/", <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />],
  ["YouTube", "https://www.youtube.com/@BoatiqueCharters", <><path d="M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.55 49.55 0 0 1-16.2 0A2 2 0 0 1 2.5 17" /><path d="m10 15 5-3-5-3z" /></>],
  ["WhatsApp", "https://wa.me/6282340085519", <><path d="M3 21l1.65-3.8a9 9 0 1 1 3.4 2.9l-5.05.9" /><path d="M9 10a.5.5 0 0 0 1 0V9a.5.5 0 0 0-1 0v1a5 5 0 0 0 5 5h1a.5.5 0 0 0 0-1h-1a.5.5 0 0 0 0 1" /></>],
];

export function Footer() {
  return (
    <footer className="band">
      <div className="container footer">
        <div className="footer__brand stack" style={{ gap: 24, minWidth: 0 }}>
          <img src={IMG.logo} alt="Boatique Charters" style={{ width: 180, height: "auto", display: "block" }} />
          <p className="muted" style={{ margin: 0, maxWidth: 300, fontSize: 15, lineHeight: 1.5 }}>Your Indonesia charter and liveaboard experts. Boatique Charters PTE, 160 Robinson Road, #14-04 Singapore Business Federation Center, Singapore 068914.</p>
          <div className="row gap-8 wrap">
            {SOCIAL.map(([k, href, icon]) => (
              <a key={k} href={href} className="social" aria-label={k} title={k} target="_blank" rel="noopener noreferrer">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{icon}</svg>
              </a>
            ))}
          </div>
        </div>
        <div className="footer__cols">
        {FOOTER_COLS.map((c) => (
          <div key={c.title} className="stack" style={{ gap: 12 }}>
            <div className="eyebrow" style={{ marginBottom: 6 }}>{c.title}</div>
            {c.links.map((l) => <a key={l.label} href={l.href} className="dim" style={{ fontSize: 15, lineHeight: 1.3, letterSpacing: "-0.15px" }}>{l.label}</a>)}
          </div>
        ))}
        </div>
      </div>
      <div className="container footer__base label">
        <span>© Boatique Charters 2026</span>
        <span className="row gap-20"><a href="/terms/" className="dim">Terms</a><a href="/sitemap.xml" className="dim">Sitemap</a></span>
      </div>
    </footer>
  );
}
