import { fetchMdnArticles } from "@/lib/fetchArticles";
import AdminDashboard from "./AdminDashboard";

// このページは、サーバー側でデータを取得してから表示する「サーバーコンポーネント」です
export default async function AdminPage() {
  // ページが表示されるタイミングで、RSSフィードから記事を取得する
  const articles = await fetchMdnArticles();

  // 取得した記事を、ブラウザ側で状態管理するAdminDashboardに渡す
  return <AdminDashboard articles={articles} />;
}