import Image from "next/image";

import { FeatureIcon, type FeatureIconName } from "@/components/site/feature-card";
import { LoopVideo } from "@/components/site/loop-video";
import { TextLink } from "@/components/site/text-link";

/** The four kinds of card an editor can choose. */
export type FeatureKind = "image" | "image-text" | "icon-text" | "text";

/** A flat colour or a gradient behind an icon or text card. Gradients are drawn in globals.css. */
export type FeatureBackground =
  | "light-grey"
  | "sand"
  | "dark-sand"
  | "silver"
  | "yellow"
  | "off-black"
  | "sand-gradient"
  | "grey-gradient"
  | "yellow-gradient"
  | "dark-gradient";

/**
 * A card in the Features row. The row runs two rows deep and scrolls sideways, so a
 * card is either one row tall or two ("tall" fills both, "short" fills one).
 */
export type FeatureTileItem = {
  _key: string;
  kind: FeatureKind;
  title?: string;
  text?: string;
  imageUrl?: string | null;
  imageAlt?: string;
  /** Optional silent loop. The image is its poster and its fallback. */
  videoUrl?: string | null;
  icon?: FeatureIconName | null;
  background?: FeatureBackground | null;
  buttonLabel?: string | null;
  buttonHref?: string | null;
  span?: "tall" | "short";
};

type Ink = { fill: string; title: string; body: string; rule: string; dark: boolean };

const light = { title: "text-black", body: "text-grey", dark: false };
const dark = { title: "text-white", body: "text-white/75", dark: true };

/** Backgrounds, and the ink that reads on each. */
const backgrounds: Record<FeatureBackground, Ink> = {
  "light-grey": { fill: "bg-light-grey", rule: "border-silver", ...light },
  sand: { fill: "bg-sand", rule: "border-dark-sand", ...light },
  "dark-sand": { fill: "bg-dark-sand", rule: "border-black/15", ...light },
  silver: { fill: "bg-silver", rule: "border-black/15", ...light },
  yellow: { fill: "bg-yellow", rule: "border-black/15", ...light, body: "text-black/75" },
  "off-black": { fill: "bg-off-black", rule: "border-white/15", ...dark },
  "sand-gradient": { fill: "feature-bg-sand-gradient", rule: "border-black/15", ...light },
  "grey-gradient": { fill: "feature-bg-grey-gradient", rule: "border-black/15", ...light },
  "yellow-gradient": { fill: "feature-bg-yellow-gradient", rule: "border-black/15", ...light, body: "text-black/75" },
  "dark-gradient": { fill: "feature-bg-dark-gradient", rule: "border-white/15", ...dark },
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

const mediaSizes = "(min-width: 768px) 46rem, 82vw";

/** The card's picture, or its loop with the picture as poster and fallback. */
function Media({ item, alt }: { item: FeatureTileItem; alt: string }) {
  if (item.videoUrl) {
    return <LoopVideo src={item.videoUrl} poster={item.imageUrl!} alt={alt} sizes={mediaSizes} />;
  }
  return <Image src={item.imageUrl!} alt={alt} fill sizes={mediaSizes} className="object-cover" />;
}

export function FeatureTile({ item }: { item: FeatureTileItem }) {
  const tall = item.span === "tall";

  /* Image only: the photograph and nothing else. */
  if (item.kind === "image" && item.imageUrl) {
    return (
      <article className="relative h-full overflow-hidden border border-silver bg-silver">
        <Media item={item} alt={item.imageAlt || ""} />
      </article>
    );
  }

  /* Image with text: the title sits on the photograph, over a scrim that keeps it readable. */
  if (item.kind === "image-text" && item.imageUrl) {
    return (
      <article className="relative h-full overflow-hidden border border-silver bg-silver">
        <Media item={item} alt={item.imageAlt || item.title || ""} />
        <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/20 to-transparent" />
        <div className="relative flex h-full flex-col p-6 sm:p-7 md:p-8">
          {item.title ? <h3 className="type-h3 max-w-md text-white">{item.title}</h3> : null}
          {item.text ? <p className="mt-3 max-w-md type-body text-white/80">{item.text}</p> : null}
          <Link item={item} className="text-white" />
        </div>
      </article>
    );
  }

  const ink = backgrounds[item.background || "light-grey"];
  const linkInk = ink.dark ? "text-white" : "text-black";

  /* Text on a colour or gradient. */
  if (item.kind === "text" || !item.icon) {
    return (
      <article className={`${shell} ${ink.fill} transition-colors hover:border-black`}>
        <div>
          <h3 className={`type-h3 ${ink.title}`}>{item.title}</h3>
          {item.text ? <p className={`mt-3 type-body ${ink.body}`}>{item.text}</p> : null}
        </div>
        <Link item={item} className={linkInk} />
      </article>
    );
  }

  /* Icon on a colour or gradient, with text. A short card leads with the icon; a tall one sets it at the foot. */
  const icon = (
    <span
      className={`inline-flex items-center justify-center border ${ink.rule} ${ink.dark ? "bg-white/10" : "bg-white/70"} ${
        tall ? "p-4" : "p-2.5"
      }`}
    >
      <FeatureIcon
        type={item.icon}
        className={`${tall ? "h-10 w-10" : "h-7 w-7"} ${ink.dark ? "text-yellow" : "text-black"}`}
      />
    </span>
  );

  return (
    <article className={`${shell} ${ink.fill} transition-colors hover:border-black`}>
      <div>
        {tall ? null : icon}
        <h3 className={`${tall ? "" : "mt-6"} type-h3 ${ink.title}`}>{item.title}</h3>
        {item.text ? <p className={`mt-3 type-body ${ink.body}`}>{item.text}</p> : null}
      </div>
      <div>
        {tall ? icon : null}
        <Link item={item} className={linkInk} />
      </div>
    </article>
  );
}
