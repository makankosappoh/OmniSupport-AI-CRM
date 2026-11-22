import scalekit from "@/lib/scalekit";
import { NextResponse } from "next/server";
import { db } from "@/db/client";
import { eq } from "drizzle-orm";
import { teamMembers } from "@/db/schema";

export async function POST(req: Request) {
try {
    const body = await req.text();

    const headers = Object.fromEntries(req.headers.entries());

    const secret = process.env.SCALEKIT_WEBHOOK_SECRET!;

    try {
        scalekit.verifyWebhookPayload(secret, headers, body);
    } catch (error) {
        console.error("Webhook verification failed:", error);
        return NextResponse.json({ error: "Invalid Signature" }, { status: 401 });
    }

    const event = JSON.parse(body);

    switch(event.type) {
        case 'user.organization_membership_created':
            const param = event.data;
            await db
            .update(teamMembers)
            .set({
                status: "active",
            })
            .where(eq(teamMembers.user_email, param.user.email));
            break;

            default:
            console.log("Unknown event type:", event.type);
    }
    return NextResponse.json({ "success": true }, { status: 200 });
} catch (error) {

    console.error("Error handling webhook:", error);
    return NextResponse.json({ error: "Failed to handle webhook" }, { status: 500 });
}
}