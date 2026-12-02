import { JsonLd } from "@/components/site/json-ld";
import { breadcrumbJsonLd } from "@/lib/jsonld";

/**
 * The trail is a thin bar at the foot of the page, directly above the footer. Render it last
 * inside the page, never in a hero.
 */
export function Breadcrumbs({ items }: { items: Array<{ name: string; path: string }> }) {
  const trail = [{ name: "Macap", path: "/" }, ...items];
  return (
    <>
      <nav aria-label="Breadcrumb" className="crumb-bar">
        <div className="frame">
          <ol className="flex flex-wrap items-center gap-x-1.5 gap-y-1 text-xs font-medium text-grey sm:text-sm">
            {trail.map((item, index) => {
              const last = index === trail.length - 1;
              return (
                <li key={item.path} className="inline-flex items-center gap-1.5 whitespace-nowrap">
                  {last ? (
                    <span aria-current="page" className="font-semibold text-black">
                      {item.name}
                    </span>
                  ) : (
                    <a href={item.path} className="transition-colors hover:text-black hover:underline underline-offset-4">
                      {item.name}
                    </a>
                  )}
                  {last ? null : (
                    <span className="select-none opacity-40" aria-hidden="true">
                      /
                    </span>
                  )}
                </li>
              );
            })}
          </ol>
        </div>
      </nav>
      <JsonLd data={breadcrumbJsonLd(trail)} />
    </>
  );
}
