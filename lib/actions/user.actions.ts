// Server-only helpers. Don't add "use server" here: it would let the browser call
// these functions directly with any user id.
import { auth } from "@clerk/nextjs/server";
import prisma from "../prisma";

interface createUserProps {
  clerkId: string;
  email: string;
  firstName?: string | null;
  lastName?: string | null;
  image?: string | null;
}

interface updateUserProps {
  firstName?: string | null;
  lastName?: string | null;
  image?: string | null;
}

const MAX_RETRIES = 5;
const RETRY_DELAY = 1000;

export async function getCurrentUser(retryCount = 0) {
  const { userId } = await auth();
  if (!userId) {
    return null;
  }

  try {
    const user = await prisma.user.findUnique({ where: { clerkId: userId } });
    if (!user) {
      if (retryCount < MAX_RETRIES) {
        await new Promise((resolve) => setTimeout(resolve, RETRY_DELAY));
        return getCurrentUser(retryCount + 1);
      }
      throw new Error("User not found after maximum retries");
    }
    return user;
  } catch (error) {
    console.error("Error getting current user:", error);
    return null;
  }
}

// The functions below throw on failure so the Clerk webhook can report the error
// and have the event retried.
export async function createUser(userDetails: createUserProps) {
  // Clerk can deliver the same event more than once.
  return prisma.user.upsert({
    where: { clerkId: userDetails.clerkId },
    create: userDetails,
    update: {},
  });
}

export async function updateUser(userDetails: updateUserProps, userId: string) {
  return prisma.user.update({
    where: { clerkId: userId },
    data: userDetails,
  });
}

export async function deleteUser(userId: string) {
  // Trips reference the user without a cascade, so they must be deleted first.
  await prisma.$transaction([
    prisma.trip.deleteMany({ where: { userId } }),
    prisma.user.deleteMany({ where: { clerkId: userId } }),
  ]);
}

/** Takes one credit. Returns false if the user has none left. */
export async function spendCredit(userId: string) {
  const { count } = await prisma.user.updateMany({
    where: { clerkId: userId, credit: { gt: 0 } },
    data: { credit: { decrement: 1 } },
  });
  return count > 0;
}

export async function refundCredit(userId: string) {
  try {
    await prisma.user.updateMany({
      where: { clerkId: userId },
      data: { credit: { increment: 1 } },
    });
  } catch (error) {
    console.error("Error refunding credit:", error);
  }
}
