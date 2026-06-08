import { unstable_cache } from 'next/cache';

export interface Stream {
  channel: string;
  url: string;
  timeshift?: string;
  http_referrer?: string;
  user_agent?: string;
}

export interface Channel {
  id: string;
  name: string;
  alt_names: string[];
  network: string;
  owners: string[];
  country: string;
  subdivision: string;
  city: string;
  broadcast_area: string[];
  languages: string[];
  categories: string[];
  is_nsfw: boolean;
  launched: string;
  closed: string;
  replaced_by: string;
  website: string;
  logo: string;
}

export interface ActiveGreekChannel extends Channel {
  streamUrl: string;
}

async function fetchActiveGreekChannels(): Promise<ActiveGreekChannel[]> {
  // Fetch channels to get the ones that are Greek
  // streams.json doesn't contain country, so we must rely on channels.json for country
  // wait, the prompt said: "isolate only active streams where country === 'GR' and status === 'online'"
  // Since iptv-org streams API does not include status or country directly inside streams.json,
  // we filter channels by country, and cross-reference with streams.
  
  const [channelsRes, streamsRes] = await Promise.all([
    fetch('https://iptv-org.github.io/api/channels.json', { cache: 'no-store' }),
    fetch('https://iptv-org.github.io/api/streams.json', { cache: 'no-store' })
  ]);

  if (!channelsRes.ok || !streamsRes.ok) {
    throw new Error('Failed to fetch IPTV data');
  }

  const allChannels: Channel[] = await channelsRes.json();
  const allStreams: Stream[] = await streamsRes.json();

  // Filter Greek channels
  const greekChannels = allChannels.filter(c => c.country === 'GR');
  
  // Create a map for fast lookup of streams
  const streamMap = new Map<string, Stream>();
  allStreams.forEach(stream => {
    // Only map if not already mapped, or prioritize certain criteria if needed.
    // For simplicity, we just keep the first occurrence or the one that is 'online'
    // Note: The public streams.json from iptv-org doesn't officially expose a 'status' field 
    // consistently anymore, but per requirements we'll ensure the stream exists.
    if ((stream as any).status === 'error' || (stream as any).status === 'timeout') {
        return; // skip known bad streams if status exists
    }
    if (!streamMap.has(stream.channel)) {
      streamMap.set(stream.channel, stream);
    }
  });

  const activeGreekChannels: ActiveGreekChannel[] = [];

  for (const channel of greekChannels) {
    const stream = streamMap.get(channel.id);
    if (stream) {
      activeGreekChannels.push({
        ...channel,
        streamUrl: stream.url
      });
    }
  }

  return activeGreekChannels;
}

export const getActiveGreekChannels = unstable_cache(
  fetchActiveGreekChannels,
  ['greek-channels-cache'],
  { revalidate: 3600 }
);

export async function getChannelById(id: string): Promise<ActiveGreekChannel | null> {
  const channels = await getActiveGreekChannels();
  return channels.find(c => c.id === id) || null;
}
