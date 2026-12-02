"use client";

import { useEffect } from "react";

export default function SiteError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <article className="section">
      <div className="frame">
        <h1 className="type-h1 max-w-3xl text-black">This page did not load.</h1>
        <p className="type-lead mt-5 max-w-xl text-grey">Try again. If it still fails, send an enquiry.</p>
        <div className="mt-8 flex flex-wrap gap-3">
          <button type="button" className="btn" onClick={() => reset()}>
            Try again
          </button>
          <a className="btn btn-secondary" href="/contact">
            Contact
          </a>
        </div>
      </div>
    </article>
  );
}
