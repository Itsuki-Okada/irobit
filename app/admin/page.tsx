import { calculateLevel, calculateExpProgress, getEvolutionStage } from "@/lib/leveling";
import Image from "next/image";
import AnalyzeButton from "./AnalyzeButton";

// このページは、サーバー側でデータを取得してから表示する「サーバーコンポーネント」です
// (Reactの通常の画面と違い、useStateなどを使わずに直接 async/await が書けます)
export default async function AdminPage() {
  // ページが表示されるタイミングで、RSSフィードから記事を取得する
  const articles = await fetchMdnArticles();

  return (
    <div className="min-h-screen bg-zinc-50 p-8">
      <div className="max-w-3xl mx-auto">
        <h1 className="text-2xl font-bold text-zinc-900 mb-6">
          📋 管理画面：最近取得した記事
        </h1>

        <div className="space-y-4">
          {/* 記事が多いので、最初は5件だけ表示する(slice(0, 5)の部分) */}
          {articles.slice(0, 5).map((article) => (
            <div
              key={article.url}
              className="bg-white rounded-lg shadow p-4 border border-zinc-200"
            >
              <h2 className="font-semibold text-zinc-900">{article.title}</h2>
              <p className="text-sm text-zinc-500 mt-1">{article.description}</p>
             <div className="flex justify-between items-center mt-2">
                <a href={article.url} target="_blank" rel="noopener noreferrer" className="text-xs text-blue-600 hover:underline">
                  記事を見る{"→"}
                </a>
                <span className="text-xs text-zinc-400">{article.pubDate}</span>
              </div>

              <AnalyzeButton article={article} />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}