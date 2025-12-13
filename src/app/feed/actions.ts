"use server";

import { getServerSession } from "next-auth";
import { authOptions } from "../api/auth/[...nextauth]/route";
import { getChannelVideos } from "@/lib/youtube";
import { prisma } from "@/lib/prisma";
import { isDetoxActiveHelper } from "@/lib/detox";

export async function fetchVideos(channelId: string, pageToken?: string) {
    const session = await getServerSession(authOptions);

    // 1. Check for valid session
    if (!session || !session.accessToken) {
        throw new Error("No access token found");
    }

    // 2. Commercial Feature: Check for Digital Detox
    if (session.user?.email) {
        const user = await prisma.user.findUnique({
            where: { email: session.user.email },
            include: { detoxSettings: true },
        });

        if (user?.detoxSettings?.enabled && user.detoxSettings.startTime && user.detoxSettings.endTime) {
            const isActive = isDetoxActiveHelper(
                user.detoxSettings.startTime,
                user.detoxSettings.endTime
            );

            if (isActive) {
                throw new Error("DETOX_ACTIVE");
            }
        }
    }

    // 3. Fetch from YouTube
    return getChannelVideos(session.accessToken, channelId, pageToken);
}
