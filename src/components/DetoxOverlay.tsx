"use strict";
import { Moon, Coffee } from "lucide-react";

export default function DetoxOverlay() {
    return (
        <div className="fixed inset-0 z-[100] bg-indigo-950 flex flex-col items-center justify-center text-center p-6 text-white animate-in fade-in duration-500">
            <div className="mb-8 p-6 bg-indigo-900/50 rounded-full">
                <Moon className="w-24 h-24 text-indigo-200" />
            </div>

            <h1 className="text-4xl md:text-5xl font-bold mb-6 font-serif tracking-wide">
                It's time to rest.
            </h1>

            <p className="text-xl md:text-2xl text-indigo-200 max-w-2xl mb-12 leading-relaxed">
                Digital Detox is active. Disconnect to reconnect with yourself.
                <br />
                See you tomorrow morning.
            </p>

            <div className="flex gap-4 opacity-50 text-sm">
                <div className="flex items-center gap-2">
                    <Coffee className="w-4 h-4" />
                    <span>Read a book</span>
                </div>
                <div className="flex items-center gap-2">
                    <Moon className="w-4 h-4" />
                    <span>Sleep tight</span>
                </div>
            </div>
        </div>
    );
}
