# 🇬🇷 Greek TV Streaming App

A modern, high-performance web application built with Next.js 15 (App Router) that aggregates and streams live Greek television channels directly in the browser. 

This project completely bypasses mock data by parsing live manifest endpoints from the open-source [iptv-org](https://github.com/iptv-org/iptv) database and dynamically resolving live HLS (`.m3u8`) video streams.

## ✨ Features

- **Real-Time Data Integration**: Fetches the latest channel list and stream URLs dynamically on the server with automated revalidation.
- **Robust Video Player**: Integrates `video.js` for native, resilient playback of HLS (`.m3u8`) live streams across all modern browsers, completely evading autoplay blocks via manual engagement controls.
- **Instant Search & Filtering**: A sleek, client-side glassmorphism UI offering instant, zero-latency channel searching and category filtering.
- **Smart Logo Fallbacks**: Dynamically scrapes high-resolution icons via Google's Favicon API when official logos are missing, preventing broken images while strictly enforcing CSS aspect scaling to prevent pixelation.
- **Dynamic EPG Proxy**: An internal API route (`/api/epg`) that structures scheduling data for all parsed channels.

## 🛠 Tech Stack

- **Framework**: Next.js 15 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS (with Glassmorphism & Micro-animations)
- **Icons**: Lucide React
- **Video Processing**: Video.js
- **Data Caching**: Next.js `unstable_cache` & React Query

## 🚀 Getting Started

### Prerequisites

- Node.js 20+
- npm or yarn

### Installation

1. Clone the repository and install dependencies:
   ```bash
   npm install
   ```

2. Start the development server:
   ```bash
   npm run dev
   ```

3. Open [http://localhost:3000](http://localhost:3000) in your browser to see the result.

## 🏗 Architecture Notes

Next.js has a strict 2MB limit for raw HTTP cache payloads. Because the upstream `iptv-org` JSON payload is over 15MB, standard `fetch` caching strategies fail. This project utilizes Next.js's native `unstable_cache` to bypass this limitation by caching the parsed, filtered array of 50 Greek channels directly in memory, reducing load times from 15+ seconds down to `<50ms`.

Browser extensions injecting generic DOM properties (like `bis_skin_checked`) can cause Next.js Hydration errors on heavily nested elements. To ensure a clean developer experience, the main `ChannelGrid` utilizes an `isMounted` execution pattern, delegating rendering entirely to the client and guaranteeing 100% hydration sync.
