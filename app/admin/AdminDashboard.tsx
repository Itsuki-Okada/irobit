"use client";

import { useState } from "react";
import AnalyzeButton from "./AnalyzeButton";
import { calculateLevel, calculateExpProgress } from "@/lib/leveling";
import type { Article } from "@/lib/fetchArticles";
import type { ArticleAnalysis } from "@/lib/analyzeArticle";

type Props = {
  articles: Article[];
};

export default function AdminDashboard({ articles }: Props) {
  // ペットの総EXPを、この画面の中だけで管理する状態(初期値は3200)
  const [totalExp, setTotalExp] = useState(3200);

  // 記事が分析されてEXPが決まった時に呼ばれる関数
  function handleAnalyzed(analysis: ArticleAnalysis) {
    setTotalExp((prevExp) => prevExp + analysis.exp);
  }

  return (
    <div className="min-h-screen bg-zinc-50 p-8">
      <div className="max-w-3xl mx-auto">
        {/* 簡易ペットステータス表示 */}
        <div className="bg-white rounded-xl shadow p-4 mb-6">
          <p className="text-sm text-zinc-500">🐶 irobit</p>
          <p className="text-xl font-bold text-zinc-900">
            Lv.{calculateLevel(totalExp)}
          </p>
          <div className="w-full bg-zinc-200 rounded-full h-2 mt-2">
            <div
              className="bg-amber-400 h-2 rounded-full"
              style={{ width: `${calculateExpProgress(totalExp)}%` }}
            ></div>
          </div>
          <p className="text-xs text-zinc-400 mt-1">総EXP: {totalExp}</p>
        </div>

        <h1 className="text-2xl font-bold text-zinc-900 mb-6">
          📋 管理画面：最近取得した記事
        </h1>

        <div className="space-y-4">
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

              <AnalyzeButton article={article} onAnalyzed={handleAnalyzed} />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}