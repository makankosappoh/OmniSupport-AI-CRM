import { NextResponse } from "next/server";
import { jwtVerify } from "jose";
import { db } from "@/db/client";
import { eq } from "drizzle-orm";
import { chatBotMetadata, sections } from "@/db/schema";

const cors = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type, Authorization",
};

export async function OPTIONS() {
  return new NextResponse(null, { status: 204, headers: cors });
}

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const token = searchParams.get("token");

  if (!token) {
    return NextResponse.json({ error: "Missing token" }, { status: 400, headers: cors });
  }

  try {
    const secret = new TextEncoder().encode(process.env.JWT_SECRET!);
    const { payload } = await jwtVerify(token, secret);
    const widgetId = payload.widgetId as string;
    const ownerEmail = payload.ownerEmail as string;

    const [meta] = await db
      .select()
      .from(chatBotMetadata)
      .where(eq(chatBotMetadata.id, widgetId))
      .limit(1);

    if (!meta) {
      return NextResponse.json({ error: "Bot not found" }, { status: 404, headers: cors });
    }

    const userSections = await db
      .select()
      .from(sections)
      .where(eq(sections.user_email, ownerEmail));

    return NextResponse.json(
      {
        metadata: {
          id: meta.id,
          color: meta.color,
          welcome_message: meta.welcome_message,
        },
        sections: userSections,
      },
      { headers: cors }
    );
  } catch (error) {
    console.error("Error in widgets/config:", error);
    return NextResponse.json({ error: "Invalid token" }, { status: 401, headers: cors });
  }
}