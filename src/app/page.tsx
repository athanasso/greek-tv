import { getActiveGreekChannels } from "@/lib/api";
import ChannelGrid from "@/components/ChannelGrid";
import { Tv } from "lucide-react";

export const revalidate = 3600; // Revalidate every hour

export default async function HomePage() {
  const channels = await getActiveGreekChannels();

  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section with Glassmorphism and Animated Gradient */}
      <section className="relative overflow-hidden py-24 sm:py-32 bg-black border-b border-border shadow-2xl">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/30 via-black to-blue-900/30 opacity-80" />
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-3xl h-[400px] bg-primary/20 blur-[120px] rounded-full pointer-events-none" />
        
        <div className="container relative mx-auto px-4 text-center space-y-8 z-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary text-sm font-medium mb-4 shadow-[0_0_15px_rgba(59,130,246,0.3)]">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
            </span>
            {channels.length} Live Channels Streaming
          </div>
          
          <h1 className="text-5xl sm:text-7xl font-black tracking-tighter text-transparent bg-clip-text bg-gradient-to-br from-white via-white to-white/40 drop-shadow-sm">
            Experience Greek TV. <br className="hidden sm:block" />
            <span className="text-primary drop-shadow-[0_0_25px_rgba(59,130,246,0.5)]">Anywhere.</span>
          </h1>
          
          <p className="text-lg sm:text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed font-light">
            Instantly stream dozens of live Greek television channels directly from your browser. Constantly updated, absolutely free, and zero mock data.
          </p>

          <div className="pt-8 flex items-center justify-center gap-4">
            <a href="#channels" className="px-8 py-4 rounded-full bg-primary text-primary-foreground font-semibold hover:bg-primary/90 transition-all hover:scale-105 active:scale-95 shadow-[0_0_20px_rgba(59,130,246,0.4)] flex items-center gap-2">
              <Tv className="w-5 h-5" /> Start Watching
            </a>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <main id="channels" className="container mx-auto px-4 py-16 space-y-20 flex-1 relative">
        <ChannelGrid channels={channels} />
      </main>
    </div>
  );
}
