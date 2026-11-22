import { NextResponse } from "next/server";
import { db } from "@/db/client";
import { eq } from "drizzle-orm";
import { chatBotMetadata } from "@/db/schema";
import { SignJWT } from "jose";

// Allow the widget script to call this from any website (tighten in production)
const cors = {
    "Access-Control-Allow-Origin": "*",
    "Access-Control-Allow-Methods": "POST, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type",
};

// Browsers send this "preflight" request before the real POST
export async function OPTIONS() {
    return new NextResponse(null, { status: 204, headers: cors });
}

export async function POST(req: Request) {
    try {
        const body = await req.json();
        console.log("[widgets/session] body received:", body);

        // accept both spellings: widgetId (widget.js) and widget_id
        const widget_id = body?.widget_id ?? body?.widgetId;

        if (!widget_id) {
            return NextResponse.json(
                { error: "Missing widget_id", received: body },
                { status: 400, headers: cors }
            );
        }

        if (!process.env.JWT_SECRET) {
            console.error("[widgets/session] JWT_SECRET is not set in .env.local");
            return NextResponse.json(
                { error: "Server misconfigured" },
                { status: 500, headers: cors }
            );
        }

        // verify widget exists
        const [bot] = await db
            .select()
            .from(chatBotMetadata)
            .where(eq(chatBotMetadata.id, widget_id))
            .limit(1);

        if (!bot) {
            return NextResponse.json(
                { error: "Invalid widget_id" },
                { status: 400, headers: cors }
            );
        }

        const secret = new TextEncoder().encode(process.env.JWT_SECRET);
        const sessionId = crypto.randomUUID();

        const token = await new SignJWT({
            widgetId: bot.id,
            ownerEmail: bot.user_email,
            sessionId,
        })
            .setProtectedHeader({ alg: "HS256" })
            .setIssuedAt()
            .setExpirationTime("2h")
            .sign(secret);

        return NextResponse.json({ token }, { headers: cors });
    } catch (error) {
        console.error("[widgets/session] error:", error);
        return NextResponse.json(
            { error: "Failed to create session" },
            { status: 500, headers: cors }
        );
    }
}
