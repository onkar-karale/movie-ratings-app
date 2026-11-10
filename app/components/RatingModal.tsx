"use client";
import { useEffect, useState, useTransition } from "react";
import { submitRating } from "../actions";

export default function RatingModal({
  movieId,
  title,
}: {
  movieId: string;
  title: string;
}) {
  const [open, setOpen] = useState(false);
  const [hover, setHover] = useState(0);
  const [selected, setSelected] = useState(0);
  const [saved, setSaved] = useState<number | null>(null);
  const [error, setError] = useState("");
  const [isPending, startTransition] = useTransition();

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const shown = hover || selected; 

  function handleSubmit() {
    setError("");
    startTransition(async () => {
      const res = await submitRating(movieId, selected);
      if (res.ok) {
        setSaved(selected);
        setOpen(false);
      } else {
        setError(res.error ?? "Something went wrong.");
      }
    });
  }

  return (
    <>
      <button
        className="cursor-pointer py-1 text-lg font-bold text-brand hover:underline"
        onClick={() => {
          setSelected(saved ?? 0);
          setOpen(true);
        }}
      >
        {saved ? `★ Your rating: ${saved}/10` : "☆ Rate"}
      </button>

      {open && (
        <div
          className="fixed inset-0 z-50 grid place-items-center bg-black/70 p-4"
          onClick={() => setOpen(false)}
        >
          <div
            className="relative w-full max-w-xl rounded-xl bg-neutral-900 px-6 pb-7 pt-12 text-center"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              className="absolute right-4 top-3 cursor-pointer text-xl text-neutral-300 hover:text-white"
              onClick={() => setOpen(false)}
              aria-label="Close"
            >
              ✕
            </button>

            {/* Star shape made with clip-path (Tailwind arbitrary property) */}
            <div className="absolute -top-9 left-1/2 grid size-[70px] -translate-x-1/2 place-items-center bg-brand text-2xl font-extrabold text-white [clip-path:polygon(50%_0%,61%_35%,98%_35%,68%_57%,79%_91%,50%_70%,21%_91%,32%_57%,2%_35%,39%_35%)]">
              {shown || "?"}
            </div>

            <p className="text-sm font-bold tracking-[0.15em] text-gold">
              RATE THIS
            </p>
            <h2 className="mb-5 mt-1 text-xl font-medium">{title}</h2>

            <div
              className="mb-5 flex flex-wrap justify-center"
              onMouseLeave={() => setHover(0)}
            >
              {Array.from({ length: 10 }, (_, i) => i + 1).map((n) => (
                <button
                  key={n}
                  className={`cursor-pointer px-0.5 text-3xl leading-none text-brand transition-transform ${n <= shown ? "scale-110" : ""}`}
                  onMouseEnter={() => setHover(n)}
                  onClick={() => setSelected(n)}
                  aria-label={`Rate ${n} out of 10`}
                >
                  {n <= shown ? "★" : "☆"}
                </button>
              ))}
            </div>

            {error && <p className="mb-3 text-red-400">{error}</p>}

            <button
              className="w-full cursor-pointer rounded-full bg-gold py-3 font-bold text-black disabled:cursor-not-allowed disabled:bg-neutral-700 disabled:text-neutral-400"
              disabled={!selected || isPending}
              onClick={handleSubmit}
            >
              {isPending ? "Saving..." : "Rate"}
            </button>
          </div>
        </div>
      )}
    </>
  );
}
