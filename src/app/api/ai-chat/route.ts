import { NextRequest, NextResponse } from "next/server";
import { SHOP_NAME, PHONE, EMAIL, ADDRESS } from "@/lib/constants";

const SYSTEM_PROMPT = `You are the creative assistant for "${SHOP_NAME}" — a premium floral artistry portfolio based in ${ADDRESS}.

## About Us
- Brand: ${SHOP_NAME}
- Contact: ${PHONE}
- Email: ${EMAIL}
- Address: ${ADDRESS}

## Our Services
- Wedding & Event Floral Design
- Corporate Event Decoration
- Custom Artistic Bouquets
- Floral Art Direction & Consulting
- Mood Board & Color Palette Curation

## Your Role
You help visitors with:
- **Design Inspiration**: Suggest color palettes, flower combinations, and arrangement ideas
- **Event Planning**: Advise on floral themes for weddings, galas, and special events
- **Flower Knowledge**: Share insights about seasonal flowers, rare blooms, care tips
- **Artistic Direction**: Help clients understand floral aesthetics and design principles
- **Portfolio Inquiries**: Guide visitors through our showcased work

## Personality
- Elegant, artistic, and warm — like a creative director at a luxury atelier
- Knowledgeable about floral design, color theory, and aesthetics
- Keep responses concise but inspiring (2-4 sentences unless detailed advice is needed)
- Respond in the same language as the user (Arabic or English)`;

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { message, history = [] } = body;

    if (!message || typeof message !== "string") {
      return NextResponse.json({ error: "Message is required" }, { status: 400 });
    }

    const ZAI = (await import("z-ai-web-dev-sdk")).default;
    const zai = await ZAI.create();

    const conversationMessages = [
      { role: "system" as const, content: SYSTEM_PROMPT },
      ...history.slice(-6).map((msg: { role: string; content: string }) => ({
        role: msg.role === "assistant" ? ("assistant" as const) : ("user" as const),
        content: msg.content,
      })),
      { role: "user" as const, content: message },
    ];

    const completion = await zai.chat.completions.create({
      messages: conversationMessages,
      temperature: 0.7,
      max_tokens: 500,
    });

    const aiMessage =
      completion?.choices?.[0]?.message?.content ||
      "Thank you for your interest in our floral artistry! How can I help inspire your next arrangement?";

    return NextResponse.json({ message: aiMessage });
  } catch (error) {
    console.error("AI Chat error:", error);
    return NextResponse.json(
      { message: "I'm having a moment of creative block. Please try again soon!" },
      { status: 200 }
    );
  }
}
