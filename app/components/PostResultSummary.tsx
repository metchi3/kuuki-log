type EmotionItem = {
  emotion: string;
  count: number;
};

type Props = {
  todayCount: number;
  emotions: EmotionItem[];
};

// emotion → 表示用日本語
function emotionLabel(emotion: string) {
  if (emotion === 'tired') return '疲れ';
  if (emotion === 'sad') return '悲しみ';
  if (emotion === 'angry') return '怒り';
  if (emotion === 'anxious') return '不安';
  return emotion;
}

export default function PostResultSummary({ todayCount, emotions }: Props) {
  const hasPosts = todayCount > 0;

  return (
    <section
      style={{
        backgroundColor: '#1a1a1a', // 90%黒寄り
        color: '#fff',
        padding: '24px',
        borderRadius: '12px',
        marginBottom: '24px',
        lineHeight: 1.8,
      }}
    >
      {/* 太字（600） */}
      <p style={{ marginBottom: '12px', fontWeight: 600 }}>
        投稿ありがとうございます
      </p>

      <p style={{ marginBottom: '16px' }}>
        今日、この話題について<br />
        {hasPosts ? (
          <>
            <span style={{ fontWeight: 600 }}>{todayCount}人</span>が書いています。
          </>
        ) : (
          <span style={{ fontWeight: 600 }}>まだ投稿はありません。</span>
        )}
      </p>

      {hasPosts ? (
        <>
          {/* 1位だけ太字＋感情語も太字にする */}
          <p style={{ marginBottom: '8px' }}>
            今日多かった感情：
          </p>

          <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
            {emotions.slice(0, 3).map((item, index) => (
              <li
                key={item.emotion}
                style={{
                  fontWeight: index === 0 ? 600 : 400,
                  marginBottom: index === 2 ? 0 : 6,
                }}
              >
                {emotionLabel(item.emotion)}
              </li>
            ))}
          </ul>

          {/* 上の「今日多かった感情」ブロックの余白 */}
          <div style={{ height: '16px' }} />

          <p style={{ opacity: 0.9 }}>
            ここに集まった文章の一部を表示しています。
          </p>
        </>
      ) : (
        <>
          <p style={{ marginBottom: '16px' }}>
            今日多かった感情：<span style={{ fontWeight: 600 }}>―</span>
          </p>

          <p style={{ opacity: 0.9 }}>
            ここに集まった文章は、まだありません。
          </p>
        </>
      )}
    </section>
  );
}
