import { GeneratedTrip } from "./types";

type Json = Record<string, unknown>;

const text = (value: unknown) =>
  typeof value === "string" || typeof value === "number" ? String(value) : "";

const list = (value: unknown): Json[] =>
  Array.isArray(value)
    ? value.filter((item) => item !== null && typeof item === "object")
    : [];

/** Turns the AI model's reply into a trip that is safe to save. */
export function parseTrip(reply: string, budget: string): GeneratedTrip {
  // Models may wrap the JSON in a code fence or add text around it.
  const start = reply.indexOf("{");
  const end = reply.lastIndexOf("}");
  if (start === -1 || end < start) {
    throw new Error("The AI reply contains no JSON");
  }

  const data: Json = JSON.parse(reply.slice(start, end + 1));
  const name = text(data.trip_name);
  const days = list(data.days).map((day) => ({
    title: text(day.title),
    activities: list(day.activities).map((activity) => ({
      time: text(activity.time),
      activity: text(activity.activity),
      image: text(activity.image),
      description: text(activity.description),
      duration: text(activity.duration),
    })),
  }));

  if (!name || !days.some((day) => day.activities.length > 0)) {
    throw new Error("The AI reply is missing the trip name or itinerary");
  }

  return {
    name,
    budget: text(data.budget) || budget,
    days,
    hotels: list(data.hotels).map((hotel) => ({
      name: text(hotel.name),
      address: text(hotel.address),
      price: text(hotel.price),
      image: text(hotel.image),
    })),
  };
}
