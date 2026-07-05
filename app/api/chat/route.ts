import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    const { message } = await request.json();

    if (!message) {
      return NextResponse.json({ error: "Message is required" }, { status: 400 });
    }

    // Mock API processing. Connect this directly to your LLM of choice, e.g.:
    // const response = await openai.chat.completions.create({
    //   model: "gpt-4o",
    //   messages: [{ role: "user", content: message }],
    // });
    // return NextResponse.json({ reply: response.choices[0].message.content });

    const reply = `Reflecting prompt: "${message}". Connect your OpenAI/Gemini API key in app/api/chat/route.ts to unlock streaming neural responses!`;

    return NextResponse.json({ reply });
  } catch (error) {
    console.error("API Error:", error);
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
  }
}
