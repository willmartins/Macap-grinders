import Image from "next/image";

import { FeatureIcon, type FeatureCardItem, type FeatureGround } from "@/components/site/feature-card";
import { TextLink } from "@/components/site/text-link";

/**
 * A tile in the feature mosaic. The mosaic runs two rows deep and scrolls sideways,
 * so a tile is either one row tall or two.
 *
 * - "tall" fills both rows. A photograph tile is always tall, and on a wide screen
 *   it is two columns across, so the picture has room.
 * - "short" fills one row, and two shorts stack into a column.
 */
export type FeatureTileItem = FeatureCardItem & {
  span?: "tall" | "short";
};

/** Ground colours, and the ink that reads on each. */
const ground: Record<FeatureGround, { fill: string; title: string; body: string; rule: string }> = {
  white: { fill: "bg-white", title: "text-black", body: "text-grey", rule: "border-silver" },
  "light-grey": { fill: "bg-light-grey", title: "text-black", body: "text-grey", rule: "border-silver" },
  sand: { fill: "bg-sand", title: "text-black", body: "text-grey", rule: "border-dark-sand" },
  "dark-sand": { fill: "bg-dark-sand", title: "text-black", body: "text-grey", rule: "border-black/15" },
  silver: { fill: "bg-silver", title: "text-black", body: "text-grey", rule: "border-black/15" },
  "off-black": { fill: "bg-off-black", title: "text-white", body: "text-white/75", rule: "border-white/15" },
};

const shell =
  "relative flex h-full flex-col justify-between overflow-hidden border border-silver p-6 sm:p-7 md:p-8";

function Link({ item, className }: { item: FeatureTileItem; className: string }) {
  if (!item.buttonHref || !item.buttonLabel) return null;
  return (
    <div className="mt-6">
      <TextLink href={item.buttonHref} className={`type-body font-semibold link-underline ${className}`}>
        {item.buttonLabel}
      </TextLink>
    </div>
  );
}

export function FeatureTile({ item }: { item: FeatureTileItem }) {
  const tall = item.span === "tall";

  /* A photograph fills the tile. The title sits on it, over a scrim that keeps it readable. */
  if (item.imageUrl) {
    return (
      <article className="relative h-full overflow-hidden border border-silver bg-silver">
        <Image
          src={item.imageUrl}
          alt={item.imageAlt || item.title}
          fill
          sizes="(min-width: 768px) 46rem, 82vw"
          className="object-cover"
        />
        {item.title || item.text ? (
          <>
            <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/20 to-transparent" />
            <div className="relative flex h-full flex-col p-6 sm:p-7 md:p-8">
              {item.title ? <h3 className="type-h3 max-w-md text-white">{item.title}</h3> : null}
              {item.text ? <p className="mt-3 max-w-md type-body text-white/80">{item.text}</p> : null}
              <Link item={item} className="text-white" />
            </div>
          </>
        ) : null}
      </article>
    );
  }

  /* No picture and no icon: a typographic tile on the dark ground. */
  if (!item.icon) {
    const ink = ground["off-black"];
    return (
      <article className={`${shell} ${ink.fill} transition-colors hover:border-yellow`}>
        <div className="absolute top-0 left-0 right-0 h-1 bg-yellow" />
        <div>
          <span className="inline-block border border-white/15 bg-white/5 px-2.5 py-1 type-eyebrow text-yellow">
            Feature
          </span>
          <h3 className={`mt-6 type-h3 ${ink.title}`}>{item.title}</h3>
          {item.text ? <p className={`mt-3 type-body ${ink.body}`}>{item.text}</p> : null}
        </div>
        <Link item={item} className="text-white" />
      </article>
    );
  }

  /* An icon tile. The ground colour fills the whole tile. */
  const ink = ground[item.containerBg || "light-grey"];
  const dark = item.containerBg === "off-black";
  const icon = (
    <span
      className={`inline-flex items-center justify-center border ${ink.rule} ${dark ? "bg-white/10" : "bg-white/70"} ${
        tall ? "p-4" : "p-2.5"
      }`}
    >
      <FeatureIcon
        type={item.icon}
        className={`${tall ? "h-10 w-10" : "h-7 w-7"} ${dark ? "text-yellow" : "text-black"}`}
      />
    </span>
  );

  /*
    A short tile leads with the icon, then the title. A tall tile has room to lead
    with the words and set the icon at the foot, which keeps the height from reading
    as empty space.
  */
  return (
    <article className={`${shell} ${ink.fill} transition-colors hover:border-black`}>
      <div>
        {tall ? null : icon}
        <h3 className={`${tall ? "" : "mt-6"} type-h3 ${ink.title}`}>{item.title}</h3>
        {item.text ? <p className={`mt-3 type-body ${ink.body}`}>{item.text}</p> : null}
      </div>
      <div>
        {tall ? icon : null}
        <Link item={item} className={dark ? "text-white" : "text-black"} />
      </div>
    </article>
  );
}
