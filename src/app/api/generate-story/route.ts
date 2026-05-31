import { NextRequest, NextResponse } from 'next/server'
import ZAI from 'z-ai-web-dev-sdk'

export async function POST(request: NextRequest) {
  try {
    const { childName, childAge, hobbies, language } = await request.json()

    if (!childName || !childAge || !hobbies) {
      return NextResponse.json(
        { error: 'Missing required fields: childName, childAge, hobbies' },
        { status: 400 }
      )
    }

    const zai = await ZAI.create()

    const isAr = language === 'ar'
    const systemPrompt = isAr
      ? `أنت كاتب قصص أطفال محترف. اكتب قصة تعليمية ممتعة ومشوقة للأطفال باللغة العربية. القصة يجب أن تكون مناسبة لعمر الطفل المحدد، وتتضمن اهتمامات الطفل وهواياته. القصة يجب أن تحتوي على درس تعليمي أو قيمة أخلاقية. اكتب القصة بأسلوب بسيط وممتع مع حوار مشوق. طول القصة بين 300-500 كلمة. ابدأ القصة بعنوان جذاب.`
      : `You are a professional children's story writer. Write a fun and engaging educational story for children in English. The story should be appropriate for the specified child's age, and incorporate the child's interests and hobbies. The story should contain an educational lesson or moral value. Write in a simple and fun style with engaging dialogue. Story length between 300-500 words. Start with an engaging title.`

    const userPrompt = isAr
      ? `اكتب قصة مخصصة لطفل اسمه ${childName}، عمره ${childAge} سنوات، يحب ${hobbies}. القصة يجب أن تكون ممتعة وتعليمية وتشجع الطفل على التعلم والاستكشاف.`
      : `Write a personalized story for a child named ${childName}, aged ${childAge} years old, who loves ${hobbies}. The story should be fun, educational, and encourage the child to learn and explore.`

    const completion = await zai.chat.completions.create({
      messages: [
        { role: 'system', content: systemPrompt },
        { role: 'user', content: userPrompt },
      ],
    })

    const story = completion.choices?.[0]?.message?.content || ''

    if (!story) {
      return NextResponse.json(
        { error: isAr ? 'حدث خطأ في إنشاء القصة' : 'Failed to generate story' },
        { status: 500 }
      )
    }

    return NextResponse.json({ story })
  } catch (error) {
    console.error('Story generation error:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}
