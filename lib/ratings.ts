type Store = Record<string, number[]>;

const g = globalThis as unknown as { __ratings?: Store };
g.__ratings ??= {
  inception: [2, 1, 3, 4, 10, 20, 40, 80, 60, 30],
  interstellar: [1, 0, 2, 3, 8, 15, 35, 70, 90, 55],
  "the-matrix": [3, 2, 2, 5, 12, 18, 30, 60, 50, 40],
  "the-dark-knight": [1, 0, 1, 2, 5, 10, 25, 60, 110, 140],
  parasite: [2, 1, 2, 4, 9, 16, 38, 85, 95, 48],
  "spirited-away": [1, 1, 1, 3, 6, 12, 30, 70, 100, 76],
  "the-godfather": [0, 1, 1, 2, 4, 8, 20, 45, 90, 180],
  whiplash: [1, 0, 2, 3, 7, 14, 32, 75, 85, 60],
  "toy-story": [2, 1, 2, 4, 10, 20, 45, 90, 70, 35],
  gladiator: [1, 1, 3, 5, 11, 22, 48, 88, 65, 30],
};
const store = g.__ratings;

export type Stats = {
  total: number;
  average: number;
  distribution: { rating: number; count: number; percent: number }[];
};

export function getStats(movieId: string): Stats {
  const counts = store[movieId] ?? Array(10).fill(0);
  const total = counts.reduce((a, b) => a + b, 0);
  const sum = counts.reduce((acc, count, i) => acc + count * (i + 1), 0);

  const distribution = counts
    .map((count, i) => ({
      rating: i + 1,
      count,
      percent: total ? (count / total) * 100 : 0,
    }))
    .reverse(); // 10 at the top, like IMDb

  return { total, average: total ? sum / total : 0, distribution };
}

export function addRating(movieId: string, value: number) {
  store[movieId] ??= Array(10).fill(0);
  store[movieId][value - 1] += 1;
}
