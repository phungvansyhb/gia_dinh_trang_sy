export default function ReviewLoading() {
  return (
    <div className="min-h-screen flex flex-col bg-white">
      <div className="h-16 bg-white border-b border-dashed border-neutral-300" />
      <main className="flex-1 max-w-4xl w-full mx-auto px-4 sm:px-6 py-6 sm:py-10 space-y-6">
        <div className="h-4 w-36 bg-neutral-200 animate-pulse" />
        <div className="space-y-3">
          <div className="h-5 w-28 bg-neutral-200 animate-pulse" />
          <div className="h-10 w-full bg-neutral-200 animate-pulse" />
          <div className="h-10 w-3/4 bg-neutral-200 animate-pulse" />
          <div className="h-4 w-48 bg-neutral-100 animate-pulse" />
        </div>
        <div className="h-72 sm:h-96 w-full border border-dashed border-neutral-300 bg-neutral-100 animate-pulse" />
        <div className="bento-card p-6 space-y-3">
          <div className="h-4 w-full bg-neutral-100 animate-pulse" />
          <div className="h-4 w-11/12 bg-neutral-100 animate-pulse" />
          <div className="h-4 w-4/5 bg-neutral-100 animate-pulse" />
          <div className="h-4 w-full bg-neutral-100 animate-pulse" />
        </div>
      </main>
    </div>
  );
}
