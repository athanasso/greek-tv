import { getChannelById } from "@/lib/api";
import { notFound } from "next/navigation";
import type { Metadata, ResolvingMetadata } from "next";
import dynamic from "next/dynamic";
import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import { PlayerSkeleton } from "@/components/skeletons/LoadingSkeletons";

import VideoPlayer from "@/components/VideoPlayer";

interface WatchPageProps {
  params: Promise<{ channelId: string }>;
}

export async function generateMetadata(
  { params }: WatchPageProps,
  parent: ResolvingMetadata
): Promise<Metadata> {
  const resolvedParams = await params;
  const channel = await getChannelById(decodeURIComponent(resolvedParams.channelId));

  if (!channel) {
    return {
      title: "Channel Not Found",
    };
  }

  return {
    title: `${channel.name} | Greek TV Live`,
    description: `Watch ${channel.name} live stream. Categories: ${channel.categories.join(', ')}.`,
  };
}

export default async function WatchPage({ params }: WatchPageProps) {
  const resolvedParams = await params;
  const channel = await getChannelById(decodeURIComponent(resolvedParams.channelId));

  if (!channel) {
    notFound();
  }

  return (
    <div className="container mx-auto px-4 py-8 max-w-6xl space-y-6">
      <Link 
        href="/"
        className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors"
      >
        <ArrowLeft className="w-4 h-4" />
        Back to Channels
      </Link>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        <div className="lg:col-span-3 space-y-6">
          <VideoPlayer url={channel.streamUrl} />
          
          <div className="bg-card border border-border rounded-xl p-6 shadow-sm">
            <div className="flex items-start gap-6">
              {channel.logo && (
                <div className="w-20 h-20 bg-white rounded-lg p-2 flex-shrink-0 flex items-center justify-center">
                  <img src={channel.logo} alt={channel.name} className="max-w-full max-h-full object-contain" />
                </div>
              )}
              <div className="space-y-2">
                <h1 className="text-3xl font-bold">{channel.name}</h1>
                <div className="flex flex-wrap gap-2">
                  {channel.categories.map(cat => (
                    <span key={cat} className="text-xs bg-primary/10 text-primary px-2.5 py-1 rounded-full font-medium">
                      {cat.charAt(0).toUpperCase() + cat.slice(1)}
                    </span>
                  ))}
                  {channel.city && (
                    <span className="text-xs bg-muted text-muted-foreground px-2.5 py-1 rounded-full">
                      {channel.city}
                    </span>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="lg:col-span-1 space-y-6">
          <div className="bg-card border border-border rounded-xl p-6 shadow-sm">
            <h3 className="font-semibold text-lg border-b border-border pb-3 mb-4">Stream Info</h3>
            <dl className="space-y-4 text-sm">
              <div>
                <dt className="text-muted-foreground">Status</dt>
                <dd className="font-medium flex items-center gap-2 mt-1">
                  <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                  Live
                </dd>
              </div>
              {channel.network && (
                <div>
                  <dt className="text-muted-foreground">Network</dt>
                  <dd className="font-medium mt-1">{channel.network}</dd>
                </div>
              )}
              {channel.website && (
                <div>
                  <dt className="text-muted-foreground">Website</dt>
                  <dd className="mt-1">
                    <a href={channel.website} target="_blank" rel="noreferrer" className="text-primary hover:underline truncate block">
                      {new URL(channel.website).hostname}
                    </a>
                  </dd>
                </div>
              )}
            </dl>
          </div>
        </div>
      </div>
    </div>
  );
}
