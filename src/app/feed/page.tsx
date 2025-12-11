import { getServerSession } from "next-auth";
import { authOptions } from "../api/auth/[...nextauth]/route";
import { getSubscribedChannels } from "@/lib/youtube";
import Feed from "@/components/Feed";
import { redirect } from "next/navigation";

export default async function FeedPage() {
    const session = await getServerSession(authOptions);

    if (!session?.accessToken) {
        redirect("/");
    }

    const channels = await getSubscribedChannels(session.accessToken);

    return <Feed channels={channels} />;
}
