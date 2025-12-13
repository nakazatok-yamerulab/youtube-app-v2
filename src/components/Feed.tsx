"use client";

import { useState } from "react";
import { Channel, Video } from "@/lib/youtube";
import { fetchVideos } from "@/app/feed/actions";
import { Loader2, ArrowLeft, PlayCircle, X, Settings, LogOut } from "lucide-react";
import { signOut } from "next-auth/react";
import DetoxOverlay from "./DetoxOverlay";
import DetoxSettingsModal from "./DetoxSettingsModal";

export default function Feed({ channels }: { channels: Channel[] }) {
    const [selectedChannel, setSelectedChannel] = useState<Channel | null>(null);
    const [videos, setVideos] = useState<Video[]>([]);
    const [loading, setLoading] = useState(false);
    const [playingVideoId, setPlayingVideoId] = useState<string | null>(null);
    const [nextPageToken, setNextPageToken] = useState<string | undefined>(undefined);

    // Detox State
    const [isSettingsOpen, setIsSettingsOpen] = useState(false);
    const [isDetoxBlocked, setIsDetoxBlocked] = useState(false);

    const handleSelectChannel = async (channel: Channel) => {
        setSelectedChannel(channel);
        setLoading(true);
        setVideos([]);
        setNextPageToken(undefined);
        setIsDetoxBlocked(false); // Reset on new selection attempt
        try {
            const response = await fetchVideos(channel.id);
            setVideos(response.videos);
            setNextPageToken(response.nextPageToken);
        } catch (error: any) {
            console.error("Failed to fetch videos", error);
            if (error.message === "DETOX_ACTIVE" || error.message?.includes("DETOX_ACTIVE")) {
                setIsDetoxBlocked(true);
            }
        } finally {
            setLoading(false);
        }
    };

    const handleLoadMore = async () => {
        if (!selectedChannel || !nextPageToken) return;
        try {
            const response = await fetchVideos(selectedChannel.id, nextPageToken);
            setVideos((prev) => [...prev, ...response.videos]);
            setNextPageToken(response.nextPageToken);
        } catch (error: any) {
            console.error("Failed to load more videos", error);
            if (error.message === "DETOX_ACTIVE" || error.message?.includes("DETOX_ACTIVE")) {
                setIsDetoxBlocked(true);
            }
        }
    };

    const handleBack = () => {
        setSelectedChannel(null);
        setVideos([]);
        setNextPageToken(undefined);
        setIsDetoxBlocked(false);
    };

    return (
        <div className="flex h-[calc(100vh-4rem)] overflow-hidden relative">
            {/* Detox Components */}
            <DetoxSettingsModal isOpen={isSettingsOpen} onClose={() => setIsSettingsOpen(false)} />
            {isDetoxBlocked && <DetoxOverlay />}

            {/* Sidebar / Channel List */}
            <aside
                className={`w-full md:w-80 flex-shrink-0 flex flex-col border-r border-gray-200 bg-white transition-all 
          ${selectedChannel ? "hidden md:flex" : "flex"}
        `}
            >
                <div className="p-4 flex-1 overflow-y-auto">
                    <h2 className="mb-4 text-xs font-semibold uppercase tracking-wider text-gray-500">
                        登録チャンネル ({channels.length})
                    </h2>
                    <div className="space-y-1">
                        {channels.map((channel) => (
                            <button
                                key={channel.id}
                                onClick={() => handleSelectChannel(channel)}
                                className={`flex w-full items-center gap-3 rounded-lg px-3 py-2 text-left transition-colors
                  ${selectedChannel?.id === channel.id
                                        ? "bg-primary/10 text-primary"
                                        : "hover:bg-gray-100 text-gray-700"
                                    }
                `}
                            >
                                <img
                                    src={channel.thumbnailUrl}
                                    alt={channel.title}
                                    className="h-8 w-8 rounded-full object-cover"
                                />
                                <span className="truncate text-sm font-medium">
                                    {channel.title}
                                </span>
                            </button>
                        ))}
                    </div>
                </div>

                {/* User Footer */}
                <div className="p-4 border-t border-gray-100 bg-gray-50 space-y-2">
                    <button
                        onClick={() => setIsSettingsOpen(true)}
                        className="flex w-full items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium text-gray-600 hover:bg-gray-200 transition-colors"
                    >
                        <Settings className="h-5 w-5" />
                        Settings
                    </button>
                    <button
                        onClick={() => signOut()}
                        className="flex w-full items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium text-red-600 hover:bg-red-50 transition-colors"
                    >
                        <LogOut className="h-5 w-5" />
                        Logout
                    </button>
                </div>
            </aside>

            {/* Main Content / Video Grid */}
            <main className={`flex-1 overflow-y-auto bg-gray-50 p-4 md:p-8 ${!selectedChannel ? "hidden md:block" : "block"}`}>
                {!selectedChannel ? (
                    <div className="flex h-full flex-col items-center justify-center text-gray-400">
                        <PlayCircle className="mb-4 h-12 w-12 opacity-20" />
                        <p>チャンネルを選択して動画を表示</p>
                    </div>
                ) : (
                    <div>
                        {/* Mobile Back Button */}
                        <button
                            onClick={handleBack}
                            className="mb-4 flex items-center gap-2 text-sm text-gray-500 hover:text-gray-900 md:hidden"
                        >
                            <ArrowLeft className="h-4 w-4" />
                            チャンネル一覧に戻る
                        </button>

                        <header className="mb-6 flex items-center gap-4">
                            <img
                                src={selectedChannel.thumbnailUrl}
                                alt={selectedChannel.title}
                                className="h-12 w-12 rounded-full ring-2 ring-white"
                            />
                            <div>
                                <h1 className="text-xl font-bold text-gray-900">
                                    {selectedChannel.title}
                                </h1>
                                <p className="text-sm text-gray-500">最新の動画</p>
                            </div>
                        </header>

                        {loading ? (
                            <div className="flex h-64 items-center justify-center">
                                <Loader2 className="h-8 w-8 animate-spin text-primary" />
                            </div>
                        ) : (
                            <>
                                <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                                    {videos.map((video) => (
                                        <div
                                            key={video.id}
                                            onClick={() => setPlayingVideoId(video.id)}
                                            className="group block cursor-pointer overflow-hidden rounded-xl bg-white shadow-sm transition-all hover:-translate-y-1 hover:shadow-md"
                                        >
                                            <div className="aspect-video w-full overflow-hidden bg-gray-200 relative">
                                                <img
                                                    src={video.thumbnailUrl}
                                                    alt={video.title}
                                                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                                                />
                                                <div className="absolute inset-0 flex items-center justify-center opacity-0 transition-opacity group-hover:opacity-100 bg-black/30">
                                                    <PlayCircle className="h-12 w-12 text-white drop-shadow-lg" />
                                                </div>
                                            </div>
                                            <div className="p-4">
                                                <h3 className="mb-1 line-clamp-2 text-sm font-bold text-gray-900 group-hover:text-primary">
                                                    {video.title}
                                                </h3>
                                                <p className="text-xs text-gray-500">
                                                    {new Intl.DateTimeFormat("ja-JP", {
                                                        year: "numeric",
                                                        month: "2-digit",
                                                        day: "2-digit",
                                                    }).format(new Date(video.publishedAt))}
                                                </p>
                                            </div>
                                        </div>
                                    ))}
                                </div>

                                {nextPageToken && (
                                    <div className="mt-8 flex justify-center">
                                        <button
                                            onClick={handleLoadMore}
                                            className="rounded-full bg-white px-6 py-2 text-sm font-medium text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 hover:bg-gray-50"
                                        >
                                            もっと見る
                                        </button>
                                    </div>
                                )}
                            </>
                        )}
                    </div>
                )}
            </main>

            {/* Video Overlay */}
            {playingVideoId && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 transition-all animate-in fade-in duration-200">
                    <div className="relative w-full max-w-4xl overflow-hidden rounded-2xl bg-black shadow-2xl ring-1 ring-white/10 aspect-video">
                        <button
                            onClick={() => setPlayingVideoId(null)}
                            className="absolute right-4 top-4 z-10 rounded-full bg-black/50 p-2 text-white hover:bg-black/70 transition-colors"
                        >
                            <X className="h-6 w-6" />
                        </button>
                        <iframe
                            className="h-full w-full"
                            src={`https://www.youtube-nocookie.com/embed/${playingVideoId}?autoplay=1&rel=0&modestbranding=1`}
                            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                            allowFullScreen
                        />
                    </div>
                </div>
            )}
        </div>
    );
}
