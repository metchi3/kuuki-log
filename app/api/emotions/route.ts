import { supabase } from '@/app/lib/supabase';
import { NextResponse } from 'next/server';

export async function GET() {
  // 今日の0時（ローカル）
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const { data, error } = await supabase
    .from('posts')
    .select('emotion')
    .gte('created_at', today.toISOString())
    .not('emotion', 'is', null);

  if (error) {
    return NextResponse.json(
      { message: '感情取得に失敗しました' },
      { status: 500 }
    );
  }

  const counts: Record<string, number> = {};

  data.forEach((row: { emotion: string }) => {
    counts[row.emotion] = (counts[row.emotion] || 0) + 1;
  });

  const topEmotions = Object.entries(counts)
    .map(([emotion, count]) => ({ emotion, count }))
    .sort((a, b) => b.count - a.count)
    .slice(0, 3);

  return NextResponse.json({ topEmotions });
}
