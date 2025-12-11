import { google } from "googleapis";

export const getYouTubeClient = (accessToken: string) => {
    const auth = new google.auth.OAuth2();
    auth.setCredentials({ access_token: accessToken });
    return google.youtube({ version: "v3", auth });
};

export interface Channel {
    id: string;
    title: string;
    description: string;
    thumbnailUrl: string;
}

export async function getSubscribedChannels(accessToken: string): Promise<Channel[]> {
    const youtube = getYouTubeClient(accessToken);

    try {
        const response = await youtube.subscriptions.list({
            part: ["snippet"],
            mine: true,
            maxResults: 50,
            order: "alphabetical",
        });

        return (response.data.items || []).map((item) => ({
            id: item.snippet?.resourceId?.channelId ?? "",
            title: item.snippet?.title ?? "Unknown",
            description: item.snippet?.description ?? "",
            thumbnailUrl: item.snippet?.thumbnails?.medium?.url ?? "",
        })).filter(c => c.id);
    } catch (error) {
        console.error("Error fetching subscriptions:", error);
        return [];
    }
}

export interface Video {
    id: string;
    title: string;
    description: string;
    thumbnailUrl: string;
    publishedAt: string;
    channelTitle: string;
}

export interface VideoResponse {
    videos: Video[];
    nextPageToken?: string;
}

export async function getChannelVideos(accessToken: string, channelId: string, pageToken?: string): Promise<VideoResponse> {
    const youtube = getYouTubeClient(accessToken);

    try {
        // 1. Get the uploads playlist ID for the channel
        const channelResponse = await youtube.channels.list({
            part: ["contentDetails"],
            id: [channelId],
        });

        const uploadsPlaylistId = channelResponse.data.items?.[0]?.contentDetails?.relatedPlaylists?.uploads;

        if (!uploadsPlaylistId) return { videos: [] };

        // 2. Get videos from the uploads playlist
        const videosResponse = await youtube.playlistItems.list({
            part: ["snippet"],
            playlistId: uploadsPlaylistId,
            maxResults: 20,
            pageToken: pageToken,
        });

        const videos = (videosResponse.data.items || []).map((item) => ({
            id: item.snippet?.resourceId?.videoId ?? "",
            title: item.snippet?.title ?? "",
            description: item.snippet?.description ?? "",
            thumbnailUrl: item.snippet?.thumbnails?.medium?.url ?? "",
            publishedAt: item.snippet?.publishedAt ?? "",
            channelTitle: item.snippet?.channelTitle ?? "",
        }));

        return {
            videos,
            nextPageToken: videosResponse.data.nextPageToken ?? undefined,
        };
    } catch (error) {
        console.error("Error fetching channel videos:", error);
        return { videos: [] };
    }
}
