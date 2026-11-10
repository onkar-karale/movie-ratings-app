import Link from "next/link";

export default function NotFound() {
  return (
    <>
      <h1 className="mb-3 text-3xl font-bold">Movie not found</h1>
      <Link href="/" className="text-brand hover:underline">
        ← Back to all movies
      </Link>
    </>
  );
}
