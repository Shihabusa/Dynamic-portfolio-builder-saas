export default function DashboardLoading() {
  return (
    <div className="flex min-h-dvh flex-col lg:h-dvh lg:overflow-hidden">
      <div className="flex h-16 animate-pulse items-center gap-3 border-b border-line bg-white px-4">
        <div className="h-7 w-24 rounded bg-paper-deep" />
        <div className="ml-auto flex gap-2">
          <div className="h-10 w-28 rounded-lg bg-paper-deep" />
          <div className="h-10 w-32 rounded-lg bg-paper-deep" />
        </div>
      </div>
      <div className="flex min-h-0 flex-1 flex-col lg:flex-row">
        <div className="w-full border-r border-line bg-paper p-5 lg:w-[460px] xl:w-[520px]">
          <div className="flex gap-2">
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <div key={i} className="h-9 w-20 animate-pulse rounded-lg bg-paper-deep" />
            ))}
          </div>
          <div className="mt-6 space-y-4">
            <div className="h-5 w-40 animate-pulse rounded bg-paper-deep" />
            <div className="h-24 w-24 animate-pulse rounded-full bg-paper-deep" />
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="h-16 animate-pulse rounded-lg bg-paper-deep" />
              <div className="h-16 animate-pulse rounded-lg bg-paper-deep" />
            </div>
            <div className="h-32 animate-pulse rounded-lg bg-paper-deep" />
          </div>
        </div>
        <div className="flex min-h-0 flex-1 flex-col bg-paper-deep p-5">
          <div className="h-9 w-48 animate-pulse rounded-lg bg-line" />
          <div className="mt-3 flex-1 animate-pulse rounded-xl bg-line/70" />
        </div>
      </div>
    </div>
  );
}
