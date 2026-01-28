// app/lib/emotion.ts

export const emotionKeywords = {
  tired: [
    // 既存
    '疲れた',
    'しんどい',
    'だるい',
    'もう無理',
    '限界',
    // 追加（null回避用・最小）
    '消耗',
    '休みたい',
    'きつい',
  ],

  sad: [
    // 既存
    '悲しい',
    'つらい',
    '泣きたい',
    '虚しい',
    // 追加
    '寂しい',
    'むなしい',
    '落ち込む',
  ],

  angry: [
    // 既存
    'ムカつく',
    'イライラ',
    'ありえない',
    '腹が立つ',
    // 追加
    'うざい',
    'キレそう',
    'ムリ',
  ],

  anxious: [
    // 追加（最初から最小セットで）
    '不安',
    '怖い',
    '心配',
  ],
};

export function detectEmotion(text: string): string | null {
  // ① 軽い正規化（雑でOK）
  const normalized = text
    .replace(/\s+/g, '')
    .replace(/[！!？?。、,.]/g, '');

  let maxScore = 0;
  let detectedEmotion: string | null = null;

  // ② 感情ごとにスコア計算
  for (const [emotion, keywords] of Object.entries(emotionKeywords)) {
    let score = 0;

    for (const word of keywords) {
      if (normalized.includes(word)) {
        score++;
      }
    }

    // ③ 最大スコアの感情を採用
    if (score > maxScore) {
      maxScore = score;
      detectedEmotion = emotion;
    }
  }

  // ④ 何も引っかからなければ null
  return maxScore > 0 ? detectedEmotion : null;
}
