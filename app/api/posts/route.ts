import { supabase } from '@/app/lib/supabase';
import { NextResponse } from 'next/server';

export async function GET() {
  const { data: posts, error } = await supabase
    .from('posts')
    .select('id, content, created_at')
    .order('created_at', { ascending: false });

  if (error) {
    return NextResponse.json(
      { message: '投稿取得に失敗しました' },
      { status: 500 }
    );
  }

  // 🔸 今日の投稿数を計算
  const today = new Date();

  const todayCount = posts.filter((post) => {
    const created = new Date(post.created_at);

    return (
      created.getFullYear() === today.getFullYear() &&
      created.getMonth() === today.getMonth() &&
      created.getDate() === today.getDate()
    );
  }).length;

  return NextResponse.json({
    posts,
    todayCount,
  });
}
