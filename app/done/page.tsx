// app/done/page.tsx
'use client';

import { useEffect, useState } from 'react';
import PostResultSummary from '@/app/components/PostResultSummary';

type EmotionItem = {
  emotion: string;
  count: number;
};

export default function DonePage() {
  const [todayCount, setTodayCount] = useState(0);
  const [topEmotions, setTopEmotions] = useState<EmotionItem[]>([]);

  async function fetchSummary() {
    const resPosts = await fetch('/api/posts');
    const dataPosts = await resPosts.json();
    setTodayCount(dataPosts.todayCount || 0);

    const resEmotions = await fetch('/api/emotions');
    const dataEmotions = await resEmotions.json();
    setTopEmotions(dataEmotions.topEmotions || []);
  }

  useEffect(() => {
    fetchSummary();
  }, []);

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
        <PostResultSummary todayCount={todayCount} emotions={topEmotions} />

        {/* STEP4：課金導線（事実のみ） */}
        <p style={{ marginTop: 18, fontSize: 12, opacity: 0.7, lineHeight: 1.8 }}>
          この集計は、週1回レポートとして配信されています。
        </p>

        {/* 立場固定文（解釈・期待・批判を遮断） */}
       <p
  style={{
    marginTop: 12,
    fontSize: 12,
    opacity: 0.85,
    lineHeight: 1.8,
    fontWeight: 600,
  }}
>
  これは解釈ではありません。今週、ここに集まった文章の集計です。
</p>
      </div>
    </main>
  );
}
