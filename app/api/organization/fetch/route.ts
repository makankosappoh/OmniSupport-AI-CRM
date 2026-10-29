import { isAuthorized } from "@/lib/isAuthorized";
import { NextResponse } from "next/server";
import { db } from "@/db/client";
import { metadata } from "@/db/schema";
import { eq } from "drizzle-orm";

export async function GET() {
    try {
        const user = await isAuthorized();
        if (!user) {
            return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
        }

        const [metadataRecord] = await db
            .select()
            .from(metadata)
            .where(eq(metadata.user_email, user.email));

        const organization = {
            ...(metadataRecord || []),
        id: user.organization_id,
        };
        return NextResponse.json({ organization });

    } catch (error) {
        return new Response("Internal Server Error", { status: 500 });
    }
}