import type { FaqItem, Grinder, GrinderCard, Range } from "@/lib/content/types";
import { formatNumber } from "@/lib/format";
import { performanceFigures } from "@/lib/specs";

const burrLabel: Record<string, string> = { flat: "Flat", conical: "Conical" };
const grindLabel: Record<string, string> = {
  espresso: "espresso",
  filter: "filter",
  both: "espresso and filter",
};

function entered(faqs: FaqItem[]): FaqItem[] {
  return faqs.filter((item) => item.question.trim() && item.answer.trim()).slice(0, 6);
}

function burrFaq(grinder: Grinder): FaqItem | null {
  const specs = grinder.specs;
  const sentences: string[] = [];
  if (specs.burrType && specs.burrDiameterMm != null) {
    const type = burrLabel[specs.burrType] || specs.burrType;
    sentences.push(`${type} burrs, ${formatNumber(specs.burrDiameterMm)} mm.`);
  } else if (specs.burrType) {
    const type = burrLabel[specs.burrType] || specs.burrType;
    sentences.push(`${type} burrs.`);
  } else if (specs.burrDiameterMm != null) {
    sentences.push(`${formatNumber(specs.burrDiameterMm)} mm burrs.`);
  }
  if (specs.grindType) {
    const grind = grindLabel[specs.grindType] || specs.grindType;
    sentences.push(`Set for ${grind}.`);
  }
  if (!sentences.length) return null;
  return {
    _key: "default-burrs",
    question: `What burrs does the ${grinder.name} use?`,
    answer: sentences.join(" "),
  };
}

function adjustmentFaq(grinder: Grinder): FaqItem | null {
  const adjustment = grinder.specs.adjustment?.trim();
  if (adjustment) {
    return {
      _key: "default-adjustment",
      question: "How is the grind adjusted?",
      answer: `Adjustment is ${adjustment}.`,
    };
  }
  const display = grinder.specs.display?.trim();
  if (!display) return null;
  return {
    _key: "default-display",
    question: "What display does it have?",
    answer: `The display is ${display}.`,
  };
}

function placeFaq(grinder: Grinder): FaqItem | null {
  if (grinder.audience !== "home" && grinder.audience !== "business") return null;
  const place =
    grinder.audience === "business"
      ? `${grinder.name} is a professional grinder, for the bar.`
      : `${grinder.name} is a home grinder, for a domestic counter.`;
  const figures = performanceFigures(grinder);
  const output = figures.find((figure) => figure.label === "Output");
  const hopper = figures.find((figure) => figure.label === "Hopper");
  const sentences = [place];
  if (output) sentences.push(`Output is ${output.value} ${output.unit}.`);
  if (hopper) sentences.push(`The hopper holds ${hopper.value} ${hopper.unit}.`);
  return {
    _key: "default-place",
    question: `Is the ${grinder.name} for home or for the bar?`,
    answer: sentences.join(" "),
  };
}

/** Studio questions when they exist. Otherwise up to three answers from this grinder's own figures. */
export function grinderFaqs(grinder: Grinder): FaqItem[] {
  const written = entered(grinder.faqs);
  if (written.length) return written;
  return [burrFaq(grinder), adjustmentFaq(grinder), placeFaq(grinder)].filter((item): item is FaqItem => Boolean(item));
}

/** "a, b and c". A plain list, so an answer reads as a sentence. */
function sentenceList(items: string[]): string {
  if (items.length <= 1) return items[0] || "";
  return `${items.slice(0, -1).join(", ")} and ${items[items.length - 1]}`;
}

function currentModels(range: Range): GrinderCard[] {
  return range.grinders.filter((grinder) => grinder.status !== "discontinued");
}

function rangeModelsFaq(range: Range): FaqItem | null {
  const models = currentModels(range);
  if (!models.length) return null;
  return {
    _key: "range-models",
    question: `Which models are in the ${range.name} range?`,
    answer: `${sentenceList(models.map((grinder) => grinder.name))}.`,
  };
}

function rangeBurrsFaq(range: Range): FaqItem | null {
  const models = currentModels(range);
  const types = [...new Set(models.map((grinder) => grinder.burrType).filter(Boolean))] as string[];
  const sizes = [...new Set(models.map((grinder) => grinder.burrDiameterMm).filter((mm): mm is number => mm != null))];
  sizes.sort((a, b) => a - b);
  const sentences: string[] = [];
  if (types.length && sizes.length) {
    const label = types.length === 1 ? burrLabel[types[0]] || types[0] : "Flat and conical";
    sentences.push(`${label} burrs, ${sentenceList(sizes.map((mm) => `${formatNumber(mm)} mm`))}.`);
  } else if (sizes.length) {
    sentences.push(`Burrs of ${sentenceList(sizes.map((mm) => `${formatNumber(mm)} mm`))}.`);
  } else if (types.length === 1) {
    sentences.push(`${burrLabel[types[0]] || types[0]} burrs.`);
  }
  const grinds = [...new Set(models.map((grinder) => grinder.grindType).filter(Boolean))] as string[];
  if (grinds.length === 1) sentences.push(`Set for ${grindLabel[grinds[0]] || grinds[0]}.`);
  if (!sentences.length) return null;
  return {
    _key: "range-burrs",
    question: `What burrs does the ${range.name} range use?`,
    answer: sentences.join(" "),
  };
}

function rangePlaceFaq(range: Range): FaqItem | null {
  const place =
    range.audience === "business"
      ? `The ${range.name} range is for the bar.`
      : range.audience === "home"
        ? `The ${range.name} range is for a domestic counter.`
        : `The ${range.name} range covers both the home and the bar.`;
  const models = currentModels(range);
  const watts = models.map((grinder) => grinder.motorPowerW).filter((w): w is number => w != null);
  const sentences = [place];
  if (watts.length) {
    const low = Math.min(...watts);
    const high = Math.max(...watts);
    sentences.push(
      low === high
        ? `The motor is ${formatNumber(low)} W.`
        : `Motors run from ${formatNumber(low)} W to ${formatNumber(high)} W.`,
    );
  }
  return {
    _key: "range-place",
    question: `Who is the ${range.name} range for?`,
    answer: sentences.join(" "),
  };
}

/** Up to three answers drawn from the range's own models. Nothing is invented. */
export function rangeFaqs(range: Range): FaqItem[] {
  return [rangeModelsFaq(range), rangeBurrsFaq(range), rangePlaceFaq(range)]
    .filter((item): item is FaqItem => Boolean(item))
    .slice(0, 3);
}
