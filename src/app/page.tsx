import LoginButton from "@/components/LoginButton";
import { Youtube } from "lucide-react";

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-4 text-center bg-background text-foreground">
      <div className="mb-8 rounded-2xl bg-white p-4 shadow-sm ring-1 ring-gray-100">
        <Youtube className="h-12 w-12 text-primary" />
      </div>

      <h1 className="mb-4 text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl">
        登録チャンネル<span className="text-primary">だけ</span>を見る
      </h1>

      <p className="mb-10 max-w-lg text-base text-muted-foreground sm:text-lg">
        おすすめ動画の誘惑を断ち切り、本当に見たいコンテンツだけに集中するためのシンプルなビューアー。
      </p>

      <div className="flex flex-col items-center gap-4">
        <LoginButton />
        <p className="text-xs text-muted-foreground">
          Googleアカウントでのログインが必要です
        </p>
      </div>

      <footer className="absolute bottom-4 text-xs text-muted-foreground">
        Built with Next.js & YouTube Data API
      </footer>
    </main>
  );
}
