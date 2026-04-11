import OpenAI from 'openai';
export async function POST(req: Request) {
  try {
    const { prompt } = await req.json();
    const client = new OpenAI({ apiKey: process.env.OPENAI_API_KEY, baseURL: 'https://api.deepseek.com/v1' });
    const completion = await client.chat.completions.create({ model: 'deepseek-chat', messages: [{ role: 'user', content: prompt }], temperature: 0.7 });
    return Response.json({ result: completion.choices[0]?.message?.content || '' });
  } catch (e: any) { return Response.json({ error: e.message }, { status: 500 }); }
}
