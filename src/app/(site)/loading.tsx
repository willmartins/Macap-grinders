/*
  Shown while a page that was not loaded ahead is fetched. An empty space the height of a
  hero keeps the page's shape, so the footer does not jump up and the new page's hero
  arrives where the visitor expects it. The status is read out, not shown.
*/
export default function Loading() {
  return (
    <div className="min-h-[calc(100svh-var(--chrome-h))]" role="status">
      <span className="sr-only">Loading the page.</span>
    </div>
  );
}
