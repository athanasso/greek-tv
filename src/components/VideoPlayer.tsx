'use client';

import { useEffect, useRef, useState } from 'react';
import videojs from 'video.js';
import 'video.js/dist/video-js.css';
import { AlertCircle } from 'lucide-react';
import { PlayerSkeleton } from './skeletons/LoadingSkeletons';

interface VideoPlayerProps {
  url: string;
}

export default function VideoPlayer({ url }: VideoPlayerProps) {
  const videoRef = useRef<HTMLDivElement>(null);
  const playerRef = useRef<any>(null);
  const [mounted, setMounted] = useState(false);
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!mounted || !videoRef.current) return;

    // Initialize Video.js player
    if (!playerRef.current) {
      const videoElement = document.createElement("video-js");
      // Add standard classes including the centered play button
      videoElement.classList.add('vjs-big-play-centered');
      videoElement.classList.add('vjs-fill');
      videoRef.current.appendChild(videoElement);

      playerRef.current = videojs(videoElement, {
        controls: true,
        autoplay: false,
        preload: 'auto',
        responsive: true,
        fluid: true,
        sources: [{
          src: url,
          type: 'application/x-mpegURL' // explicitly tell video.js it's an HLS feed
        }]
      });

      playerRef.current.on('error', () => {
        console.error("Video.js playback error");
        setHasError(true);
      });
    } else {
      // Update source if URL changes
      const player = playerRef.current;
      player.src({ src: url, type: 'application/x-mpegURL' });
    }

    return () => {
      // Cleanup
      if (playerRef.current && !playerRef.current.isDisposed()) {
        playerRef.current.dispose();
        playerRef.current = null;
      }
    };
  }, [mounted, url]);

  if (!mounted) {
    return <PlayerSkeleton />;
  }

  if (hasError) {
    return (
      <div className="w-full aspect-video bg-card rounded-xl border border-border flex flex-col items-center justify-center text-center p-6 space-y-4 shadow-2xl">
        <AlertCircle className="w-12 h-12 text-red-500" />
        <div>
          <h3 className="text-lg font-semibold text-foreground">Stream Offline</h3>
          <p className="text-sm text-muted-foreground mt-1">
            This channel's stream is currently unavailable or cannot be loaded.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="relative w-full aspect-video bg-black rounded-xl overflow-hidden border border-border shadow-2xl">
      <div data-vjs-player className="w-full h-full absolute inset-0">
        <div ref={videoRef} className="w-full h-full" />
      </div>
    </div>
  );
}
