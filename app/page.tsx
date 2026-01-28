// app/page.tsx

import Link from 'next/link';
import { getWeeklyTopicId } from '@/app/lib/topics';

export default function Home() {
  const weeklyId = getWeeklyTopicId();

  return (
    <main
      style={{
        minHeight: '100vh',
        backgroundColor: '#000',
        color: '#fff',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '24px',
      }}
    >
      <div style={{ width: '100%', maxWidth: 560 }}>
        {/* キャッチ：1行 */}
        <h1
          style={{
            fontSize: '16px',
            fontWeight: 500,
            lineHeight: 1.6,
            margin: 0,
            marginBottom: 28,
          }}
        >
          ここには、理由のない感情が集まります
        </h1>

        {/* 議題：3〜5行（運営固定） */}
        <div
          style={{
            fontSize: '14px',
            opacity: 0.85,
            lineHeight: 1.9,
            marginBottom: 36,
          }}
        >
          <p style={{ margin: 0 }}>・何もしていないのに疲れたと感じた瞬間</p>
          <p style={{ margin: 0 }}>・将来を考えて急に不安になった出来事</p>
          <p style={{ margin: 0 }}>・理不尽だと感じた瞬間</p>
        </div>

        {/* ボタン */}
        <div style={{ display: 'flex', gap: 12 }}>
          <Link
            href={`/topics/${weeklyId}`}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              padding: '12px 18px',
              border: '1px solid rgba(255,255,255,0.35)',
              borderRadius: 10,
              textDecoration: 'none',
              color: '#fff',
              fontSize: 14,
              fontWeight: 500,
            }}
          >
            書く
          </Link>

          <Link
            href="/topics"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              padding: '12px 18px',
              border: '1px solid rgba(255,255,255,0.35)',
              borderRadius: 10,
              textDecoration: 'none',
              color: '#fff',
              fontSize: 14,
              fontWeight: 500,
            }}
          >
            見る
          </Link>
        </div>
      </div>
    </main>
  );
}
