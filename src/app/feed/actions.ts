"use server";

import { getServerSession } from "next-auth";
import { authOptions } from "../api/auth/[...nextauth]/route";
import { getChannelVideos, VideoResponse } from "@/lib/youtube";

export async function fetchVideos(channelId: string, pageToken?: string): Promise<VideoResponse> {
    const session = await getServerSession(authOptions);
    if (!session?.accessToken) {
        throw new Error("Unauthorized");
    }
    return getChannelVideos(session.accessToken, channelId, pageToken);
}
