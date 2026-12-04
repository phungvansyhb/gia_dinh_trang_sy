export default function HomeLoading() {
  return (
    <div className="min-h-screen flex flex-col bg-neutral-100">
      {/* Header skeleton */}
      <div className="h-16 bg-white border-b border-dashed border-neutral-300">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-full flex items-center justify-between">
          <div className="h-6 w-44 bg-neutral-200 animate-pulse" />
          <div className="hidden md:flex gap-6">
            <div className="h-4 w-20 bg-neutral-200 animate-pulse" />
            <div className="h-4 w-20 bg-neutral-200 animate-pulse" />
            <div className="h-4 w-16 bg-neutral-200 animate-pulse" />
          </div>
          <div className="h-8 w-8 border border-dashed border-neutral-300 bg-neutral-100 animate-pulse" />
        </div>
      </div>

      {/* Hero Bento Skeleton */}
      <main className="flex-1 w-full">
        <section className="max-w-6xl mx-auto px-4 sm:px-6 pt-6 sm:pt-10 pb-8 sm:pb-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-5">
            <div className="lg:col-span-5 bento-card p-6 sm:p-8 flex flex-col justify-between bg-white min-h-[320px]">
              <div className="space-y-4">
                <div className="h-5 w-32 bg-neutral-200 animate-pulse" />
                <div className="h-9 w-full bg-neutral-200 animate-pulse" />
                <div className="h-9 w-3/4 bg-neutral-200 animate-pulse" />
                <div className="h-4 w-full bg-neutral-100 animate-pulse" />
                <div className="h-4 w-5/6 bg-neutral-100 animate-pulse" />
              </div>
              <div className="pt-5 border-t border-dashed border-neutral-300 flex items-center gap-3">
                <div className="h-9 w-36 bg-neutral-900/15 animate-pulse" />
                <div className="h-4 w-28 bg-neutral-200 animate-pulse" />
              </div>
            </div>
            <div className="lg:col-span-7 bento-card bg-white min-h-[320px] p-6 flex flex-col justify-end">
              <div className="h-44 w-full bg-neutral-100 border border-dashed border-neutral-200 animate-pulse mb-4" />
              <div className="h-7 w-4/5 bg-neutral-200 animate-pulse mb-2" />
              <div className="h-4 w-2/3 bg-neutral-100 animate-pulse" />
            </div>
          </div>
        </section>

        {/* Grid Skeleton */}
        <section className="max-w-6xl mx-auto px-4 sm:px-6 py-8 sm:py-10">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
            {[1, 2, 3].map((item) => (
              <div key={item} className="bento-card p-5 bg-white space-y-3">
                <div className="h-40 w-full bg-neutral-100 border border-dashed border-neutral-200 animate-pulse" />
                <div className="h-4 w-24 bg-neutral-200 animate-pulse" />
                <div className="h-6 w-full bg-neutral-200 animate-pulse" />
                <div className="h-4 w-5/6 bg-neutral-100 animate-pulse" />
              </div>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}
