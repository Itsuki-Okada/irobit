// 分析結果から、X投稿用の文章を組み立てるファイル

import type { Article } from "./fetchArticles";
import type { ArticleAnalysis } from "./analyzeArticle";

// カテゴリーごとに使うハッシュタグ
const categoryHashtags: Record<ArticleAnalysis["category"], string> = {
  "デザイン": "#Web制作 #デザイン",
  "コーディング": "#Web制作 #コーディング",
  "AI": "#Web制作 #AI",
  "SEO": "#Web制作 #SEO",
  "EC": "#Web制作 #EC",
  "トレンド": "#Web制作 #Webトレンド",
};

// 記事と分析結果から、投稿文章を組み立てる関数
export function generatePost(article: Article, analysis: ArticleAnalysis): string {
  const hashtags = categoryHashtags[analysis.category];

  return `🐶 今日のWeb学習！

「${article.title}」を読んだよ！

${analysis.petComment}

${analysis.category}EXP +${analysis.exp}
また1つ賢くなった🐾

${hashtags}`;
}