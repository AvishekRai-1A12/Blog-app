import Link from "next/link";

export default function Home() {
  return (
    <div className=" dark:from-black dark:to-zinc-900">
      <section className="mx-auto max-w-6xl px-4 py-24 text-center">
        <h1 className="text-4xl font-bold tracking-tight md:text-5xl">Welcome to the Blog</h1>
        <p className="mx-auto mt-4 max-w-2xl text-zinc-600 dark:text-zinc-400">Create, edit, and share posts with a clean, modern interface.</p>
        <div className="mt-8 flex items-center justify-center gap-4">
          <Link href="/login" className="cursor-pointer rounded bg-black px-5 py-2.5 text-white">Get Started</Link>
          <Link href="/dashboard" className="cursor-pointer rounded border px-5 py-2.5">Browse Posts</Link>
        </div>
      </section>
    </div>
  );
}
