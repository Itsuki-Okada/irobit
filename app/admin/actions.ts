"use server";

import { analyzeArticleRuleBased } from "@/lib/analyzeArticleRuleBased";
import type { Article } from "@/lib/fetchArticles";

// ボタンから呼び出す用の関数：1件の記事を分析してもらう
// 今はルールベース版を使用中(将来的にAI版へ差し替え予定)
export async function analyzeArticleAction(article: Article) {
  const result = analyzeArticleRuleBased(article);
  return result;
}