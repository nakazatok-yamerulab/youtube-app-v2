"use client";

import { signOut } from "next-auth/react";
import { LogOut, Youtube } from "lucide-react";

export default function Header({ user }: { user: any }) {
    return (
        <header className="flex h-16 items-center justify-between border-b border-gray-200 bg-white px-4 md:px-8 sticky top-0 z-10">
            <div className="flex items-center gap-2">
                <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary/10">
                    <Youtube className="h-5 w-5 text-primary" />
                </div>
                <span className="hidden text-lg font-bold tracking-tight text-gray-900 md:block">
                    Subscribe Viewer
                </span>
            </div>

            <div className="flex items-center gap-4">
                {user?.image && (
                    <img src={user.image} alt={user.name} className="h-8 w-8 rounded-full ring-2 ring-gray-100" />
                )}
                <div className="hidden text-sm font-medium text-gray-700 md:block">
                    {user?.name}
                </div>
                <button
                    onClick={() => signOut({ callbackUrl: "/" })}
                    className="rounded-full p-2 text-gray-500 hover:bg-gray-100 hover:text-red-600 transition-colors"
                    title="ログアウト"
                >
                    <LogOut className="h-5 w-5" />
                </button>
            </div>
        </header>
    )
}
