/**
 * Marks a page that fell back to sample content, so nothing on it reads as the final
 * catalogue. It sits in the flow rather than fixed to the top of the window, so it
 * never moves the header or the page beneath it.
 */
export function SampleNote({ className = "" }: { className?: string }) {
  return (
    <p className={`frame border-t border-silver pt-4 type-body text-grey ${className}`.trim()}>
      <span className="type-eyebrow mr-3 text-black">Sample</span>
      Sample content, shown so the page renders. It is not the final catalogue, and any
      figures here are sample figures.
    </p>
  );
}
