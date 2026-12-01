"use client";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { DEST_OPTIONS, GUEST_OPTIONS, TIER_OPTIONS } from "@/lib/content";
import { Button, TextInput } from "../ds";
import { EASE, Reveal, SplitHeading } from "../motion";

const CONTACT = [
  ["WhatsApp", "+62 823 4008 5519", "https://wa.me/6282340085519"],
  ["Instagram", "@boatiquecharters", "https://instagram.com/boatiquecharters"],
  ["Office", "160 Robinson Rd · Singapore 068914", null],
] as const;

export function Enquire() {
  const [sent, setSent] = useState(false);
  return (
    <section id="enquire" className="band band--dark" style={{ padding: "120px 0" }}>
      <div className="container grid-2" style={{ gap: 64, alignItems: "start" }}>
        <div className="stack" style={{ gap: 24 }}>
          <SplitHeading className="h h--cta">Tell us the week. We&apos;ll find the yacht.</SplitHeading>
          <Reveal className="stack" style={{ gap: 24 }} delay={0.15}>
            <p className="lede on-dark-muted" style={{ maxWidth: 440 }}>Share your dates, group and region. A charter specialist replies with yachts that are actually available. Nothing is held or charged until you approve.</p>
            <div className="list list--dark" style={{ marginTop: 24 }}>
              {CONTACT.map(([k, v, href]) => {
                const inner = <><span className="on-dark-muted">{k}</span><span style={{ textAlign: "right" }}>{v}</span></>;
                return href
                  ? <a key={k} href={href} className="list__row label dim">{inner}</a>
                  : <div key={k} className="list__row label">{inner}</div>;
              })}
            </div>
          </Reveal>
        </div>
        <Reveal className="enquire__card" delay={0.2}>
          <AnimatePresence mode="wait" initial={false}>
            {!sent ? (
              // shortcut: no backend in the design; submit only validates and shows the thank-you state. Wire to a form endpoint/CRM before launch.
              <motion.form
                key="form"
                onSubmit={(e) => { e.preventDefault(); setSent(true); }}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.35, ease: EASE }}
              >
                <div className="form-grid">
                  <TextInput label="Destination" name="destination" as="select" options={DEST_OPTIONS} />
                  <TextInput label="Collection" name="collection" as="select" options={TIER_OPTIONS} />
                  <TextInput label="Preferred dates" name="dates" placeholder="e.g. Oct 2027, 7 nights" />
                  <TextInput label="Guests" name="guests" as="select" options={GUEST_OPTIONS} />
                  <TextInput label="Full name" name="name" placeholder="Your name" autoComplete="name" required />
                  <TextInput label="Email" name="email" type="email" placeholder="you@email.com" autoComplete="email" required />
                  <TextInput label="Anything we should know" name="notes" as="textarea" placeholder="Diving, kids aboard, celebrations, dietary needs…" style={{ gridColumn: "1 / -1" }} />
                </div>
                <div className="enquire__foot">
                  <span className="label" style={{ color: "var(--body)" }}>No charge until you approve</span>
                  <Button variant="primary" size="touch" type="submit">Send request →</Button>
                </div>
              </motion.form>
            ) : (
              <motion.div
                key="sent"
                className="stack"
                style={{ gap: 16, padding: "48px 0" }}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.6, ease: EASE }}
                role="status"
              >
                <span style={{ font: "400 32px/1.1 var(--font-display)", letterSpacing: "-0.8px" }}>Thank you. We&apos;ll reply by email with yachts that fit your dates.</span>
                <button className="label link-btn" onClick={() => setSent(false)}>Send another →</button>
              </motion.div>
            )}
          </AnimatePresence>
        </Reveal>
      </div>
    </section>
  );
}
