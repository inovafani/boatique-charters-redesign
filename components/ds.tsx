// Ports of the design-system primitives the home page imports (_ds_bundle.js).
// Hover/focus moved from React state to CSS (.btn--*, .field) so these stay server-renderable.
import type { ComponentProps, CSSProperties, ReactNode } from "react";
import { StatArt, StatIconSvg, type StatArtName, type StatIcon } from "./StatArt";

type Variant = "primary" | "mint" | "white" | "ghostDark" | "outline";
type Size = "sm" | "md" | "touch";

export function Button({
  variant = "primary",
  size = "md",
  href,
  className = "",
  children,
  ...rest
}: { variant?: Variant; size?: Size; href?: string; className?: string; children: ReactNode } & Omit<ComponentProps<"button">, "className">) {
  const cls = `btn btn--${variant} btn--${size} ${className}`;
  if (href) return <a href={href} className={cls} style={rest.style}>{children}</a>;
  return <button className={cls} {...rest}>{children}</button>;
}

type FieldProps = {
  label: string;
  name: string;
  as?: "input" | "select" | "textarea";
  options?: string[];
  style?: CSSProperties;
} & Omit<ComponentProps<"input">, "style">;

export function TextInput({ label, as = "input", options = [], style, ...field }: FieldProps) {
  return (
    <label className="field" style={style}>
      <span className="eyebrow">{label}</span>
      {as === "textarea" ? (
        <textarea {...(field as ComponentProps<"textarea">)} />
      ) : as === "select" ? (
        <select name={field.name} defaultValue={options[0]}>
          {options.map((o) => <option key={o}>{o}</option>)}
        </select>
      ) : (
        <input {...field} />
      )}
    </label>
  );
}

const TINTS = { mint: "var(--accent-mint)", periwinkle: "var(--accent-periwinkle)", peach: "var(--accent-peach)" };

export function StatCard({ tint = "mint", value, label, icon, art }: { tint?: keyof typeof TINTS; value: ReactNode; label: string; icon?: StatIcon; art?: StatArtName }) {
  return (
    <div className="stat" style={{ background: TINTS[tint] }}>
      <div className="stat__head">
        <div className="eyebrow" style={{ color: "var(--ink)" }}>{label}</div>
        {icon && <StatIconSvg name={icon} />}
      </div>
      <div className="stat__value">{value}</div>
      {art && <StatArt name={art} />}
    </div>
  );
}
