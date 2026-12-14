import type { ReactNode } from "react";

export function SectionHeader({
  id,
  eyebrow,
  title,
  description,
  action,
  className = "",
  tone = "light",
}: {
  id?: string;
  eyebrow?: string;
  title: string;
  description?: string;
  action?: ReactNode;
  className?: string;
  /** "dark" is for a section on the off-black ground, where the usual black would not be read. */
  tone?: "light" | "dark";
}) {
  const dark = tone === "dark";
  return (
    <div data-reveal className={`flex flex-wrap items-end justify-between gap-6 ${className}`.trim()}>
      <div className="max-w-2xl">
        {eyebrow ? (
          <p className={`type-eyebrow mb-2.5 ${dark ? "text-white/60" : "text-grey"}`}>{eyebrow}</p>
        ) : null}
        <h2 id={id} className={`type-h2 ${dark ? "text-white" : "text-black"}`}>
          {title}
        </h2>
        {description ? (
          <p className={`type-lead mt-3 ${dark ? "text-white/75" : "text-grey"}`}>{description}</p>
        ) : null}
      </div>
      {action ? <div className="shrink-0">{action}</div> : null}
    </div>
  );
}
