import { headers } from "next/headers";
import { Webhook } from "svix";
import { WebhookEvent } from "@clerk/nextjs/server";
import { clerkClient } from "@clerk/nextjs/server";
import { NextResponse } from "next/server";
import { createUser, deleteUser, updateUser } from "@/lib/actions/user.actions";

export async function POST(req: Request) {
  const WEBHOOK_SECRET = process.env.WEBHOOK_SECRET;

  if (!WEBHOOK_SECRET) {
    throw new Error(
      "Error: Please add WEBHOOK_SECRET from Clerk Dashboard to .env or .env.local"
    );
  }

  // Create new Svix instance with secret
  const wh = new Webhook(WEBHOOK_SECRET);

  // Get headers
  const headerPayload = headers();
  const svix_id = (await headerPayload).get("svix-id");
  const svix_timestamp = (await headerPayload).get("svix-timestamp");
  const svix_signature = (await headerPayload).get("svix-signature");

  // If there are no headers, error out
  if (!svix_id || !svix_timestamp || !svix_signature) {
    return new Response("Error: Missing Svix headers", {
      status: 400,
    });
  }

  // Get body
  const body = await req.text();

  let evt: WebhookEvent;

  try {
    evt = wh.verify(body, {
      "svix-id": svix_id,
      "svix-timestamp": svix_timestamp,
      "svix-signature": svix_signature,
    }) as WebhookEvent;
  } catch (err) {
    console.error("Error: Could not verify webhook:", err);
    return new Response("Error: Verification error", {
      status: 400,
    });
  }

  const eventType = evt.type;

  try {
    if (eventType === "user.created") {
      const { id, email_addresses, image_url, first_name, last_name } =
        evt.data;
      const email = email_addresses[0]?.email_address;

      if (!email) {
        return new Response("Error: User has no email address", {
          status: 400,
        });
      }

      const newUser = await createUser({
        clerkId: id,
        email,
        firstName: first_name,
        lastName: last_name,
        image: image_url,
      });

      const client = await clerkClient();
      await client.users.updateUserMetadata(id, {
        publicMetadata: {
          userId: newUser.id,
        },
      });
    }

    if (eventType === "user.updated") {
      const { id, image_url, first_name, last_name } = evt.data;

      await updateUser(
        { firstName: first_name, lastName: last_name, image: image_url },
        id
      );
    }

    if (eventType === "user.deleted" && evt.data.id) {
      await deleteUser(evt.data.id);
    }
  } catch (error) {
    // A non-2xx status makes Clerk retry the event.
    console.error(`Error handling ${eventType} webhook:`, error);
    return new Response("Error: Could not process webhook", { status: 500 });
  }

  return NextResponse.json({ message: "OK" });
}
