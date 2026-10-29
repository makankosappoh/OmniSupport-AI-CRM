import { NextResponse } from "next/server";
import { jwtVerify } from "jose";
import { db } from "@/db/client";
import { eq } from "drizzle-orm";
import { chatBotMetadata } from "@/db/schema";
import { sections } from "@/db/schema";

export async function GET(req: Request) {
const { searchParams } = new URL(req.url);
const token = searchParams.get("token");

    if (!token) {
        return NextResponse.json({ error: "Missing token" }, { status: 400 });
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
            return NextResponse.json({ error: "Bot not found" }, { status: 404 });
        }

        const userSections = await db
            .select()
            .from(sections)
            .where(eq(sections.user_email, ownerEmail))
            
        return NextResponse.json({ metadata: meta, sections: userSections });

    } catch (error) {
        console.error("Error verifying token:", error);
        return NextResponse.json({ error: "Invalid token" }, { status: 401 });
    }
    }
