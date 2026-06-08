export function PlayerSkeleton() {
  return (
    <div className="w-full aspect-video rounded-xl border border-border overflow-hidden bg-card">
      <div className="w-full h-full shimmer-effect" />
    </div>
  );
}

export function ChannelSkeleton() {
  return (
    <div className="rounded-xl border border-border bg-card p-4 flex flex-col gap-3">
      <div className="w-16 h-16 rounded-lg shimmer-effect mb-2" />
      <div className="h-5 w-3/4 rounded-md shimmer-effect" />
      <div className="h-4 w-1/2 rounded-md shimmer-effect" />
    </div>
  );
}

export function EpgSkeleton() {
  return (
    <div className="flex flex-col gap-4">
      {[1, 2, 3, 4, 5].map((i) => (
        <div key={i} className="flex gap-4 p-4 rounded-xl border border-border bg-card items-center">
          <div className="w-20 h-5 rounded-md shimmer-effect" />
          <div className="flex-1 space-y-2">
            <div className="h-5 w-full rounded-md shimmer-effect" />
            <div className="h-4 w-2/3 rounded-md shimmer-effect" />
          </div>
        </div>
      ))}
    </div>
  );
}
