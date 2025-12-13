"use client";

import { signIn } from "next-auth/react";
import { MoveRight, Loader2 } from "lucide-react";
import { Capacitor } from "@capacitor/core";
import { GoogleAuth } from "@codetrix-studio/capacitor-google-auth";
import { useState, useEffect } from "react";

export default function LoginButton() {
    const [isLoading, setIsLoading] = useState(false);

    // Initialise GoogleAuth (required for web, sometimes good practice for native)
    useEffect(() => {
        if (Capacitor.isNativePlatform()) {
            GoogleAuth.initialize();
        }
    }, []);

    const handleLogin = async () => {
        // Debug: Log start
        // alert("Login Clicked"); 
        setIsLoading(true);
        try {
            const isNative = Capacitor.isNativePlatform();
            // alert(`Is Native: ${isNative}`);

            if (isNative) {
                // alert("Starting GoogleAuth.signIn()");
                const googleUser = await GoogleAuth.signIn();
                // alert("GoogleAuth Success: " + JSON.stringify(googleUser.email));

                await signIn("google-native", {
                    idToken: googleUser.authentication.idToken,
                    accessToken: googleUser.authentication.accessToken,
                    email: googleUser.email,
                    name: googleUser.name,
                    callbackUrl: "/feed",
                });
            } else {
                await signIn("google", { callbackUrl: "/feed" });
            }
        } catch (error: any) {
            console.error("Login failed", error);
            alert(`Login Failed: ${error.message || JSON.stringify(error)}`);
            setIsLoading(false);
        }
    };

    return (
        <button
            onClick={handleLogin}
            disabled={isLoading}
            className="group inline-flex items-center justify-center gap-2 rounded-full bg-primary px-8 py-3 text-sm font-medium text-white transition-all hover:bg-opacity-90 active:scale-95 disabled:pointer-events-none disabled:opacity-50"
        >
            {isLoading ? (
                <Loader2 className="h-4 w-4 animate-spin" />
            ) : (
                <>
                    Googleで始める
                    <MoveRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </>
            )}
        </button>
    );
}
