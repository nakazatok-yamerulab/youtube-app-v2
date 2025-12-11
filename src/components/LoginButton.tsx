"use client";

import { signIn } from "next-auth/react";
import { MoveRight } from "lucide-react";

export default function LoginButton() {
    return (
        <button
            onClick={() => signIn("google", { callbackUrl: "/feed" })}
            className="group inline-flex items-center justify-center gap-2 rounded-full bg-primary px-8 py-3 text-sm font-medium text-white transition-all hover:bg-opacity-90 active:scale-95 disabled:pointer-events-none disabled:opacity-50"
        >
            Googleで始める
            <MoveRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
        </button>
    );
}
