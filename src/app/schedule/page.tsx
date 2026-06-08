'use client';

import { useQuery } from "@tanstack/react-query";
import { format, parseISO, isAfter, isBefore } from "date-fns";
import { formatInTimeZone } from "date-fns-tz";
import { Calendar, Clock, AlertCircle } from "lucide-react";
import { EpgSkeleton } from "@/components/skeletons/LoadingSkeletons";
import { useEffect, useState } from "react";

// Standard JSON EPG Interface
interface EpgProgram {
  id: string;
  channelId: string;
  title: string;
  description: string;
  start: string; // ISO 8601 string
  end: string; // ISO 8601 string
}

interface EpgResponse {
  channels: {
    id: string;
    name: string;
    programs: EpgProgram[];
  }[];
}

// In a real production scenario, this URL would point to the EPG provider.
// Since we don't have a live Greek EPG JSON endpoint, this fetches from our Next.js API route.
const EPG_API_ENDPOINT = '/api/epg';

export default function SchedulePage() {
  const [userTimezone, setUserTimezone] = useState<string>("UTC");

  useEffect(() => {
    // Detect the user's localized browser timezone dynamically
    setUserTimezone(Intl.DateTimeFormat().resolvedOptions().timeZone);
  }, []);

  const { data, isLoading, isError, error } = useQuery<EpgResponse>({
    queryKey: ['epg', 'gr'],
    queryFn: async () => {
      const res = await fetch(EPG_API_ENDPOINT);
      if (!res.ok) {
        throw new Error('Failed to fetch EPG data');
      }
      return res.json();
    },
    // Automated polling interval every 60 seconds (60000ms)
    refetchInterval: 60000,
    staleTime: 30000,
  });

  if (isLoading || !data) {
    return (
      <div className="container mx-auto px-4 py-8 max-w-4xl space-y-8">
        <div className="space-y-4">
          <h1 className="text-3xl font-bold">Live EPG Schedule</h1>
          <p className="text-muted-foreground">Loading television schedule...</p>
        </div>
        <EpgSkeleton />
      </div>
    );
  }

  if (isError) {
    return (
      <div className="container mx-auto px-4 py-8 max-w-4xl space-y-8">
        <h1 className="text-3xl font-bold">Live EPG Schedule</h1>
        <div className="bg-red-500/10 border border-red-500/20 text-red-500 rounded-xl p-6 flex items-start gap-4">
          <AlertCircle className="w-6 h-6 flex-shrink-0 mt-0.5" />
          <div>
            <h3 className="font-semibold text-lg">Failed to load schedule</h3>
            <p className="mt-1 text-red-500/80">{error.message}</p>
          </div>
        </div>
      </div>
    );
  }

  const now = new Date();

  return (
    <div className="container mx-auto px-4 py-8 max-w-4xl space-y-8">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div className="space-y-4">
          <h1 className="text-4xl font-extrabold tracking-tight lg:text-5xl flex items-center gap-4">
            <Calendar className="w-10 h-10 text-primary" />
            Live Schedule
          </h1>
          <p className="text-lg text-muted-foreground">
            Electronic Program Guide showing current and upcoming shows.
          </p>
        </div>
        
        <div className="bg-card border border-border px-4 py-2 rounded-lg text-sm flex items-center gap-2">
          <Clock className="w-4 h-4 text-muted-foreground" />
          <span className="text-muted-foreground">Your Timezone:</span>
          <span className="font-semibold text-foreground">{userTimezone}</span>
        </div>
      </div>

      <div className="space-y-12 mt-8">
        {data.channels.map(channel => (
          <section key={channel.id} className="space-y-4">
            <h2 className="text-2xl font-semibold border-b border-border pb-2">
              {channel.name}
            </h2>
            
            <div className="grid gap-3">
              {channel.programs.map((program) => {
                const startDate = parseISO(program.start);
                const endDate = parseISO(program.end);
                
                const isLive = isBefore(startDate, now) && isAfter(endDate, now);
                const isPast = isBefore(endDate, now);
                
                // Format times dynamically to user's local timezone
                const startTimeStr = formatInTimeZone(startDate, userTimezone, 'HH:mm');
                const endTimeStr = formatInTimeZone(endDate, userTimezone, 'HH:mm');

                return (
                  <div 
                    key={program.id}
                    className={`p-4 rounded-xl border flex flex-col sm:flex-row sm:items-center gap-4 transition-colors ${
                      isLive 
                        ? 'bg-primary/5 border-primary/30 shadow-sm' 
                        : isPast 
                          ? 'bg-card/50 border-border opacity-60' 
                          : 'bg-card border-border hover:border-border/80'
                    }`}
                  >
                    <div className="w-24 flex-shrink-0 text-lg font-medium font-mono text-muted-foreground tracking-tight">
                      {startTimeStr} <span className="text-xs opacity-50">- {endTimeStr}</span>
                    </div>
                    
                    <div className="flex-1">
                      <div className="flex items-center gap-2">
                        <h4 className={`font-semibold text-lg ${isLive ? 'text-primary' : 'text-foreground'}`}>
                          {program.title}
                        </h4>
                        {isLive && (
                          <span className="text-[10px] uppercase font-bold tracking-wider bg-red-500 text-white px-2 py-0.5 rounded flex items-center gap-1.5 shadow-sm">
                            <span className="w-1.5 h-1.5 rounded-full bg-white animate-pulse" />
                            On Air
                          </span>
                        )}
                      </div>
                      {program.description && (
                        <p className="text-sm text-muted-foreground mt-1 line-clamp-2">
                          {program.description}
                        </p>
                      )}
                    </div>
                  </div>
                );
              })}
              
              {channel.programs.length === 0 && (
                <div className="text-muted-foreground text-sm p-4 bg-muted/50 rounded-lg border border-border/50">
                  No schedule available.
                </div>
              )}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}
