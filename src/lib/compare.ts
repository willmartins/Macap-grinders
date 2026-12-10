import type {
  CompareKnowledge,
  ComparisonConcept,
  DosingMethod,
  Grinder,
  GrinderCard,
  ModelComparison,
} from "@/lib/content/types";
import { hopperCapacity, outputRange } from "@/lib/specs";

const capacityText = (grams: number | null) => {
  const { value, unit } = hopperCapacity(grams || 0);
  return `${value} ${unit}`;
};

const burrLabel: Record<string, string> = {
  flat: "flat",
  conical: "conical",
};

const grindLabel: Record<string, string> = {
  espresso: "espresso",
  filter: "filter",
  both: "espresso and filter",
};

function names(grinders: Grinder[]): string {
  return grinders.map((grinder) => grinder.name).join(", ");
}

/**
 * Short notes for the compare tool. They describe the figures on the page.
 * They do not pick a winner.
 */
export function explainDifferences(grinders: Grinder[]): string[] {
  if (grinders.length < 2) return [];
  const notes: string[] = [];

  const burrs = grinders.filter((grinder) => grinder.specs.burrType);
  if (new Set(burrs.map((grinder) => grinder.specs.burrType)).size > 1) {
    const parts = burrs.map(
      (grinder) =>
        `${grinder.name}: ${burrLabel[grinder.specs.burrType || ""] || grinder.specs.burrType} burrs`,
    );
    notes.push(`Burrs: ${parts.join(". ")}.`);
  }

  const sized = grinders.filter((grinder) => grinder.specs.burrDiameterMm != null);
  if (sized.length > 1) {
    const sorted = [...sized].sort(
      (a, b) => (a.specs.burrDiameterMm || 0) - (b.specs.burrDiameterMm || 0),
    );
    const smallest = sorted[0];
    const largest = sorted[sorted.length - 1];
    if (
      smallest &&
      largest &&
      smallest.specs.burrDiameterMm !== largest.specs.burrDiameterMm
    ) {
      notes.push(
        `Burrs: ${largest.name} has ${largest.specs.burrDiameterMm} mm burrs. ${smallest.name} has ${smallest.specs.burrDiameterMm} mm burrs.`,
      );
    }
  }

  const output = grinders.filter((grinder) => grinder.specs.outputGPerS != null);
  if (output.length > 1) {
    const fastest = [...output].sort(
      (a, b) => (b.specs.outputGPerS || 0) - (a.specs.outputGPerS || 0),
    )[0];
    if (fastest?.specs.outputGPerS) {
      notes.push(
        `Output: ${fastest.name} is the quickest here, at ${outputRange(fastest.specs)} g/s. That figure is speed, not flavour.`,
      );
    }
  }

  const hoppers = grinders.filter((grinder) => grinder.specs.hopperCapacityG != null);
  if (hoppers.length > 1) {
    const sorted = [...hoppers].sort(
      (a, b) => (a.specs.hopperCapacityG || 0) - (b.specs.hopperCapacityG || 0),
    );
    const smallest = sorted[0];
    const largest = sorted[sorted.length - 1];
    if (
      smallest &&
      largest &&
      smallest.specs.hopperCapacityG !== largest.specs.hopperCapacityG
    ) {
      notes.push(
        `Capacity: ${largest.name} holds ${capacityText(largest.specs.hopperCapacityG)}. ${smallest.name} holds ${capacityText(smallest.specs.hopperCapacityG)}.`,
      );
    }
  }

  if (new Set(grinders.map((grinder) => grinder.audience)).size > 1) {
    const home = grinders.filter((grinder) => grinder.audience === "home").map((grinder) => grinder.name);
    const business = grinders
      .filter((grinder) => grinder.audience === "business")
      .map((grinder) => grinder.name);
    notes.push(
      `Use: ${home.join(" and ") || "The home model"} is for a home counter. ${business.join(" and ") || "The professional model"} is for the bar.`,
    );
  }

  const adjustments = grinders.filter((grinder) => grinder.specs.adjustment);
  if (new Set(adjustments.map((grinder) => grinder.specs.adjustment)).size > 1) {
    const lines = adjustments.map((grinder) => `${grinder.name}: ${grinder.specs.adjustment}`);
    notes.push(`Adjustment: ${lines.join(". ")}.`);
  }

  const displays = grinders.filter((grinder) => grinder.specs.display);
  const without = grinders.filter((grinder) => !grinder.specs.display);
  if (displays.length && without.length) {
    notes.push(
      `Display: ${displays.map((grinder) => grinder.name).join(" and ")} ${displays.length > 1 ? "have" : "has"} a display. ${without.map((grinder) => grinder.name).join(" and ")} ${without.length > 1 ? "do" : "does"} not.`,
    );
  }

  const weights = grinders.filter((grinder) => grinder.specs.weightKg != null);
  if (weights.length > 1) {
    const sorted = [...weights].sort((a, b) => (a.specs.weightKg || 0) - (b.specs.weightKg || 0));
    const lightest = sorted[0];
    const heaviest = sorted[sorted.length - 1];
    if (lightest && heaviest && lightest.specs.weightKg !== heaviest.specs.weightKg) {
      notes.push(
        `Weight: ${lightest.name} weighs ${lightest.specs.weightKg} kg. ${heaviest.name} weighs ${heaviest.specs.weightKg} kg.`,
      );
    }
  }

  const grindTypes = grinders.filter((grinder) => grinder.specs.grindType);
  if (new Set(grindTypes.map((grinder) => grinder.specs.grindType)).size > 1) {
    const lines = grindTypes.map(
      (grinder) =>
        `${grinder.name}: ${grindLabel[grinder.specs.grindType || ""] || grinder.specs.grindType}`,
    );
    notes.push(`Grind: ${lines.join(". ")}. Match the grinder to the brew.`);
  }

  for (const grinder of grinders) {
    const unique = grinder.specs.features.filter(
      (feature) =>
        !grinders.some(
          (other) => other.id !== grinder.id && other.specs.features.includes(feature),
        ),
    );
    if (unique.length) {
      notes.push(`Features: ${grinder.name} alone lists ${unique.join(", ")}.`);
    }
  }

  if (!notes.length) {
    notes.push(`Overview: ${names(grinders)} are close on these figures. Read each grinder page before you choose.`);
  }

  return notes;
}

