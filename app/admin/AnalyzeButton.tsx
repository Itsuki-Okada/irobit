"use client";
// このファイルの中身は「ブラウザ側で動く部品」だという宣言です
// ボタンのクリックなど、ユーザーの操作に反応する処理はこちらに書きます
import { useState } from "react";
import { analyzeArticleAction } from "./actions";
import { generatePost } from "@/lib/generatePost";
import type { Article } from "@/lib/fetchArticles";
import type { ArticleAnalysis } from "@/lib/analyzeArticle";

// この部品が受け取る情報(props)の型
type Props = {
  article: Article;
  onAnalyzed: (analysis: ArticleAnalysis) => void;
};

export default function AnalyzeButton({ article, onAnalyzed }: Props) {
  // isLoading: 分析中かどうかを覚えておく状態
  const [isLoading, setIsLoading] = useState(false);
  // result: 分析結果を覚えておく状態(まだ分析していない時はnull)
  const [result, setResult] = useState<ArticleAnalysis | null>(null);
  // error: エラーが起きた場合のメッセージを覚えておく状態
  const [error, setError] = useState<string | null>(null);

  // ボタンが押された時に実行される関数
  async function handleClick() {
    setIsLoading(true);
    setError(null);
    try {
      const analysis = await analyzeArticleAction(article);
      setResult(analysis);
      onAnalyzed(analysis); // 親コンポーネントに、分析結果を通知する
    } catch (e) {
      setError("分析に失敗しました(APIのクレジット残高が原因の可能性があります)");
    } finally {
      setIsLoading(false);
    }
  }
  return (
    <div className="mt-2">
      <button
        onClick={handleClick}
        disabled={isLoading}
        className="text-xs bg-emerald-500 text-white px-3 py-1 rounded-full hover:bg-emerald-600 disabled:opacity-50"
      >
        {isLoading ? "分析中..." : "🐶 irobitに分析させる"}
      </button>

      {error && <p className="text-xs text-red-500 mt-1">{error}</p>}

   {result && (
        <div className="text-xs bg-zinc-50 rounded p-2 mt-2 space-y-1 text-zinc-800">
          <p>カテゴリー: <span className="font-semibold">{result.category}</span></p>
          <p>重要度: <span className="text-amber-500">{"★".repeat(result.importance)}</span></p>
          <p>獲得EXP: <span className="font-semibold text-emerald-600">+{result.exp}</span></p>
          <p className="italic text-zinc-600">「{result.petComment}」</p>

          {/* 生成された投稿文章のプレビュー */}
          <div className="bg-white border border-zinc-200 rounded p-3 mt-2 whitespace-pre-wrap text-zinc-700">
            {generatePost(article, result)}
          </div>
      </div>
      )}
    </div>
  );
}