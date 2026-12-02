"use client";

import Link from "next/link";
import { useEffect } from "react";

import "./globals.css";

export default function GlobalError({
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
    <html lang="en-GB">
      <body
        style={{
          margin: 0,
          minHeight: "100vh",
          background: "#fff",
          color: "#141414",
          fontFamily: '"Helvetica Neue", Helvetica, Arial, sans-serif',
        }}
      >
        <article className="section">
          <div className="frame">
            <h1 className="type-h1 max-w-3xl">This page did not load.</h1>
            <p className="type-lead mt-5 max-w-xl">Try again, or go back to Macap.</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <button type="button" className="btn" onClick={() => reset()}>
                Try again
              </button>
              <Link className="btn btn-secondary" href="/">
                Back to Macap
              </Link>
            </div>
          </div>
        </article>
      </body>
    </html>
  );
}
