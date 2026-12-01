// Server-renderable building blocks shared by the inner pages.
import type { ReactNode } from "react";
import { DESTS } from "@/lib/content";
import type { Faq as FaqItem } from "@/lib/destinations";
import { CATEGORIES, fmtDate, type Article } from "@/lib/journal";
import { COLLECTIONS, priceLine, specLine, type Yacht } from "@/lib/yachts";
import { Reveal, SplitHeading } from "./motion";

export function SectionHead({ title, lede, children, first = false }: { title: string; lede?: string; children?: ReactNode; first?: boolean }) {
  return (
    <div className={`${first ? "" : "rule-top"} grid-2 shead`} style={{ gap: 32, alignItems: "end" }}>
      <SplitHeading className="h h--md">{title}</SplitHeading>
      {(lede || children) && (
        <Reveal className="stack end" style={{ gap: 20, maxWidth: 460, alignItems: "flex-start" }} delay={0.15}>
          {lede && <p className="lede muted">{lede}</p>}
          {children}
        </Reveal>
      )}
    </div>
  );
}

/** Renders the tiny doc format used in lib/: "## h", "### h", "- item", "| a | b |" rows, else paragraph. */
export function Prose({ doc, className = "" }: { doc: string[]; className?: string }) {
  const out: ReactNode[] = [];
  for (let i = 0; i < doc.length; ) {
    const line = doc[i];
    if (line.startsWith("- ")) {
      const items: string[] = [];
      while (i < doc.length && doc[i].startsWith("- ")) items.push(doc[i++].slice(2));
      out.push(<ul key={i}>{items.map((t) => <li key={t}>{t}</li>)}</ul>);
    } else if (line.startsWith("|")) {
      const rows: string[][] = [];
      while (i < doc.length && doc[i].startsWith("|")) rows.push(doc[i++].split("|").slice(1, -1).map((c) => c.trim()));
      const [head, ...body] = rows;
      out.push(
        <div key={i} className="table-wrap">
          <table>
            <thead><tr>{head.map((c) => <th key={c}>{c}</th>)}</tr></thead>
            <tbody>{body.map((r, k) => <tr key={k}>{r.map((c, j) => <td key={j}>{c}</td>)}</tr>)}</tbody>
          </table>
        </div>,
      );
    } else if (line.startsWith("### ")) {
      out.push(<h4 key={i++}>{line.slice(4)}</h4>);
    } else if (line.startsWith("## ")) {
      out.push(<h3 key={i++}>{line.slice(3)}</h3>);
    } else {
      out.push(<p key={i++}>{line}</p>);
    }
  }
  return <div className={`prose ${className}`}>{out}</div>;
}

export function Faq({ items }: { items: FaqItem[] }) {
  return (
    <div className="faq">
      {items.map((f) => (
        <details key={f.q} className="faq__item">
          <summary><span>{f.q}</span><span className="faq__icon" aria-hidden="true" /></summary>
          <p className="faq__a">{f.a}</p>
        </details>
      ))}
    </div>
  );
}

export function YachtCard({ y }: { y: Yacht }) {
  return (
    <a href={`/yachts/${y.slug}/`} className="ycard">
      <div className="ycard__img zoom">
        <img src={y.img} alt={y.name} loading="lazy" />
        {y.collection && <span className="ycard__badge label">{COLLECTIONS[y.collection].name.replace(" Collection", "")}</span>}
      </div>
      <div className="ycard__body">
        <h3 className="ycard__name">{y.name}</h3>
        <span className="label" style={{ color: "var(--body)" }}>{specLine(y)}</span>
        <span className="ycard__price">{priceLine(y)}</span>
      </div>
    </a>
  );
}

export function YachtGrid({ yachts }: { yachts: Yacht[] }) {
  return (
    <div className="ygrid">
      {yachts.map((y, k) => (
        <Reveal key={y.slug} delay={(k % 3) * 0.08} y={32}><YachtCard y={y} /></Reveal>
      ))}
    </div>
  );
}

export function ArticleCard({ a }: { a: Article }) {
  return (
    <a href={`/journal/${a.slug}/`} className="post">
      <div className="post__img zoom"><img src={a.img} alt="" loading="lazy" /></div>
      <span className="label" style={{ color: "var(--body)" }}>{CATEGORIES[a.cat]} · {fmtDate(a.date)}</span>
      <h3 className="post__title">{a.title}</h3>
      <span className="label">Read article →</span>
    </a>
  );
}

export function ArticleGrid({ articles }: { articles: Article[] }) {
  return (
    <div className="journal">
      {articles.map((a, k) => <Reveal key={a.slug} delay={(k % 4) * 0.06} y={32}><ArticleCard a={a} /></Reveal>)}
    </div>
  );
}

export function DestCards({ slugs }: { slugs?: string[] }) {
  const list = slugs ? DESTS.filter((d) => slugs.includes(d.slug)) : DESTS;
  return (
    <div className="dgrid">
      {list.map((d, k) => (
        <Reveal as="article" key={d.slug} className="dcard" delay={(k % 3) * 0.08} y={40}>
          <a href={`/destinations/${d.slug}/`} className="dcard__img zoom">
            <img src={d.img} alt={d.name} loading="lazy" />
            <span className="dest__season label">{d.season}</span>
          </a>
          <h3 className="dest__name">{d.name}</h3>
          <p className="muted" style={{ margin: 0, fontSize: 15, lineHeight: 1.45 }}>{d.best}</p>
          <div className="dest__links label dest__links--light">
            <a href={`/destinations/${d.slug}/`} className="dim">Explore →</a>
            <a href={`/yachts/?destination=${d.slug}`} className="dim">Yachts in {d.short} →</a>
          </div>
        </Reveal>
      ))}
    </div>
  );
}
