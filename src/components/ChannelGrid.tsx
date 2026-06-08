'use client';

import { useState, useMemo, useEffect } from 'react';
import Link from 'next/link';
import { PlayCircle, Search, Activity, Filter } from 'lucide-react';
import ChannelLogo from '@/components/ChannelLogo';
import { Channel } from '@/lib/api';

interface ChannelGridProps {
  channels: Channel[];
}

const getFallbackLogo = (url: string) => {
  if (!url) return "";
  try {
    // Google's Favicon API has the best coverage for obscure Greek domains.
    // Our CSS object-scale-down now ensures these won't become blurry even if they are small.
    return `https://t3.gstatic.com/faviconV2?client=SOCIAL&type=FAVICON&fallback_opts=TYPE,SIZE,URL&url=${encodeURIComponent(url)}&size=128`;
  } catch {
    return "";
  }
};

export default function ChannelGrid({ channels }: ChannelGridProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  // Extract unique categories
  const categories = useMemo(() => {
    const cats = new Set<string>();
    channels.forEach(c => {
      const mainCat = c.categories?.[0] || 'General';
      cats.add(mainCat.charAt(0).toUpperCase() + mainCat.slice(1));
    });
    return ['All', ...Array.from(cats).sort()];
  }, [channels]);

  // Filter channels based on search and category
  const filteredChannels = useMemo(() => {
    return channels.filter(channel => {
      const matchesSearch = channel.name.toLowerCase().includes(searchQuery.toLowerCase());
      
      const mainCat = channel.categories?.[0] || 'General';
      const catName = mainCat.charAt(0).toUpperCase() + mainCat.slice(1);
      const matchesCategory = selectedCategory === 'All' || catName === selectedCategory;
      
      return matchesSearch && matchesCategory;
    });
  }, [channels, searchQuery, selectedCategory]);

  // Prevent hydration mismatch errors caused by browser extensions (like bis_skin_checked)
  // by forcing the heavily nested grid to only render on the client.
  if (!mounted) {
    return (
      <div className="w-full flex flex-col items-center justify-center py-32 space-y-4">
        <div className="w-10 h-10 border-4 border-primary border-t-transparent rounded-full animate-spin"></div>
        <p className="text-muted-foreground animate-pulse">Loading Channels...</p>
      </div>
    );
  }

  return (
    <div className="space-y-10">
      {/* Search and Filter Controls */}
      <div className="flex flex-col md:flex-row gap-6 items-center justify-between bg-card/40 backdrop-blur-md border border-border/50 p-4 rounded-2xl shadow-lg sticky top-6 z-30">
        <div className="relative w-full md:w-96">
          <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
            <Search className="h-5 w-5 text-muted-foreground" />
          </div>
          <input
            type="text"
            placeholder="Search channels..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-11 pr-4 py-3 bg-background/50 border border-border rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-all text-foreground placeholder:text-muted-foreground"
          />
        </div>

        <div className="flex items-center gap-2 overflow-x-auto w-full md:w-auto pb-2 md:pb-0 [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]">
          <Filter className="w-5 h-5 text-muted-foreground mr-2 hidden md:block" />
          {categories.map(category => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`whitespace-nowrap px-4 py-2 rounded-xl text-sm font-medium transition-all duration-300 ${
                selectedCategory === category
                  ? 'bg-primary text-primary-foreground shadow-md scale-105'
                  : 'bg-background/50 text-muted-foreground hover:bg-muted hover:text-foreground border border-border/50'
              }`}
            >
              {category}
            </button>
          ))}
        </div>
      </div>

      {/* Grid */}
      {filteredChannels.length > 0 ? (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
          {filteredChannels.map((channel) => (
            <Link 
              href={`/watch/${encodeURIComponent(channel.id)}`} 
              key={channel.id}
              className="group relative flex flex-col bg-card/40 backdrop-blur-md border border-border/60 hover:border-primary/50 rounded-2xl p-5 transition-all duration-300 hover:shadow-[0_8px_30px_rgb(0,0,0,0.12)] hover:-translate-y-1 overflow-hidden"
            >
              {/* Hover Gradient Overlay */}
              <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-duration-500" />
              
              {/* Live Badge Indicator */}
              <div className="absolute top-3 right-3 z-20 flex items-center gap-1.5 bg-black/60 backdrop-blur-md border border-white/10 px-2 py-1 rounded-md shadow-lg opacity-0 group-hover:opacity-100 transition-opacity translate-y-1 group-hover:translate-y-0">
                <span className="w-1.5 h-1.5 rounded-full bg-red-500 animate-pulse" />
                <span className="text-[10px] font-bold text-white uppercase tracking-widest">Live</span>
              </div>

              <div className="w-full aspect-square bg-gradient-to-b from-white to-gray-50 rounded-xl mb-5 flex items-center justify-center p-6 relative shadow-inner border border-white/10 overflow-hidden transform group-hover:scale-[1.02] transition-transform duration-500">
                {channel.logo || channel.website ? (
                  <ChannelLogo 
                    src={channel.logo || getFallbackLogo(channel.website)} 
                    alt={channel.name}
                    fallbackText={channel.name.split(' ').length > 1 
                        ? (channel.name.split(' ')[0][0] + channel.name.split(' ')[1][0]).substring(0, 2)
                        : channel.name.substring(0, 2)}
                  />
                ) : (
                  <div className="w-full h-full bg-gradient-to-br from-primary/20 to-primary/5 flex items-center justify-center rounded-xl shadow-inner">
                    <span className="text-4xl font-black text-primary/60 tracking-tighter uppercase drop-shadow-sm">
                      {channel.name.split(' ').length > 1 
                        ? (channel.name.split(' ')[0][0] + channel.name.split(' ')[1][0]).substring(0, 2)
                        : channel.name.substring(0, 2)}
                    </span>
                  </div>
                )}
              </div>
              
              <div className="mt-auto z-10 space-y-1">
                <h3 className="font-semibold text-lg line-clamp-1 group-hover:text-primary transition-colors tracking-tight">
                  {channel.name}
                </h3>
                <div className="flex items-center justify-between">
                  {channel.city ? (
                    <p className="text-xs text-muted-foreground font-medium line-clamp-1 pr-2">
                      {channel.city}
                    </p>
                  ) : (
                    <p className="text-xs text-muted-foreground font-medium opacity-0">_</p>
                  )}
                  
                  <div className="w-8 h-8 flex-shrink-0 rounded-full bg-primary/10 flex items-center justify-center text-primary opacity-0 group-hover:opacity-100 transition-opacity -translate-x-2 group-hover:translate-x-0">
                    <PlayCircle className="w-4 h-4 fill-current" />
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      ) : (
        <div className="text-center py-32 bg-card/50 backdrop-blur-md rounded-3xl border border-border/50">
          <Search className="w-12 h-12 text-muted-foreground mx-auto mb-4 opacity-50" />
          <h3 className="text-2xl font-semibold mb-2 tracking-tight">No Channels Found</h3>
          <p className="text-muted-foreground max-w-md mx-auto">
            We couldn't find any channels matching "{searchQuery}" in the {selectedCategory} category.
          </p>
          <button 
            onClick={() => { setSearchQuery(''); setSelectedCategory('All'); }}
            className="mt-6 px-6 py-2 bg-primary/10 text-primary rounded-full hover:bg-primary/20 transition-colors font-medium"
          >
            Clear Filters
          </button>
        </div>
      )}
    </div>
  );
}