export function compareHref(slugs: string[]): string {
  const unique = [...new Set(slugs.filter(Boolean))].slice(0, 3);
  if (!unique.length) return "/compare";
  return `/compare?m=${unique.join(",")}`;
}

/** The compare page, the product block and the link all stop at three models. */
export const compareLimit = 3;

const dosingLabel: Record<DosingMethod, string> = {
  timed: "timed dosing",
  "grind-by-weight": "grind-by-weight",
  doser: "a doser",
  manual: "manual dosing",
  "single-dose": "single dosing",
};

/**
 * Models to show beside this one. Discontinued models are left out.
 * Same-range models come first, then the editor's related list, then other
 * current models for the same audience.
 */
export function pickCompareModels(grinder: Grinder, catalogue: GrinderCard[]): GrinderCard[] {
  const room = compareLimit - 1;
  const eligible = (item: GrinderCard) => item.slug !== grinder.slug && item.status !== "discontinued";
  const siblings = catalogue.filter(
    (item) => eligible(item) && item.groupSlug && item.groupSlug === grinder.groupSlug,
  );
  if (siblings.length) return siblings.slice(0, room);
  const related = grinder.relatedGrinders.filter(eligible);
  if (related.length) return related.slice(0, room);
  return catalogue.filter((item) => eligible(item) && item.audience === grinder.audience).slice(0, room);
}

function joinNames(models: Grinder[]): string {
  const names = models.map((model) => model.name);
  if (names.length <= 1) return names[0] || "";
  if (names.length === 2) return `${names[0]} and ${names[1]}`;
  return `${names.slice(0, -1).join(", ")} and ${names[names.length - 1]}`;
}

function sentence(text: string): string {
  const trimmed = text.trim();
  if (!trimmed) return "";
  return /[.!?]$/.test(trimmed) ? trimmed : `${trimmed}.`;
}

function sameSet(left: string[], right: string[]): boolean {
  if (left.length !== right.length) return false;
  const a = [...left].sort();
  const b = [...right].sort();
  return a.every((slug, index) => slug === b[index]);
}

function uniqueNotes(notes: string[]): string[] {
  const seen = new Set<string>();
  return notes.filter((note) => {
    const key = note.trim();
    if (!key || seen.has(key)) return false;
    seen.add(key);
    return true;
  });
}

function matchingComparison(grinders: Grinder[], comparisons: ModelComparison[]): ModelComparison | null {
  const slugs = grinders.map((grinder) => grinder.slug);
  return comparisons.find((item) => sameSet(item.grinderSlugs, slugs)) || null;
}

function modelComparisonNotes(item: ModelComparison, grinders: Grinder[]): string[] {
  const notes = [sentence(item.headline), sentence(item.summary)];
  for (const verdict of item.verdicts) {
    const name = grinders.find((grinder) => grinder.slug === verdict.grinderSlug)?.name || verdict.grinderName;
    if (!name || !verdict.chooseIf.trim()) continue;
    notes.push(`${name}: ${sentence(verdict.chooseIf)}`);
  }
  return uniqueNotes(notes);
}

