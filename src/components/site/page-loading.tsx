/*
  Loading states. Shown only while a page that was not loaded ahead is fetched.

  The space is held at once, so nothing below jumps. What fills it waits a moment
  before it appears (--loading-delay in src/app/motion.css), so a quick load shows
  nothing at all. A slow one shows the outline of a hero, where the real one will
  land, and a thin yellow line under the header that says the page is on its way.
  The status is read out; the shapes are not.
*/

export function PageLoading() {
  return (
    <div className="page-loading" role="status">
      <span className="sr-only">Loading the page.</span>
      <div className="page-loading-fill" aria-hidden="true">
        <div className="page-loading-bar" />
        <div className="frame page-loading-copy">
          <span className="skeleton h-3 w-28" />
          <span className="skeleton mt-5 h-[clamp(2.25rem,5vw,4rem)] w-[min(36rem,80%)]" />
          <span className="skeleton mt-6 h-4 w-[min(28rem,70%)]" />
          <span className="skeleton mt-2.5 h-4 w-[min(20rem,50%)]" />
        </div>
      </div>
    </div>
  );
}

/** For a list that loads inside a page that is already showing, such as the distributors. */
export function ListLoading({ items = 3 }: { items?: number }) {
  return (
    <div role="status">
      <span className="sr-only">Loading the list.</span>
      <ul className="list-loading grid gap-[var(--gap-inner)] sm:grid-cols-2 lg:grid-cols-3" aria-hidden="true">
        {Array.from({ length: items }, (_, index) => (
          <li key={index} className="border border-silver p-6">
            <span className="skeleton block h-5 w-2/3" />
            <span className="skeleton mt-4 block h-3.5 w-full" />
            <span className="skeleton mt-2 block h-3.5 w-1/2" />
          </li>
        ))}
      </ul>
    </div>
  );
}
