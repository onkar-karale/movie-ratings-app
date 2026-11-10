import { getMovie } from "@/lib/movies";
import { getStats } from "@/lib/ratings";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Distribution from "../../components/Distribution";
import RatingModal from "../../components/RatingModal";

export const dynamic = "force-dynamic";

type Props = { params: Promise<{ id: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  return { title: getMovie(id)?.title ?? "Not found" };
}

export default async function MoviePage({ params }: Props) {
  const { id } = await params;
  const movie = getMovie(id);
  if (!movie) notFound();

  const stats = getStats(id);

  return (
    <>
      <div className="flex flex-wrap items-start gap-6">
        <div className="rounded-lg bg-neutral-800 px-8 py-6 text-7xl">
          {movie.emoji}
        </div>
        <div className="flex-1">
          <h1 className="text-3xl font-bold">
            {movie.title}{" "}
            <span className="font-normal text-neutral-400">({movie.year})</span>
          </h1>
          <p className="text-neutral-400">{movie.genre}</p>
          <p className="mt-2">{movie.plot}</p>
        </div>
      </div>

      <h2 className="mt-10 border-l-4 border-gold pl-3 text-2xl font-bold">
        Ratings
      </h2>

      <div className="my-5 flex flex-wrap gap-12">
        <div>
          <p className="text-xs uppercase tracking-widest text-neutral-400">
            IMDb-style rating
          </p>
          <p className="text-3xl font-bold">
            ⭐ {stats.average.toFixed(1)}
            <span className="text-lg font-normal text-neutral-400">/10</span>
          </p>
          <p className="text-neutral-400">{stats.total} votes</p>
        </div>
        <div>
          <p className="text-xs uppercase tracking-widest text-neutral-400">
            Your rating
          </p>
          <RatingModal movieId={movie.id} title={movie.title} />
        </div>
      </div>

      <Distribution distribution={stats.distribution} />
    </>
  );
}
