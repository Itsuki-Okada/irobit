// Web上の記事情報(RSSフィード)を取得するためのファイル

import { XMLParser } from "fast-xml-parser";

// 取得した記事1件分の情報の型(形)を定義しておく
// これにより、コードのどこでも「記事データはこの形」と型チェックできる
export type Article = {
  title: string;
  url: string;
  description: string;
  pubDate: string;
};

// MDN BlogのRSSフィードを取得して、記事一覧を返す関数
export async function fetchMdnArticles(): Promise<Article[]> {
  // 1. RSSフィードのURLに対して、データを取りに行く(ネットワーク通信)
  const response = await fetch("https://developer.mozilla.org/en-US/blog/rss.xml");
  const xmlText = await response.text();

  // 2. 取得したXML形式のテキストを、扱いやすいオブジェクトに変換する
  const parser = new XMLParser();
  const parsed = parser.parse(xmlText);

  // 3. パースした結果から、記事一覧の部分だけを取り出す
  const items = parsed.rss.channel.item;

  // 4. 必要な情報(タイトル・URL・説明・日付)だけを取り出して、整形する
  const articles: Article[] = items.map((item: any) => ({
    title: item.title,
    url: item.link,
    description: item.description,
    pubDate: item.pubDate,
  }));

  return articles;
}