// 記事をAIに分析させて、カテゴリー・重要度・EXPなどを判定するファイル

import Anthropic from "@anthropic-ai/sdk";
import type { Article } from "./fetchArticles";

const anthropic = new Anthropic();

// AIが返してくれる分析結果の型(形)を定義
export type ArticleAnalysis = {
  category: "デザイン" | "コーディング" | "AI" | "SEO" | "EC" | "トレンド";
  importance: number; // 1〜5の重要度
  isBeginnerFriendly: boolean; // 初心者向けかどうか
  petComment: string; // ペットが学んだ内容・感想(セリフ)
  exp: number; // 獲得EXP
};

// 記事1件をAIに渡して、分析結果を受け取る関数
export async function analyzeArticle(article: Article): Promise<ArticleAnalysis> {
  // AIへの指示文(プロンプト)を組み立てる
  const prompt = `
あなたは「irobit」というAIペットのキャラクターです。
Web技術を学ぶ初心者のペットとして、以下の記事を読んで学んだことを判断してください。

記事タイトル: ${article.title}
記事概要: ${article.description}

以下のJSON形式で、余計な説明を付けずに回答してください。

{
  "category": "デザイン" | "コーディング" | "AI" | "SEO" | "EC" | "トレンド" のいずれか1つ,
  "importance": 1〜5の数字(重要度),
  "isBeginnerFriendly": true または false (初心者向けかどうか),
  "petComment": "irobitが学んだことを、興奮したり驚いたりする口調で一言で表現したセリフ(30文字程度)",
  "exp": 10〜50の数字(獲得できる経験値。重要度が高いほど大きい数字)
}
`;

  // Claude APIを呼び出す
  const response = await anthropic.messages.create({
    model: "claude-sonnet-4-5",
    max_tokens: 300,
    messages: [{ role: "user", content: prompt }],
  });

  // AIの返事(テキスト部分)を取り出す
  const responseText =
    response.content[0].type === "text" ? response.content[0].text : "";

  // AIが返したテキストをJSONとして解析する
  const analysis: ArticleAnalysis = JSON.parse(responseText);

  return analysis;
}