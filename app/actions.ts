"use server";
import { getMovie } from "@/lib/movies";
import { addRating } from "@/lib/ratings";
import { revalidatePath } from "next/cache";

export async function submitRating(
  movieId: string,
  value: number,
): Promise<{ ok: boolean; error?: string }> {
  // Never trust the browser: validate everything again on the server.
  if (!getMovie(movieId)) return { ok: false, error: "Movie not found." };
  if (!Number.isInteger(value) || value < 1 || value > 10) {
    return { ok: false, error: "Rating must be a whole number from 1 to 10." };
  }

  addRating(movieId, value);
  revalidatePath(`/movie/${movieId}`);
  revalidatePath("/");
  return { ok: true };
}
