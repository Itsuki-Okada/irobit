import { calculateLevel, calculateExpProgress } from "@/lib/leveling";

// ペットのステータス（今は仮のデータを直接書いています。後のPhaseでFirebaseから取得するように変更します）
const pet = {
  name: "WEB太郎",
  totalExp: 3200,
  level: calculateLevel(3200), // 総EXPから自動計算する
  emotion: "😊", // 現在の感情。後のPhaseで動的に変わるようにします
  emotionText: "今日も元気に学習中！",
  stats: [
    { label: "🎨 デザイン", level: 12, exp: 65 }, // exp = 次のレベルまでの進み具合(0〜100の%)
    { label: "💻 コーディング", level: 15, exp: 40 },
    { label: "🤖 AI", level: 21, exp: 80 },
    { label: "🔍 SEO", level: 8, exp: 20 },
    { label: "🛒 EC", level: 10, exp: 55 },
    { label: "⚡ トレンド", level: 18, exp: 90 },
  ],
};

export default function Home() {
  return (
    <div className="min-h-screen bg-zinc-50 flex items-center justify-center p-6">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-lg p-8">
        {/* ペットの名前・レベル・感情 */}
        <div className="text-center mb-6">
          <div className="text-5xl mb-2">{pet.emotion}</div>
          <h1 className="text-2xl font-bold text-zinc-900">🐶 {pet.name}</h1>
          <p className="text-zinc-500 mt-1">Lv.{pet.level}</p>
          <p className="text-sm text-zinc-400 mt-1">総EXP: {pet.totalExp}</p>

          {/* 次のレベルまでの進み具合バー */}
          <div className="w-full bg-zinc-200 rounded-full h-2 mt-3">
            <div
              className="bg-amber-400 h-2 rounded-full"
              style={{ width: `${calculateExpProgress(pet.totalExp)}%` }}
            ></div>
          </div>
          <p className="text-xs text-zinc-400 mt-1">
            次のLvまで {calculateExpProgress(pet.totalExp)}%
          </p>

          <p className="text-sm text-zinc-500 mt-2 italic">「{pet.emotionText}」</p>
        </div>
      

        {/* ステータス一覧 */}
        <div className="space-y-4">
          {pet.stats.map((stat) => (
            <div key={stat.label}>
              <div className="flex items-center justify-between mb-1">
                <span className="text-zinc-700 font-medium text-sm">{stat.label}</span>
                <span className="text-zinc-900 font-bold text-sm">Lv.{stat.level}</span>
              </div>
              {/* 経験値バー：外側の枠 */}
              <div className="w-full bg-zinc-200 rounded-full h-2.5">
                {/* 経験値バー：進み具合を表す部分。widthを%で指定して長さを変える */}
                <div
                  className="bg-emerald-500 h-2.5 rounded-full"
                  style={{ width: `${stat.exp}%` }}
                ></div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}