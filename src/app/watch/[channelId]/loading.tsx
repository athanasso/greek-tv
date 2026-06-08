import { PlayerSkeleton } from "@/components/skeletons/LoadingSkeletons";

export default function Loading() {
  return (
    <div className="container mx-auto px-4 py-8 max-w-6xl space-y-6">
      <div className="w-32 h-5 rounded-md shimmer-effect" />
      
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        <div className="lg:col-span-3 space-y-6">
          <PlayerSkeleton />
          
          <div className="bg-card border border-border rounded-xl p-6 flex items-start gap-6">
            <div className="w-20 h-20 rounded-lg shimmer-effect flex-shrink-0" />
            <div className="flex-1 space-y-3 pt-2">
              <div className="h-8 w-1/3 rounded-md shimmer-effect" />
              <div className="flex gap-2">
                <div className="h-6 w-16 rounded-full shimmer-effect" />
                <div className="h-6 w-20 rounded-full shimmer-effect" />
              </div>
            </div>
          </div>
        </div>

        <div className="lg:col-span-1">
          <div className="bg-card border border-border rounded-xl p-6 space-y-4">
            <div className="h-6 w-1/2 rounded-md shimmer-effect mb-6" />
            <div className="h-4 w-3/4 rounded-md shimmer-effect" />
            <div className="h-4 w-1/2 rounded-md shimmer-effect" />
            <div className="h-4 w-2/3 rounded-md shimmer-effect" />
          </div>
        </div>
      </div>
    </div>
  );
}
