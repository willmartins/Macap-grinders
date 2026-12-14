import Image from "next/image";

import { ArrowText, TextLink } from "@/components/site/text-link";
import type { GrindType, GrinderCard } from "@/lib/content/types";
import { formatNumber } from "@/lib/format";
import { grinderPath } from "@/lib/paths";

const statusLabel = { new: "New", current: "", discontinued: "Discontinued" };
const grindLabel: Record<GrindType, string> = {
  espresso: "Espresso",
  filter: "Filter",
  both: "Espresso and filter",
};

function keySpecs(grinder: GrinderCard): { label: string; value: string }[] {
  const specs: { label: string; value: string }[] = [];
  if (grinder.burrDiameterMm != null) {
    specs.push({ label: "Burrs", value: `${formatNumber(grinder.burrDiameterMm)} mm` });
  }
  if (grinder.motorPowerW != null) {
    specs.push({ label: "Motor", value: `${formatNumber(grinder.motorPowerW)} W` });
  } else if (grinder.grindType) {
    specs.push({ label: "Grind", value: grindLabel[grinder.grindType] });
  }
  return specs.slice(0, 2);
}

export function GrinderCardView({ grinder }: { grinder: GrinderCard }) {
  const status = statusLabel[grinder.status];
  const line = grinder.groupName || "Macap";
  const specs = keySpecs(grinder);
  const accessible = [grinder.name, line, status, ...specs.map((spec) => `${spec.label} ${spec.value}`), "View model"]
    .filter(Boolean)
    .join(", ");

  return (
    <a className="machine-card" href={grinderPath(grinder)} aria-label={accessible}>
      <div className="machine-plinth">
        {grinder.imageUrl ? (
          <div className="machine-shot">
            <Image
              src={grinder.imageUrl}
              alt=""
              fill
              sizes="(min-width: 1024px) 24rem, (min-width: 640px) 46vw, 84vw"
              className="object-contain"
            />
          </div>
        ) : (
          <p className="type-eyebrow text-grey">Photography to follow</p>
        )}
      </div>
      <div className="machine-foot">
        {/*
          The status alone. The range name sat here and only competed with the model name.
          The line is held even when there is no status, so names stay level across a row.
        */}
        <p className="type-eyebrow text-grey">{status || "\u00a0"}</p>
        <h3 className="machine-name">{grinder.name}</h3>
        <div className="machine-end">
          {specs.length ? (
            <dl className="machine-specs">
              {specs.map((spec) => (
                <div key={spec.label}>
                  <dt>{spec.label}</dt>
                  <dd className="type-mono">{spec.value}</dd>
                </div>
              ))}
            </dl>
          ) : (
            <p className="machine-specs" />
          )}
          <p className="machine-go">
            <ArrowText>View model</ArrowText>
          </p>
        </div>
      </div>
    </a>
  );
}

export function GrinderGrid({ grinders, snap = false }: { grinders: GrinderCard[]; snap?: boolean }) {
  if (!grinders.length) {
    return (
      <p className="type-body">
        No grinders match these filters.{" "}
        <TextLink href="/grinders#all-models" className="font-semibold link-underline">
          Clear filters
        </TextLink>
      </p>
    );
  }
  if (snap) {
    return (
      <ul className="snap-row model-snap" tabIndex={0} aria-label="Related models">
        {grinders.map((grinder) => (
          <li key={grinder.id}>
            <GrinderCardView grinder={grinder} />
          </li>
        ))}
      </ul>
    );
  }
  return (
    <ul className="machine-grid" data-reveal-group>
      {grinders.map((grinder) => (
        <li key={grinder.id}>
          <GrinderCardView grinder={grinder} />
        </li>
      ))}
    </ul>
  );
}
