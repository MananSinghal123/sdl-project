"use client";

export default function GlobalError({ error, reset }: { error: Error; reset: () => void }) {
  return (
    <div className="rounded-xl border bg-destructive/10 text-destructive p-4">
      <div className="font-semibold mb-2">Something went wrong</div>
      <div className="text-sm mb-3">{error.message}</div>
      <button onClick={reset} className="text-sm underline">Try again</button>
    </div>
  );
}


