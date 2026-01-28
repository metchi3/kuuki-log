import { supabase } from '@/app/lib/supabase';
import { NextResponse } from 'next/server';
import { detectEmotion } from '@/app/lib/emotion';

export async function POST(req: Request) {
  const body = await req.json();
  const content = body.content;
  const emotion = detectEmotion(content);

  // ① contentが無い場合
  if (!content) {
    return NextResponse.json(
      { message: 'contentがありません' },
      { status: 400 }
    );
  }

  // ② 文字数チェック
  if (content.length < 100 || content.length > 300) {
    return NextResponse.json(
      { message: '文字数は100〜300文字で入力してください' },
      { status: 400 }
    );
  }

  // ②-1 NGワードをSupabaseから取得
  const { data: ngWords, error } = await supabase
    .from('ng_words')
    .select('word');

  if (error) {
    console.error('NGワード取得エラー', error);
    return NextResponse.json(
      { message: 'NGワード取得に失敗しました' },
      { status: 500 }
    );
  }

  console.log('取得したNGワード:', ngWords);

    // ②-2 NGワードを配列に変換
  const ngWordList = ngWords
    .flatMap(item => item.word.split('\n'))
    .map(word => word.trim())
    .filter(word => word.length > 0);

  console.log('整形後NGワード:', ngWordList);

    // ②-3 NGワードチェック
  const hitWord = ngWordList.find(word => content.includes(word));

  if (hitWord) {
    return NextResponse.json(
      { message: `NGワードが含まれています: ${hitWord}` },
      { status: 400 }
    );
  }

    // ④ posts テーブルに保存
  const { error: insertError } = await supabase
  .from('posts')
  .insert([
    {
      content,
      emotion,
    }
  ]);

  if (insertError) {
    console.error('保存エラー:', insertError);
    return NextResponse.json(
      { message: '保存に失敗しました' },
      { status: 500 }
    );
  }

  // ③ 正常時
  return NextResponse.json({
  success: true,
  message: '投稿しました',
});

}
