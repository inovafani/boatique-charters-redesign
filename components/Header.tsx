"use client";
import { AnimatePresence, motion } from "motion/react";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { IMG, MENUS, NAV } from "@/lib/content";
import { Button } from "./ds";
import { EASE } from "./motion";

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menu, setMenu] = useState<string | null>(null);
  const [mobile, setMobile] = useState(false);
  const [hover, setHover] = useState<string | null>(null);
  const path = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") { setMenu(null); setMobile(false); } };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("keydown", onKey);
    return () => { window.removeEventListener("scroll", onScroll); window.removeEventListener("keydown", onKey); };
  }, []);

  useEffect(() => {
    document.documentElement.style.overflow = mobile ? "hidden" : "";
  }, [mobile]);

  const light = (scrolled || !!menu) && !mobile;
  const m = menu ? MENUS[menu] : null;

  return (
    <header className={`nav ${light ? "nav--light" : ""}`} onMouseLeave={() => setMenu(null)}>
      <div className="container nav__bar">
        <a href="/" aria-label="Boatique Charters home" className="nav__logo">
          {/* both logos stay mounted and cross-fade, so the swap never flashes an unloaded image */}
          <img src={IMG.logoWhite} alt="" style={{ opacity: light ? 0 : 1 }} />
          <img src={IMG.logo} alt="Boatique Charters" style={{ opacity: light ? 1 : 0 }} />
        </a>
        <nav className="nav__links" aria-label="Primary">
          {NAV.map(([k, label, href]) => (
            <a
              key={k}
              href={href}
              className="nav__link"
              aria-expanded={menu === k}
              style={{ opacity: menu && menu !== k ? 0.55 : 1 }}
              onMouseEnter={() => setMenu(k)}
              onFocus={() => setMenu(k)}
            >
              {label}
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"
                style={{ transform: menu === k ? "rotate(180deg)" : "none", transition: "transform 200ms var(--ease-standard)" }}>
                <path d="m6 9 6 6 6-6" />
              </svg>
            </a>
          ))}
        </nav>
        <div className="row gap-12" style={{ alignItems: "center", flex: "none" }}>
          <Button variant={light ? "primary" : "white"} size="sm" href="#enquire" style={{ padding: "10px 16px" }}>Enquire now</Button>
          <button className="nav__burger label" aria-expanded={mobile} aria-controls="mobile-menu" onClick={() => setMobile((v) => !v)}>
            {mobile ? "Close" : "Menu"}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {mobile && (
          <motion.nav
            id="mobile-menu"
            aria-label="Mobile"
            className="mnav"
            initial={{ clipPath: "inset(0 0 100% 0)" }}
            animate={{ clipPath: "inset(0 0 0% 0)" }}
            exit={{ clipPath: "inset(0 0 100% 0)" }}
            transition={{ duration: 0.5, ease: EASE }}
          >
            <div className="container mnav__inner">
              {NAV.map(([k, label, href], i) => (
                <motion.div key={k} className="mnav__group" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, ease: EASE, delay: 0.15 + i * 0.05 }}>
                  <a href={href} className="mnav__top" onClick={() => setMobile(false)}>{label}</a>
                  <div className="mnav__links">
                    {MENUS[k].cols.flatMap((c) => c.links).map((l) => (
                      <a key={l.href + l.label} href={l.href} className="label dim" onClick={() => setMobile(false)}>{l.label}</a>
                    ))}
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.nav>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {m && (
          <motion.div
            key="mega"
            className="mega"
            initial={{ clipPath: "inset(0 0 100% 0)" }}
            animate={{ clipPath: "inset(0 0 0% 0)" }}
            exit={{ clipPath: "inset(0 0 100% 0)" }}
            transition={{ duration: 0.45, ease: EASE }}
          >
            <div className="container mega__inner">
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={menu}
                  className="mega__cols"
                  onMouseLeave={() => setHover(null)}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.25, ease: EASE }}
                >
                  {m.cols.map((col) => (
                    <div key={col.title} className="mega__col">
                      <div className="eyebrow mega__title">{col.title}</div>
                      {col.links.map((l, i) => (
                        <motion.a
                          key={l.href}
                          href={l.href}
                          className="mega__link"
                          aria-current={l.href === path ? "page" : undefined}
                          initial={{ opacity: 0, y: 8 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ duration: 0.4, ease: EASE, delay: 0.04 * i }}
                          onMouseEnter={() => setHover(l.href)}
                          onFocus={() => setHover(l.href)}
                          onBlur={() => setHover(null)}
                          onClick={() => setMenu(null)}
                        >
                          {/* one shared highlight that glides to whichever link is hovered */}
                          {hover === l.href && <motion.span layoutId="mega-hl" className="mega__hl" transition={{ duration: 0.3, ease: EASE }} />}
                          {l.label}
                        </motion.a>
                      ))}
                    </div>
                  ))}
                </motion.div>
              </AnimatePresence>
              <a href={m.feature.href} className="mega__feature">
                <div className="mega__img">
                  <AnimatePresence initial={false}>
                    <motion.img
                      key={m.feature.img}
                      src={m.feature.img}
                      alt=""
                      initial={{ opacity: 0, scale: 1.06 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.6, ease: EASE }}
                    />
                  </AnimatePresence>
                </div>
                <div className="mega__feature-title">{m.feature.title}</div>
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
