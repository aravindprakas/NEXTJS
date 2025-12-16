"use client"; // Error boundaries must be Client Components

import { useEffect } from "react";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    // Log the error to an error reporting service
    console.error(error);
  }, [error]);

  return (
    <div className="min-h-[60vh] flex items-center justify-center px-4">
      <div className="w-full max-w-md rounded-2xl border border-white/10 bg-black p-8 text-center shadow-xl">
        {/* Icon */}
        <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-white/10">
          <span className="text-xl">⚠️</span>
        </div>

        {/* Title */}
        <h2 className="mb-2 text-xl font-semibold text-white">
          Something went wrong
        </h2>

        {/* Description */}
        <p className="mb-6 text-sm text-white/70">
          The page didn’t load as expected. This usually fixes itself.
        </p>

        {/* Action */}
        <button
          onClick={() => reset()}
          className="inline-flex items-center justify-center rounded-lg bg-white px-5 py-2.5 text-sm font-medium text-black transition hover:bg-white/90"
        >
          Try again
        </button>
      </div>
    </div>
  );
}
