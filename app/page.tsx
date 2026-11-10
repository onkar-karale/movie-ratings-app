import { movies } from "@/lib/movies";
import { getStats } from "@/lib/ratings";
import Link from "next/link";

export const dynamic = "force-dynamic";

export default function Home() {
  return (
    <>
      <h1 className="mb-6 text-3xl font-bold">Top Movies</h1>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {movies.map((m) => {
          const stats = getStats(m.id);
          return (
            <Link
              key={m.id}
              href={`/movie/${m.id}`}
              className="rounded-xl border border-neutral-800 bg-neutral-900 p-4 transition hover:border-gold hover:-translate-y-0.5"
            >
              <div className="rounded-lg bg-neutral-800 py-4 text-center text-5xl">
                {m.emoji}
              </div>
              <h3 className="mt-3 text-lg font-semibold">{m.title}</h3>
              <p className="text-sm text-neutral-400">
                {m.year} · {m.genre}
              </p>
              <p className="mt-1 font-bold">
                ⭐ {stats.average.toFixed(1)}{" "}
                <span className="font-normal text-neutral-400">
                  ({stats.total})
                </span>
              </p>
            </Link>
          );
        })}
      </div>
    </>
  );
}
