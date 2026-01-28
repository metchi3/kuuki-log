// app/lib/topics.ts

export const TOPICS: string[] = [
  '何もしていないのに疲れたと感じた瞬間',
  '将来を考えて急に不安になった出来事',
  '理不尽だと感じた瞬間',
  '期待するのをやめたとき',
  '分かってもらえないと感じた出来事',
  '休んだはずなのに回復しなかった日',
  '周りと比べて焦ったときのこと',
  '言い返せなかったこと',
  '何をしても意味がない気がした瞬間',
  '特に理由はないけど気分が重かった日',
  // 必要ならここに増やす（量でOK）
];

// サービス開始の基準日（ここを固定するとローテが安定する）
const ROTATION_START_DATE = new Date('2026-01-01T00:00:00+09:00');

/**
 * 何週目か（0始まり）を返す
 * - 日次ではなく週次で変わる
 * - 端末のローカル時刻に従う（日本運用ならこれでOK）
 */
export function getWeekIndex(now: Date = new Date()): number {
  const msPerWeek = 1000 * 60 * 60 * 24 * 7;
  const diff = now.getTime() - ROTATION_START_DATE.getTime();
  return Math.max(0, Math.floor(diff / msPerWeek));
}

/**
 * 今週の議題を1つ返す（自動ローテ）
 */
export function getWeeklyTopic(now: Date = new Date()): string {
  const weekIndex = getWeekIndex(now);
  return TOPICS[weekIndex % TOPICS.length];
}

/**
 * 「今週の議題」を固定IDとして扱いたいとき用
 * 例：/topics/weekly などで使える
 */
export function getWeeklyTopicId(now: Date = new Date()): number {
  const weekIndex = getWeekIndex(now);
  return (weekIndex % TOPICS.length) + 1; // 1始まりにしたい場合
}

/**
 * /topics/[id] で使う用（1始まり）
 */
export function getTopicById(id: number): string | null {
  if (!Number.isFinite(id)) return null;
  if (id < 1 || id > TOPICS.length) return null;
  return TOPICS[id - 1];
}
