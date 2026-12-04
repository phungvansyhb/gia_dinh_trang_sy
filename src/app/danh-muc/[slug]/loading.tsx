export default function CategoryLoading() {
  return (
    <div className="min-h-screen flex flex-col bg-neutral-100">
      <div className="h-16 bg-white border-b border-dashed border-neutral-300" />
      <main className="flex-1 max-w-6xl w-full mx-auto px-4 sm:px-6 py-8 sm:py-10">
        <div className="bento-card bg-white p-6 sm:p-8 mb-6 space-y-3">
          <div className="h-4 w-28 bg-neutral-200 animate-pulse" />
          <div className="h-9 w-64 bg-neutral-200 animate-pulse" />
          <div className="h-4 w-96 max-w-full bg-neutral-100 animate-pulse" />
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
          {[1, 2, 3, 4, 5, 6].map((item) => (
            <div key={item} className="bento-card p-5 bg-white space-y-3">
              <div className="h-40 w-full bg-neutral-100 border border-dashed border-neutral-200 animate-pulse" />
              <div className="h-6 w-full bg-neutral-200 animate-pulse" />
              <div className="h-4 w-4/5 bg-neutral-100 animate-pulse" />
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}
