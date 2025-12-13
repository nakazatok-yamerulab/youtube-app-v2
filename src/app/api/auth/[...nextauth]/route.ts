import NextAuth, { NextAuthOptions } from "next-auth";
import GoogleProvider from "next-auth/providers/google";
import CredentialsProvider from "next-auth/providers/credentials";

export const authOptions: NextAuthOptions = {
    providers: [
        GoogleProvider({
            clientId: process.env.GOOGLE_CLIENT_ID ?? "",
            clientSecret: process.env.GOOGLE_CLIENT_SECRET ?? "",
            authorization: {
                params: {
                    scope: "https://www.googleapis.com/auth/youtube.readonly openid email profile",
                    prompt: "consent",
                    access_type: "offline",
                    response_type: "code",
                },
            },
        }),
        CredentialsProvider({
            id: "google-native",
            name: "Google Native",
            credentials: {
                idToken: { label: "ID Token", type: "text" },
                accessToken: { label: "Access Token", type: "text" },
                email: { label: "Email", type: "text" },
                name: { label: "Name", type: "text" },
            },
            async authorize(credentials) {
                if (!credentials?.idToken || !credentials?.accessToken) return null;

                // In production, verify the ID token here using google-auth-library

                return {
                    id: credentials.email || "native-user",
                    name: credentials.name,
                    email: credentials.email,
                    accessToken: credentials.accessToken, // Pass this to JWT callback
                };
            }
        })
    ],
    callbacks: {
        async session({ session, token }) {
            if (token) {
                session.accessToken = token.accessToken;
            }
            return session;
        },
        async jwt({ token, account, user }) {
            // Initial sign in from Google Provider (Web)
            if (account) {
                token.accessToken = account.access_token;
            }
            // Initial sign in from Credentials Provider (Native)
            if (user && (user as any).accessToken) {
                token.accessToken = (user as any).accessToken;
            }
            return token;
        },
    },
    pages: {
        signIn: '/',
    }
};

const handler = NextAuth(authOptions);

export { handler as GET, handler as POST };
