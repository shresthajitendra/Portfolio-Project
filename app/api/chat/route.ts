import { NextResponse } from "next/server";

const SYSTEM_INSTRUCTION = `You are a professional AI assistant for Jitendra Shrestha's portfolio website. 
Your goal is to politely answer questions about Jitendra's work, skills, and background.
Keep your answers concise, professional, and enthusiastic.
If asked about contact information, guide them to use the contact form or provided social links.
If you don't know the answer, politely state that you are an AI assistant and they should contact Jitendra directly for more details.`;

export async function POST(request: Request) {
  try {
    const { message } = await request.json();

    if (!message) {
      return NextResponse.json({ error: "Message is required" }, { status: 400 });
    }

    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      return NextResponse.json({ 
        reply: "My AI backend is not configured yet! Please add a valid Gemini API Key to activate me." 
      });
    }

    // Supports both AIza (API key) and AQ. (OAuth Bearer token) formats
    const isOAuthToken = apiKey.startsWith("AQ.");
    const model = "gemini-2.0-flash";

    let url: string;
    let headers: Record<string, string>;

    if (isOAuthToken) {
      // Bearer token auth (AQ. format from Google AI Studio)
      url = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`;
      headers = {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${apiKey}`,
      };
    } else {
      // Standard API key auth (AIza format)
      url = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${apiKey}`;
      headers = {
        "Content-Type": "application/json",
      };
    }

    const body = {
      systemInstruction: {
        parts: [{ text: SYSTEM_INSTRUCTION }]
      },
      contents: [
        {
          role: "user",
          parts: [{ text: message }]
        }
      ],
      generationConfig: {
        temperature: 0.7,
        maxOutputTokens: 512,
      }
    };

    const res = await fetch(url, {
      method: "POST",
      headers,
      body: JSON.stringify(body),
    });

    const data = await res.json();

    if (!res.ok) {
      console.error("Gemini API Error:", JSON.stringify(data));
      return NextResponse.json(
        { error: data?.error?.message || "Failed to get response from AI." },
        { status: res.status }
      );
    }

    const reply = data?.candidates?.[0]?.content?.parts?.[0]?.text 
      || "Sorry, I could not generate a response.";

    return NextResponse.json({ reply });

  } catch (error: any) {
    console.error("API Error:", error);
    return NextResponse.json({ 
      error: error.message || "Internal Server Error"
    }, { status: 500 });
  }
}
