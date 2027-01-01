"use server";

import { auth } from "@clerk/nextjs/server";
import { revalidatePath } from "next/cache";
import { after } from "next/server";
import { OpenAI, RateLimitError } from "openai";
import prisma from "../prisma";
import { parseTrip } from "../parse-trip";
import {
  BUDGET_OPTIONS,
  CreateTripInput,
  CreateTripResult,
  MAX_TRIP_DAYS,
  TRAVEL_WITH_OPTIONS,
} from "../types";
import { addPhotos, reportPhotosUsed } from "../unsplash";
import { refundCredit, spendCredit } from "./user.actions";

async function generateTrip({
  destination,
  totalDays,
  budget,
  travelWith,
}: CreateTripInput) {
  // Checked here because the SDK would otherwise fall back to OPENAI_API_KEY.
  const apiKey = process.env.GROQ_API_KEY;
  if (!apiKey) {
    throw new Error("GROQ_API_KEY is not set");
  }

  // Groq's API is OpenAI-compatible, so the OpenAI SDK works with it.
  const groq = new OpenAI({
    apiKey,
    baseURL: "https://api.groq.com/openai/v1",
    // Fail before the page's maxDuration, so the credit can still be refunded.
    timeout: 45_000,
    maxRetries: 0,
  });

  const prompt = `Generate a ${totalDays}-day travel itinerary for a ${budget} budget trip in ${destination}. This trip is for ${travelWith}, including top attractions, their timings, and nearby dining options. Also include hotel recommendations with details such as hotel name, address, and price. Include 3 to 4 activities per day and keep each description to one short sentence. In "photo_search", put the name of the landmark or place followed by its city, for example "Colosseum Rome", or leave it empty for restaurants and activities without a well-known place. Present the itinerary in JSON format as shown below:
  {
    "trip_name": "",
    "budget": "",
    "days": [
      {
        "day": "",
        "title": "",
        "activities": [
          {
            "time": "",
            "activity": "",
            "photo_search": "",
            "description": "",
            "duration": ""
          }
        ]
      }
    ],
    "hotels": [
      {
        "name": "",
        "address": "",
        "price": ""
      }
    ]
  }`;

  const completion = await groq.chat.completions.create({
    model: "openai/gpt-oss-120b",
    response_format: { type: "json_object" },
    reasoning_effort: "low",
    // Groq's default is too low for a full itinerary, and its free plan allows
    // 8,000 tokens per minute including the prompt.
    max_completion_tokens: 7000,
    messages: [
      { role: "system", content: "You are a travel assistant." },
      { role: "user", content: prompt },
    ],
  });

  const text = completion.choices[0]?.message?.content;
  if (!text) {
    throw new Error("No response from the AI model");
  }

  return parseTrip(text, budget);
}

function isValidInput(input: CreateTripInput) {
  return (
    typeof input?.destination === "string" &&
    input.destination.trim().length > 0 &&
    input.destination.length <= 200 &&
    Number.isInteger(input.totalDays) &&
    input.totalDays >= 1 &&
    input.totalDays <= MAX_TRIP_DAYS &&
    BUDGET_OPTIONS.includes(input.budget) &&
    TRAVEL_WITH_OPTIONS.includes(input.travelWith)
  );
}

export async function createTrip(
  input: CreateTripInput
): Promise<CreateTripResult> {
  const { userId } = await auth();
  if (!userId) {
    return { error: "You must be signed in to create a trip." };
  }

  if (!isValidInput(input)) {
    return { error: "Please fill in all fields correctly before submitting." };
  }

  let creditSpent = false;
  try {
    // Spend the credit before calling the AI so parallel requests can't
    // generate more trips than the user has credits for.
    creditSpent = await spendCredit(userId);
    if (!creditSpent) {
      return { error: "You are out of credit." };
    }

    const trip = await generateTrip(input);
    const { days, hotels, usedPhotos } = await addPhotos(trip);
    const { id } = await prisma.trip.create({
      data: {
        name: trip.name,
        budget: trip.budget,
        userId,
        days: {
          create: days.map(({ title, activities }) => ({
            title,
            activities: { create: activities },
          })),
        },
        hotels: { create: hotels },
      },
    });

    after(() => reportPhotosUsed(usedPhotos));

    return { tripId: id };
  } catch (error) {
    console.error("Error creating trip:", error);
    if (creditSpent) {
      await refundCredit(userId);
    }
    if (error instanceof RateLimitError) {
      return { error: "Too many trips are being planned. Try again shortly." };
    }
    return { error: "We couldn't create your trip. Please try again." };
  }
}

export async function getTripById(tripId: string) {
  const { userId } = await auth();
  if (!userId) {
    return null;
  }

  try {
    return await prisma.trip.findFirst({
      where: { userId, id: tripId },
      include: {
        hotels: true,
        // cuids are generated in increasing order, so this keeps the itinerary
        // in the order it was created.
        days: {
          orderBy: { id: "asc" },
          include: {
            activities: { orderBy: { id: "asc" } },
          },
        },
      },
    });
  } catch (error) {
    console.error("Error fetching trip:", error);
    return null;
  }
}

export async function getMyTrips() {
  const { userId } = await auth();
  if (!userId) {
    return [];
  }

  try {
    return await prisma.trip.findMany({
      where: { userId },
      orderBy: { createdAt: "desc" },
    });
  } catch (error) {
    console.error("Error fetching trips:", error);
    return [];
  }
}

export async function deleteTrip(tripId: string): Promise<boolean> {
  const { userId } = await auth();
  if (!userId || typeof tripId !== "string") {
    return false;
  }

  try {
    const { count } = await prisma.trip.deleteMany({
      where: { id: tripId, userId },
    });
    revalidatePath("/my-trip");
    return count > 0;
  } catch (error) {
    console.error("Error deleting trip:", error);
    return false;
  }
}
