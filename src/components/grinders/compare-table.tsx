"use client";

import { useState } from "react";

import { TextLink } from "@/components/site/text-link";
import type { Grinder } from "@/lib/content/types";
import { grinderPath } from "@/lib/paths";
import { compareRows } from "@/lib/specs";

import { modelColour } from "@/components/grinders/spec-table";

function valuesDiffer(values: string[]): boolean {
  return new Set(values).size > 1;
}

/**
 * Specifications for two or three models.
 * On a phone each row is a block, so a long value wraps in the column instead of
 * forcing the 40rem table to scroll sideways. Rows that differ take a quiet ground.
 */
export function CompareTable({ grinders }: { grinders: Grinder[] }) {
  const rows = compareRows(grinders);
  const [differencesOnly, setDifferencesOnly] = useState(false);
  const differing = rows.filter((row) => valuesDiffer(row.values));
  const visible = differencesOnly ? differing : rows;
  const showToggle = differing.length > 0 && differing.length !== rows.length;

  return (
    <div>
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <p className="type-eyebrow text-grey">Specifications side by side.</p>
        {showToggle ? (
          <button
            type="button"
            aria-pressed={differencesOnly}
            onClick={() => setDifferencesOnly((value) => !value)}
            className={`type-eyebrow border px-3 py-2 ${
              differencesOnly ? "border-black bg-black text-white" : "border-silver bg-white text-black"
            }`}
          >
            Differences only
          </button>
        ) : null}
      </div>

      <div className="md:hidden">
        {visible.length ? (
          <div>
            {visible.map((row) => {
              const differs = valuesDiffer(row.values);
              return (
                <div
                  key={row.label}
                  className={`border-b border-l-2 py-4 pl-3 ${
                  differs ? "border-l-black bg-light-grey border-silver" : "border-l-transparent border-silver"
                }`}
                >
                  <div className="flex items-baseline justify-between gap-3">
                    <p className="type-eyebrow text-grey">{row.label}</p>
                    {differs && !differencesOnly ? <span className="type-eyebrow text-grey">Differs</span> : null}
                  </div>
                  <div className="mt-3 grid gap-3">
                    {grinders.map((grinder, index) => (
                      <div key={grinder.id} className="grid grid-cols-[minmax(0,9.5rem)_minmax(0,1fr)] items-baseline gap-3">
                        <span
                          className={`inline-block max-w-full border px-1.5 py-0.5 type-eyebrow break-words ${modelColour(index).border} ${modelColour(index).fill} ${modelColour(index).text}`}
                        >
                          {grinder.name}
                        </span>
                        <span className="type-mono min-w-0 text-black break-words">{row.values[index]}</span>
                      </div>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          <p className="type-body border-y border-silver py-4 text-black">These models match on every listed specification.</p>
        )}
      </div>

      <table className="hidden w-full table-fixed border-collapse text-left md:table">
        <caption className="sr-only">Specifications side by side.</caption>
        <thead>
          <tr className="border-b border-silver">
            <th scope="col" className="type-eyebrow w-[22%] border-t-2 border-silver pt-3 pb-4 pr-4 align-bottom text-grey">
              Specification
            </th>
            {grinders.map((grinder, index) => (
              <th
                key={grinder.id}
                scope="col"
                className={`border-t-2 pt-3 pb-4 pr-4 text-left align-bottom font-normal last:pr-0 ${modelColour(index).border}`}
              >
                <TextLink href={grinderPath(grinder)} className="type-h3 text-black link-underline break-words">
                  {grinder.name}
                </TextLink>
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {visible.map((row) => {
            const differs = valuesDiffer(row.values);
            return (
              <tr key={row.label} className={`border-b border-silver ${differs ? "bg-light-grey" : ""}`}>
                <th
                  scope="row"
                  className={`border-l-2 py-4 pr-4 pl-3 align-top font-medium ${differs ? "border-l-black" : "border-l-transparent"}`}
                >
                  <span className="type-body text-grey">{row.label}</span>
                  {differs && !differencesOnly ? <span className="type-eyebrow mt-1 block text-grey">Differs</span> : null}
                </th>
                {row.values.map((value, index) => (
                  <td key={`${row.label}-${index}`} className="type-mono py-4 pr-4 align-top text-black break-words last:pr-0">
                    {value}
                  </td>
                ))}
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
