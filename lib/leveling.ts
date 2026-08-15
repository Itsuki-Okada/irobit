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

// レベルに応じて、ペットの進化段階(呼び名)を返す関数
export function getEvolutionStage(level: number): string {
  if (level <= 10) return "子ども";
  if (level <= 20) return "Web見習い";
  if (level <= 40) return "Webデザイナー";
  if (level <= 60) return "Webエンジニア";
  if (level <= 80) return "Webマスター";
  return "Web神";
}
// レベルに応じて、表示すべきキャラクター画像のパスを返す関数
export function getCharacterImage(level: number): string {
  if (level <= 10) return "/characters/stage1-child.svg";
  if (level <= 20) return "/characters/stage2-minarai.svg";
  if (level <= 40) return "/characters/stage3-designer.svg";
  // Webエンジニア以降はまだデザインが無いので、一旦Webデザイナーの画像を使い回す
  return "/characters/stage3-designer.svg";
}