import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { eq, inArray, or } from "drizzle-orm";
import { isAuthorized } from "@/lib/isAuthorized";
import { db } from "@/db/client";
import {
  user as userTable,
  metadata,
  knowledge_source,
  sections,
  chatBotMetadata,
  teamMembers,
  conversation,
  messages,
  widgets,
} from "@/db/schema";
import scalekit from "@/lib/scalekit"; 
export async function DELETE() {
  try {
    
    const currentUser = await isAuthorized();
    if (!currentUser || !currentUser.organization_id) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const orgId = currentUser.organization_id;

    // Gather all emails, widget IDs, and chatbot IDs tied to this organization
    const orgUsers = await db
      .select()
      .from(userTable)
      .where(eq(userTable.organization_id, orgId));

    const orgTeamMembers = await db
      .select()
      .from(teamMembers)
      .where(eq(teamMembers.organization_id, orgId));

    const allEmails = Array.from(
      new Set([
        currentUser.email,
        ...orgUsers.map((u) => u.email),
        ...orgTeamMembers.map((m) => m.user_email),
      ])
    ).filter(Boolean);

    const orgWidgets = await db
      .select({ id: widgets.id })
      .from(widgets)
      .where(eq(widgets.organization_id, orgId));

    const orgChatbots =
      allEmails.length > 0
        ? await db
            .select({ id: chatBotMetadata.id })
            .from(chatBotMetadata)
            .where(inArray(chatBotMetadata.user_email, allEmails))
        : [];

    // Collect all possible chatbot_id values (could be chatBotMetadata.id, widgets.id, or orgId)
    const chatbotIds = Array.from(
      new Set([
        orgId,
        ...orgWidgets.map((w) => w.id),
        ...orgChatbots.map((c) => c.id),
      ])
    );

    // 3. Delete Conversations & Messages first
    if (chatbotIds.length > 0) {
      const orgConversations = await db
        .select({ id: conversation.id })
        .from(conversation)
        .where(inArray(conversation.chatbot_id, chatbotIds));

      const conversationIds = orgConversations.map((c) => c.id);

      if (conversationIds.length > 0) {
        await db
          .delete(messages)
          .where(inArray(messages.conversation_id, conversationIds));
      }

      await db
        .delete(conversation)
        .where(inArray(conversation.chatbot_id, chatbotIds));
    }

    // 4. Delete all email-scoped workspace data
    if (allEmails.length > 0) {
      await db
        .delete(sections)
        .where(inArray(sections.user_email, allEmails));
      await db
        .delete(knowledge_source)
        .where(inArray(knowledge_source.user_email, allEmails));
      await db
        .delete(chatBotMetadata)
        .where(inArray(chatBotMetadata.user_email, allEmails));
      await db
        .delete(metadata)
        .where(inArray(metadata.user_email, allEmails));
    }

    // 5. Delete all organization-scoped data
    await db.delete(widgets).where(eq(widgets.organization_id, orgId));
    await db.delete(teamMembers).where(eq(teamMembers.organization_id, orgId));
    await db.delete(userTable).where(eq(userTable.organization_id, orgId));

    // 6. Delete Organization & Users from Scalekit
    try {
      let pageToken: string | undefined = undefined;
      const emailSet = new Set(allEmails.map((e) => e.toLowerCase()));

      do {
        const res = await scalekit.user.listUsers({
          pageSize: 100,
          ...(pageToken ? { pageToken } : {}),
        });

        for (const skUser of res.users || []) {
          if (skUser.id && skUser.email && emailSet.has(skUser.email.toLowerCase())) {
            try {
              await scalekit.user.deleteUser(skUser.id);
            } catch (userErr) {
              console.error(`Scalekit user delete skipped for ${skUser.email}:`, userErr);
            }
          }
        }

        pageToken = res.nextPageToken || undefined;
      } while (pageToken);

      // Remove the Scalekit Organization
      await scalekit.organization.deleteOrganization(orgId);
    } catch (skError) {
      console.error("Scalekit organization cleanup warning:", skError);
    }

    // 7. Clear ALL browser cookies dynamically so the user is logged out completely
    const cookieStore = await cookies();
    const response = NextResponse.json({
      success: true,
      message: "Workspace and account permanently deleted.",
    });

    for (const cookie of cookieStore.getAll()) {
      response.cookies.delete(cookie.name);
    }

    return response;
  } catch (error) {
    console.error("Error deleting workspace:", error);
    return NextResponse.json(
      { error: "Failed to delete workspace" },
      { status: 500 }
    );
  }
}