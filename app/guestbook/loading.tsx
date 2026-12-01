export default function GuestbookLoading() {
  return (
    <main className="mx-auto w-full max-w-5xl flex-1 px-5 py-14 sm:px-8">
      <div className="mb-8 h-9 w-40 animate-pulse rounded-lg bg-zinc-200" />
      <div className="grid gap-4 md:grid-cols-2">
        {[1, 2, 3, 4].map((i) => (
          <div key={i} className="h-28 animate-pulse rounded-2xl bg-zinc-200/70" />
        ))}
      </div>
      <p className="sr-only">로딩중...</p>
    </main>
  );
}
