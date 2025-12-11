import { getServerSession } from "next-auth";
import { authOptions } from "../api/auth/[...nextauth]/route";
import Header from "@/components/Header";
import { redirect } from "next/navigation";

export default async function FeedLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    const session = await getServerSession(authOptions);

    if (!session) {
        redirect("/");
    }

    return (
        <div className="flex h-screen flex-col bg-gray-50">
            <Header user={session.user} />
            {children}
        </div>
    );
}
