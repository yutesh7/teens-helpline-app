import { GoogleGenAI } from "@google/genai";
import { NextRequest, NextResponse } from "next/server";

// Initialize the GenAI SDK
const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || '' });

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { messages, isSearch, query } = body;

    if (!process.env.GEMINI_API_KEY || process.env.GEMINI_API_KEY === 'MY_GEMINI_API_KEY') {
      return NextResponse.json({ 
        error: "GEMINI_API_KEY is not configured. Please add it to your .env file." 
      }, { status: 500 });
    }

    if (isSearch) {
      const systemInstruction = "You are a helpful assistant for a teens health app. The user is searching for a topic. Provide a brief, supportive, and educational summary of the topic. Keep it concise (1-2 paragraphs) and engaging for a teenager.";
      
      const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: `What can you tell me about: ${query}`,
        config: { systemInstruction }
      });
      return NextResponse.json({ text: response.text });
    }

    // Chat Mode
    const systemInstruction = "You are an empathetic, supportive, and safe AI counselor for teens. You provide helpful advice, listen attentively, and always prioritize the user's safety. If a user indicates they are in immediate danger or experiencing a crisis, strongly advise them to contact emergency services or a trusted adult.";
    
    // Ensure messages are properly formatted for the SDK
    let formattedMessages = messages.map((m: any) => ({
      role: m.role,
      parts: [{ text: m.text }]
    }));

    // Gemini API requires the first message to be from a 'user'
    if (formattedMessages.length > 0 && formattedMessages[0].role === 'model') {
      formattedMessages = formattedMessages.slice(1);
    }

    const responseStream = await ai.models.generateContentStream({
      model: 'gemini-2.5-flash',
      contents: formattedMessages,
      config: { systemInstruction }
    });

    const stream = new ReadableStream({
      async start(controller) {
        try {
          for await (const chunk of responseStream) {
            if (chunk.text) {
              controller.enqueue(new TextEncoder().encode(chunk.text));
            }
          }
        } catch (e) {
          console.error("Stream Error:", e);
          controller.error(e);
        } finally {
          controller.close();
        }
      }
    });

    return new Response(stream, {
      headers: {
        'Content-Type': 'text/plain',
        'Cache-Control': 'no-cache',
        'Connection': 'keep-alive',
      },
    });

  } catch (error: any) {
    console.error("API Error:", error);
    return NextResponse.json({ error: error.message || "An error occurred" }, { status: 500 });
  }
}
