// レベル・経験値に関する計算ロジックをまとめたファイル

// Lv nからLv n+1に上がるために必要なEXPを計算する関数
// ルール：基本100EXP、レベルが上がるごとに少しずつ増える
function expNeededForLevel(level: number): number {
  return Math.floor(100 * Math.pow(1.08, level - 1));
}

// 「総EXP(累計経験値)」から、現在のLvを計算する関数
export function calculateLevel(totalExp: number): number {
  let level = 1;
  let remainingExp = totalExp;

  // 次のレベルに必要なEXPを下回るまで、レベルを上げ続ける
  while (remainingExp >= expNeededForLevel(level)) {
    remainingExp -= expNeededForLevel(level);
    level += 1;
  }

  return level;
}

// 「総EXP」から、現在のレベル内での進み具合(0〜100の%)を計算する関数
export function calculateExpProgress(totalExp: number): number {
  let level = 1;
  let remainingExp = totalExp;

  while (remainingExp >= expNeededForLevel(level)) {
    remainingExp -= expNeededForLevel(level);
    level += 1;
  }

  const needed = expNeededForLevel(level);
  const progressPercent = Math.floor((remainingExp / needed) * 100);

  return progressPercent;
}