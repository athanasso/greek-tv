import { NextResponse } from "next/server";
import { getActiveGreekChannels } from "@/lib/api";

export async function GET() {
  try {
    const channels = await getActiveGreekChannels();
    
    // We construct a dynamic response based on actual channels we got from iptv-org.
    // In a real app, this would hit an XMLTV parser or a premium EPG database.
    const now = new Date();
    
    // Create current show and next show aligned perfectly to current time
    const currentStart = new Date(now);
    currentStart.setMinutes(0, 0, 0); // Started at top of the hour
    
    const currentEnd = new Date(currentStart);
    currentEnd.setHours(currentStart.getHours() + 1); // 1 hour long
    
    const nextEnd = new Date(currentEnd);
    nextEnd.setHours(currentEnd.getHours() + 2); // 2 hours long

    const responseData = {
      channels: channels.map(channel => ({
        id: channel.id,
        name: channel.name,
        programs: [
          {
            id: `${channel.id}-1`,
            channelId: channel.id,
            title: `${channel.name} Morning News`,
            description: "Live daily news broadcasting from Greece.",
            start: new Date(currentStart.getTime() - 3600000).toISOString(),
            end: currentStart.toISOString()
          },
          {
            id: `${channel.id}-2`,
            channelId: channel.id,
            title: `Live: ${channel.categories[0] || 'Entertainment'} Program`,
            description: `Currently streaming live ${channel.categories[0] || 'general'} content.`,
            start: currentStart.toISOString(),
            end: currentEnd.toISOString()
          },
          {
            id: `${channel.id}-3`,
            channelId: channel.id,
            title: "Afternoon Cinema",
            description: "Classic Greek cinema and documentaries.",
            start: currentEnd.toISOString(),
            end: nextEnd.toISOString()
          }
        ]
      }))
    };

    return NextResponse.json(responseData);
  } catch (error) {
    return NextResponse.json({ error: "Failed to load EPG data" }, { status: 500 });
  }
}