function profileNotes(grinders: Grinder[]): string[] {
  const notes: string[] = [];
  const platforms = new Map<string, Grinder[]>();
  for (const grinder of grinders) {
    const key = grinder.comparisonProfile?.sharedPlatform;
    if (!key) continue;
    const group = platforms.get(key) || [];
    group.push(grinder);
    platforms.set(key, group);
  }
  for (const group of platforms.values()) {
    if (group.length < 2) continue;
    notes.push(`${joinNames(group)} are the same base grinder.`);
  }

  const dosed = grinders.filter((grinder) => grinder.comparisonProfile?.dosingMethod);
  const methods = new Set(dosed.map((grinder) => grinder.comparisonProfile?.dosingMethod));
  if (methods.size > 1) {
    const lines = dosed.map((grinder) => {
      const method = grinder.comparisonProfile?.dosingMethod;
      return `${grinder.name} uses ${method ? dosingLabel[method] : "another method"}`;
    });
    notes.push(`Dosing: ${lines.join(". ")}.`);
  }

  for (const grinder of grinders) {
    const profile = grinder.comparisonProfile;
    if (!profile) continue;
    if (profile.standoutDifference) notes.push(`${grinder.name}: ${sentence(profile.standoutDifference)}`);
    if (profile.bestFor) notes.push(`Best for: ${grinder.name} suits ${sentence(profile.bestFor)}`);
    if (profile.practicalTradeoff) notes.push(`${grinder.name}: ${sentence(profile.practicalTradeoff)}`);
  }
  return notes;
}

function conceptTopics(grinders: Grinder[]): string[] {
  const topics: string[] = [];
  const diameters = grinders.flatMap((grinder) =>
    grinder.specs.burrDiameterMm != null ? [grinder.specs.burrDiameterMm] : [],
  );
  if (new Set(diameters).size > 1) topics.push("burr-size");

  const burrs = grinders.flatMap((grinder) => (grinder.specs.burrType ? [grinder.specs.burrType] : []));
  if (burrs.includes("flat") && burrs.includes("conical")) topics.push("flat-vs-conical");

  const doses = grinders.flatMap((grinder) =>
    grinder.comparisonProfile?.dosingMethod ? [grinder.comparisonProfile.dosingMethod] : [],
  );
  if (doses.includes("timed") && doses.includes("grind-by-weight")) topics.push("timed-vs-grind-by-weight");
  if (doses.includes("doser") && doses.some((method) => method !== "doser")) topics.push("doser-vs-on-demand");

  const displays = grinders.map((grinder) => (grinder.specs.display || "").toLowerCase());
  const screen = displays.some((value) => value.includes("touch") || value.includes("screen"));
  const dial = displays.some((value) => value.includes("dial") || value.includes("knob"));
  if (screen && dial) topics.push("touchscreen-vs-dial");
  return topics;
}

function conceptNotes(grinders: Grinder[], concepts: ComparisonConcept[]): string[] {
  const wanted = new Set(conceptTopics(grinders));
  const notes: string[] = [];
  for (const concept of concepts) {
    if (!wanted.has(concept.topic)) continue;
    notes.push(`${concept.title}: ${sentence(concept.summary)}`);
    for (const point of concept.guidance) {
      if (point.trim()) notes.push(sentence(point));
    }
  }
  return notes;
}

function profileIsSet(grinders: Grinder[]): boolean {
  return grinders.some((grinder) => {
    const profile = grinder.comparisonProfile;
    return Boolean(
      profile?.sharedPlatform ||
        profile?.dosingMethod ||
        profile?.standoutDifference ||
        profile?.bestFor ||
        profile?.practicalTradeoff,
    );
  });
}

/**
 * Notes for the compare tool, in priority order:
 * a curated comparison for this exact set, then structured profiles and
 * matching concepts, then the specification differences.
 * With nothing published, the result is the specification notes alone.
 */
export function compareAdvice(grinders: Grinder[], knowledge?: CompareKnowledge | null): string[] {
  if (grinders.length < 2) return [];
  const curated = matchingComparison(grinders, knowledge?.modelComparisons || []);
  if (curated) {
    const notes = modelComparisonNotes(curated, grinders);
    if (notes.length) return notes;
  }
  const facts = explainDifferences(grinders);
  if (!profileIsSet(grinders)) return facts;
  const editorial = uniqueNotes([...profileNotes(grinders), ...conceptNotes(grinders, knowledge?.concepts || [])]);
  if (!editorial.length) return facts;
  const overview = facts.length === 1 && facts[0]?.startsWith("Overview:");
  return uniqueNotes(overview ? editorial : [...editorial, ...facts]);
}
