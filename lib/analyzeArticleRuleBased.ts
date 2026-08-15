// AIを使わず、キーワードのルールで記事を分析する仮の仕組み
// 将来的にはこのファイルの代わりに analyzeArticle.ts(AI版)を使う想定

import type { Article } from "./fetchArticles";
import type { ArticleAnalysis } from "./analyzeArticle";

// カテゴリーごとに、判定に使うキーワードの一覧を用意しておく
const categoryKeywords: Record<ArticleAnalysis["category"], string[]> = {
  "デザイン": ["design", "css", "color", "figma", "ui", "ux"],
  "コーディング": ["javascript", "html", "code", "programming", "developer", "api", "function"],
  "AI": ["ai", "llm", "gpt", "claude", "machine learning", "mcp"],
  "SEO": ["seo", "search", "google search"],
  "EC": ["shop", "commerce", "ec", "store"],
  "トレンド": ["2026", "2025", "new", "announcing", "introducing", "launch"],
};

// ペットのセリフのテンプレート(カテゴリーごとに数パターン用意しておく)
const commentTemplates: Record<ArticleAnalysis["category"], string[]> = {
  "デザイン": ["デザインって奥が深い……もっと知りたいな🎨", "色の使い方、勉強になった！"],
  "コーディング": ["コードってこんな書き方もあるんだ！💻", "また1つ、書き方を覚えたよ！"],
  "AI": ["AIってどんどん進化してる……すごい🤖", "AIの仕組み、ちょっとだけ分かった気がする！"],
  "SEO": ["検索されるって大事なんだね🔍", "SEOって奥が深いなあ"],
  "EC": ["ネットショップの仕組み、面白い🛒", "ECサイトについて勉強したよ！"],
  "トレンド": ["最新の情報、キャッチできた！⚡", "新しいものはいつもワクワクするね！"],
};

// 記事1件をルールベースで分析する関数(analyzeArticleと同じ形の結果を返す)
export function analyzeArticleRuleBased(article: Article): ArticleAnalysis {
  // タイトルと説明文をつなげて、小文字に統一しておく(大文字小文字を区別しないため)
  const text = (article.title + " " + article.description).toLowerCase();

  // どのカテゴリーに一番多くキーワードが一致するかを数える
  let bestCategory: ArticleAnalysis["category"] = "トレンド";
  let bestScore = -1;

  for (const category of Object.keys(categoryKeywords) as ArticleAnalysis["category"][]) {
    const keywords = categoryKeywords[category];
    const score = keywords.filter((keyword) => text.includes(keyword)).length;
    if (score > bestScore) {
      bestScore = score;
      bestCategory = category;
    }
  }

  // 一致したキーワードの数に応じて、重要度とEXPを決める(多いほど高い)
  const importance = Math.min(5, Math.max(1, bestScore + 1));
  const exp = 10 + importance * 8;

  // そのカテゴリー用のセリフの中から、ランダムに1つ選ぶ
  const comments = commentTemplates[bestCategory];
  const petComment = comments[Math.floor(Math.random() * comments.length)];

  return {
    category: bestCategory,
    importance,
    isBeginnerFriendly: importance <= 3,
    petComment,
    exp,
  };
}