"use server";
// このファイルの中の関数は「サーバー上で安全に実行される」という宣言です
// ブラウザ側のボタンなどから呼び出せますが、実際の処理はサーバー側で行われるため、
// APIキーなどの秘密情報が外部(ブラウザ)に漏れることはありません

import { analyzeArticle } from "@/lib/analyzeArticle";
import type { Article } from "@/lib/fetchArticles";

// ボタンから呼び出す用の関数：1件の記事を分析してもらう
export async function analyzeArticleAction(article: Article) {
  const result = await analyzeArticle(article);
  return result;
}