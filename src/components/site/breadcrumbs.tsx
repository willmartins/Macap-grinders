import { JsonLd } from "@/components/site/json-ld";
import { breadcrumbJsonLd } from "@/lib/jsonld";

export function Breadcrumbs({
  items,
  overlay = false,
  bare = false,
  jsonLd = true,
}: {
  items: Array<{ name: string; path: string }>;
  overlay?: boolean;
  bare?: boolean;
  /** Set false when a second trail is only visual, so the page emits one BreadcrumbList. */
  jsonLd?: boolean;
}) {
  const trail = [{ name: "Macap", path: "/" }, ...items];
  return (
    <>
      <nav aria-label="Breadcrumb" className={bare ? "" : "frame pt-6"}>
        <ol className={`flex flex-wrap items-center gap-x-1.5 gap-y-1 text-xs sm:text-sm font-medium ${overlay ? "text-white/70" : "text-grey"}`}>
          {trail.map((item, index) => {
            const last = index === trail.length - 1;
            return (
              <li key={item.path} className="inline-flex items-center gap-1.5 whitespace-nowrap">
                {last ? (
                  <span aria-current="page" className={overlay ? "text-white font-semibold" : "text-black font-semibold"}>
                    {item.name}
                  </span>
                ) : (
                  <a
                    href={item.path}
                    className={`transition-colors hover:underline underline-offset-4 ${
                      overlay ? "hover:text-white" : "hover:text-black"
                    }`}
                  >
                    {item.name}
                  </a>
                )}
                {last ? null : (
                  <span className="opacity-40 select-none" aria-hidden="true">
                    /
                  </span>
                )}
              </li>
            );
          })}
        </ol>
      </nav>
      {jsonLd ? <JsonLd data={breadcrumbJsonLd(trail)} /> : null}
    </>
  );
}
