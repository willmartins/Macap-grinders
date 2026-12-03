import type { Grinder } from "@/lib/content/types";
import { specEntries } from "@/lib/specs";

/**
 * Colours that tell models apart in a comparison, in column order.
 * The first model is yellow, then sky and emerald, as in the compare block on the grinder page.
 */
export const modelColours = [
  { border: "border-yellow", fill: "bg-yellow", text: "text-black" },
  { border: "border-sky", fill: "bg-light-sky", text: "text-dark-sky" },
  { border: "border-emerald", fill: "bg-light-emerald", text: "text-dark-emerald" },
  { border: "border-violet", fill: "bg-light-violet", text: "text-dark-violet" },
] as const;

export function modelColour(index: number) {
  return modelColours[index % modelColours.length];
}

export function SpecTable({
  grinder,
  caption,
}: {
  grinder: Grinder;
  caption?: string;
}) {
  const rows = specEntries(grinder);
  return (
    <div className="overflow-x-auto">
      <table className="datasheet min-w-[20rem] border-t border-silver">
        {caption ? <caption className="type-eyebrow mb-4 text-left text-grey">{caption}</caption> : null}
        <tbody>
          {rows.map((row) => (
            <tr key={row.label}>
              <th scope="row">{row.label}</th>
              <td className="type-mono">{row.value}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
