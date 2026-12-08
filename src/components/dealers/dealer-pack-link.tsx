"use client";

export function DealerPackLink({ label }: { label: string }) {
  return (
    <a
      href="#dealer-pack-form"
      className="btn"
      onClick={(event) => {
        const target = document.getElementById("dealer-pack-form");
        if (!target) return;
        event.preventDefault();
        const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        target.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
        history.pushState(null, "", "#dealer-pack-form");
      }}
    >
      {label}
    </a>
  );
}
