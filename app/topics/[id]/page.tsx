// app/topics/[id]/page.tsx
'use client';

import { useState } from 'react';
import { useRouter, useParams } from 'next/navigation';
import { getTopicById } from '@/app/lib/topics';

export default function TopicPage() {
  const router = useRouter();
  const params = useParams();

  const id = Number(params?.id);
  const topic = getTopicById(id);

  const [content, setContent] = useState('');
  const [error, setError] = useState('');

  async function sendPost() {
    setError('');

    const res = await fetch('/api/test', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ content }),
    });

    const data = await res.json();

    if (!res.ok) {
      setError(data.message || 'エラーが発生しました');
      return;
    }

    setContent('');
    router.push('/done');
  }

  if (!topic) {
    return (
      <main style={{ minHeight: '100vh', backgroundColor: '#000', color: '#fff', padding: 24 }}>
        <div style={{ width: '100%', maxWidth: 640, margin: '0 auto', opacity: 0.85, fontSize: 14, lineHeight: 1.9 }}>
          議題が見つかりません。
        </div>
      </main>
    );
  }

  return (
    <main
      style={{
        minHeight: '100vh',
        backgroundColor: '#000',
        color: '#fff',
        padding: '24px',
      }}
    >
      <div style={{ width: '100%', maxWidth: 640, margin: '0 auto' }}>
        <h1
          style={{
            fontSize: 16,
            fontWeight: 600,
            lineHeight: 1.7,
            margin: 0,
            marginBottom: 16,
          }}
        >
          今日の議題
        </h1>

        <p
          style={{
            fontSize: 14,
            opacity: 0.85,
            lineHeight: 1.9,
            margin: 0,
            marginBottom: 24,
          }}
        >
          {topic}
        </p>

        <textarea
          value={content}
          onChange={(e) => setContent(e.target.value)}
          rows={7}
          style={{
            width: '100%',
            background: '#111',
            color: '#fff',
            border: '1px solid rgba(255,255,255,0.18)',
            borderRadius: 12,
            padding: 14,
            outline: 'none',
            lineHeight: 1.8,
            resize: 'vertical',
          }}
        />

        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginTop: 10,
            opacity: 0.85,
            fontSize: 12,
          }}
        >
          <span>{content.length} / 300</span>
          <button
            onClick={sendPost}
            style={{
              background: 'transparent',
              color: '#fff',
              border: '1px solid rgba(255,255,255,0.35)',
              borderRadius: 10,
              padding: '10px 14px',
              fontSize: 13,
              fontWeight: 500,
              cursor: 'pointer',
            }}
          >
            投稿する
          </button>
        </div>

        {error && (
          <p style={{ color: '#ff6b6b', marginTop: 12, fontSize: 13 }}>
            {error}
          </p>
        )}
      </div>
    </main>
  );
}
