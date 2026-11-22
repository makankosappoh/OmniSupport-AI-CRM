import { NextResponse } from "next/server";
import { db } from "@/db/client";
import { eq, asc } from "drizzle-orm";
import { conversation, messages } from "@/db/schema";
import { jwtVerify } from "jose";

const cors = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type, Authorization",
};

export async function OPTIONS() {
  return new NextResponse(null, { status: 204, headers: cors });
}

export async function GET(req: Request) {
  try {
    const authHeader = req.headers.get("authorization");
    const token = authHeader?.replace("Bearer ", "");

    if (!token || !process.env.JWT_SECRET) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401, headers: cors });
    }

    const secret = new TextEncoder().encode(process.env.JWT_SECRET);
    const { payload } = await jwtVerify(token, secret);
    const sessionId = payload.sessionId as string;

    if (!sessionId) {
      return NextResponse.json({ error: "Invalid session" }, { status: 400, headers: cors });
    }

    // In your schema, sessionId is stored as conversation.id
    const [conv] = await db
      .select()
      .from(conversation)
      .where(eq(conversation.id, sessionId))
      .limit(1);

    if (!conv) {
      return NextResponse.json({ messages: [] }, { headers: cors });
    }

    const dbMessages = await db
      .select({
        id: messages.id,
        role: messages.role,
        content: messages.content,
        created_at: messages.created_at,
      })
      .from(messages)
      .where(eq(messages.conversation_id, conv.id))
      .orderBy(asc(messages.created_at));

    return NextResponse.json({ messages: dbMessages }, { headers: cors });
  } catch (error) {
    console.error("[widgets/messages] error:", error);
    return NextResponse.json(
      { error: "Failed to fetch messages" },
      { status: 500, headers: cors }
    );
  }
}